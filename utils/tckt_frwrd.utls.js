
var log = require(appRoot + '/utils/logmessages');
var std = require(appRoot + '/utils/standardMessages');
var df = require(appRoot + '/utils/dflower.utils'); var jsonUtils = require(appRoot + '/utils/json.utils');
var sqldb = require(appRoot + '/config/db.config');
var attachmentUtils = require(appRoot + '/utils/attachment.utils');
const fs = require('fs');
var cntxtDtls = df.getModuleMetaData(__dirname, __filename);
var dbutil = require(appRoot + '/utils/db.utils');

var tenderMdl = require('../server/api/modules/tender/models/tenderMdl');
var workMdl = require('../server/api/modules/admin/models/worklistMdl');
var measrmntMdl = require('../server/api/modules/measurement/models/measrmntMdl')


/**************************************************************************************
* Controller     : stages history
* Parameters     : [work ids],current status,forward status
* Description    : update Staus history table
* Change History :
* 24/APR/2018    -sunitha- Initial Function
*

***************************************************************************************/
var updatestsHistory = function (user, wrks, crnt_sts, frwd_sts, callback) {

    tenderMdl.getnextlevelstatus(frwd_sts).then(function (results) {
        tenderMdl.updateStshisMdl(user, wrks, crnt_sts, results[0].wrk_sts_id).then(function (results) {
            callback(false, results)
        }).catch((error) => {
            callback(true, error);
        })
    }).catch((error) => {
        callback(true, error);
    })


}
/**************************************************************************************
* Controller     : forwarding ticket
* Parameters     : [work ids],current status,forward status
* Description    :forwarding ticket to next stage
* Change History :
* 18/02/2020    -  Sunitha  - Initial Function
*
***************************************************************************************/
exports.forwardticketstage = function (user, wrks, crnt_sts, frwd_sts, callback) {
    console.log(wrks)
    // tenderMdl.getnextlevelstatus(frwd_sts).then(function (results) {
    var count = 0;
    var multiselect = ((e) => {
        tenderMdl.getTcktDatadetails(e).then(function (ticketdata) {
            tenderMdl.getWrkDtlsMdl(ticketdata[0]).then(function (tcktDtls) {
               if(tcktDtls && tcktDtls.length){
                tenderMdl.fwdTcktStgMdl(tcktDtls, user, tcktDtls[0].wrk_sts_id, {})
                    .then(function (results) {
                        tenderMdl.getTcktDatadetails(e)
                            .then(function (frwdSts) {
                                console.log(ticketdata[0].hndlr_tx, frwdSts[0].hndlr_tx, "ttttttttttttttttttttttttt")

                                updatestsHistory(user, wrks, ticketdata[0].hndlr_tx, frwdSts[0].hndlr_tx, (updt_err, updt_res) => {
                                    if(!updt_err){
                                    console.log(count,wrks,wrks.length)
                                    if (++count == wrks.length) {
                                        // count++;
                                        // 
                                        callback(false, updt_res)
                                    }
                                    else {
                                        multiselect(wrks[count].wrk_id)
                                    }
                                }
                                   

                                })
                            }).catch(function (error) {
                                console.log(error, "11111111111111")
                                callback(true, error);
                            });



                    }).catch(function (error) {
                        console.log(error, "222222222222222222222222")
                        callback(true, error);
                    });
                }
                else{
                    
                }

            }).catch((error) => {
                console.log(error, "33333333333333333333333333333333333333333")
                callback(true, error);
            })


        }).catch((error) => {
            console.log(error, "444444444444444444444444444444444444")
            callback(true, error);
        })



    })
    multiselect(wrks[count].wrk_id)


    // }).catch((error) => {
    //     callback(true, error);
    // })



}
/**************************************************************************************
* Controller     : creating ticket
* Parameters     : work id
* Description    :creating ticket for new work
* Change History :
* 18/02/2020    -  Sunitha  - (Work tickets)
*
***************************************************************************************/

exports.createtickets = function (user, wrk_id,callback) {
    console.log(wrk_id,"lol")
    dbutil.getNxtKey('tckt_id').then(function (tckt_id) {
        console.log(tckt_id, "22222222222222222222222222222222222222")
        workMdl.getwrkdetails(wrk_id,)
            .then(function (work) {
                workMdl.getworkticketcategory(work[0].wrk_type_id, work[0].sb_wrk_type_id, work[0].wrk_ntre_id, work[0].wrk_awrd_mthd_id,'work-type')
                    .then(function (results) {
                        workMdl.insertticketid(tckt_id, results[0].tckt_ctgry_id, user, results[0].tckt_type_id)
                            .then(function (tic) {
                                workMdl.insertstagesMdl(tckt_id, results[0].tckt_ctgry_id, user)
                                    .then(function (tic1) {
                                        workMdl.getcurrentworkstageMdl(tckt_id, results[0].tckt_ctgry_id, user, 1)
                                            .then(function (stage) {
                                                workMdl.insertworkstageMdl(tckt_id, stage[0].stge_mstr_id, wrk_id, user)
                                                    .then(function (reslts) {

                                                        callback(false, reslts)



                                                    }).catch((error) => {
                                                        callback(true, error);
                                                    })





                                            }).catch((error) => {
                                                callback(true, error);
                                            })




                                    }).catch((error) => {
                                        callback(true, error);
                                    })

                            }).catch((error) => {
                                callback(true, error);
                            })




                    }).catch((error) => {
                        callback(true, error);
                    })



            }).catch((error) => {
                callback(true, error);
            })
    });

}

/**************************************************************************************
* Controller     : creating ticket
* Parameters     : work id
* Description    :creating ticket for new work
* Change History :
* 18/02/2020    -  Sunitha  - (Measurement Tickets)
*
***************************************************************************************/

exports.createmeasuremntTickets = (user, wrk_id, wrk_msr_id, callback) => {
    dbutil.getNxtKey('tckt_id').then(function (tckt_id) {
        console.log(tckt_id, "22222222222222222222222222222222222222");
        workMdl.getMsrmntWrkdetails(wrk_id)
            .then(function (work) {
                workMdl.getworkticketcategory(work[0].wrk_type_id, work[0].sb_wrk_type_id, work[0].wrk_ntre_id, work[0].wrk_awrd_mthd_id, 'work-progress-measurement-type')
                    .then(function (results) {
                        workMdl.insertticketid(tckt_id, results[0].tckt_ctgry_id, user, results[0].tckt_type_id)
                            .then(function (tic) {
                                workMdl.insertstagesmeasurmntMdl(tckt_id, results[0].tckt_ctgry_id, wrk_id, user)
                                    .then(function (tic1) {
                                        workMdl.getcurrentworkstageMdl(tckt_id, results[0].tckt_ctgry_id, user, 1)
                                            .then(function (stage) {
                                                workMdl.insertmeasuremntstcicket(tckt_id, stage[0].stge_mstr_id, wrk_msr_id, stage[0].wrk_sts_id, wrk_id, user)
                                                    .then(function (reslts) {

                                                        callback(false, reslts)



                                                    }).catch((error) => {
                                                        console.log(error, "tyrtyetyrtetetert")
                                                        callback(true, error);
                                                    })



                                            }).catch((error) => {
                                                callback(true, error);
                                            })

                                    }).catch((error) => {
                                        callback(true, error);
                                    })
                            }).catch((error) => {
                                callback(true, error);
                            })
                    }).catch((error) => {
                        callback(true, error);
                    })
            }).catch((error) => {
                callback(true, error);
            })

    })


}
exports.forwardmeasrmntTickts = (data, stg_cmnt_tx, atchmnt_doc_ids, user, callback) => {
    console.log(data)
    count = 0;
    var multiselect = (wrk_msr_id) => {

        var clse_in
        measrmntMdl.getmstTcktDtls(wrk_msr_id)
            .then(function (ticketdata) {
                measrmntMdl.getnextstageMdl(ticketdata[0]).then(function (tcktDtls) {
                    if(tcktDtls && tcktDtls.length)
                    {
                        clse_in=0
                    }
                    else{
                        clse_in=1 
                    }
                    measrmntMdl.fwdTcktStgMdl(tcktDtls[0], user, ticketdata[0],stg_cmnt_tx,clse_in).then(function (fwd) {
                       
                                if(atchmnt_doc_ids.length ){
                                    attachmentUtils.updateUploadDocVndrID(user, atchmnt_doc_ids, ticketdata[0].tckt_stg_rel_ky, (updt_doc_err, updt_doc_res) => {
                                        if(!updt_doc_err){
                                            console.log(count, data.length)
                                            if (++count == data.length) {
                                                // count++;
                                                // 
                                                callback(false, tcktDtls)
                                            }
                                            else {
                                                multiselect(data[count].wrk_msr_id)
                                            }

                                        }
                                        else{
                                            callback(true, updt_doc_err)
                                        }

                                    })

                                }
                                else{
                                    console.log(count, data.length)
                                    if (++count == data.length) {
                                        // count++;
                                        // 
                                        callback(false, tcktDtls)
                                    }
                                    else {
                                        multiselect(data[count].wrk_msr_id)
                                    }

                                }
                              
                               
                          

                    }).catch((error) => {
                        console.log(error, "kkkkkkkkkkkkkkkkkkkkkkk")
                        callback(true, error);
                    })

                }).catch((error) => {
                    console.log(error, "rrrrrrrrrrrrrrrr")
                    callback(true, error);
                })


            }).catch((error) => {
                callback(true, error);
            })
    }
    multiselect(data[count].wrk_msr_id)


}
exports.rejectmeasrmntTickts= (data, stg_cmnt_tx, atchmnt_doc_ids, user, callback) => {
    console.log(data)
    count = 0;
    var multiselect = (wrk_msr_id) => {

        var clse_in
        measrmntMdl.getmstTcktDtls(wrk_msr_id)
            .then(function (ticketdata) {
                measrmntMdl.getrejectstageMdl(ticketdata[0]).then(function (tcktDtls) {
                   
                    measrmntMdl.fwdTcktrejectStgMdl(tcktDtls[0], user, ticketdata[0],stg_cmnt_tx).then(function (fwd) {
                        console.log(count, data.length)
                        if (++count == data.length) {
                            // count++;
                            // 
                            callback(false, tcktDtls)
                        }
                        else {
                            multiselect(data[count].wrk_msr_id)
                        }
                    }).catch((error) => {
                        console.log(error, "kkkkkkkkkkkkkkkkkkkkkkk")
                        callback(true, error);
                    })

                }).catch((error) => {
                    console.log(error, "rrrrrrrrrrrrrrrr")
                    callback(true, error);
                })


            }).catch((error) => {
                callback(true, error);
            })
    }
    multiselect(data[count].wrk_msr_id)
}
exports.createpaymentsTickets=(user, wrk_id, wrk_pymnt_id, callback)=>{
    dbutil.getNxtKey('tckt_id').then(function (tckt_id) {
        console.log(tckt_id, "22222222222222222222222222222222222222");
        workMdl.getMsrmntWrkdetails(wrk_id)
            .then(function (work) {
                workMdl.getworkticketcategory(work[0].wrk_type_id, work[0].sb_wrk_type_id, work[0].wrk_ntre_id, work[0].wrk_awrd_mthd_id, 'payment-type')
                    .then(function (results) {
                        workMdl.insertticketid(tckt_id, results[0].tckt_ctgry_id, user, results[0].tckt_type_id)
                            .then(function (tic) {
                                workMdl.insertstagesmeasurmntMdl(tckt_id, results[0].tckt_ctgry_id, wrk_id, user)
                                    .then(function (tic1) {
                                        workMdl.getcurrentworkstageMdl(tckt_id, results[0].tckt_ctgry_id, user, 1)
                                            .then(function (stage) {
                                                workMdl.insertpaymentstcicket(tckt_id, stage[0].stge_mstr_id, wrk_pymnt_id, stage[0].wrk_sts_id, wrk_id, user)
                                                    .then(function (reslts) {

                                                        callback(false, reslts)



                                                    }).catch((error) => {
                                                        console.log(error, "tyrtyetyrtetetert")
                                                        callback(true, error);
                                                    })



                                            }).catch((error) => {
                                                callback(true, error);
                                            })

                                    }).catch((error) => {
                                        callback(true, error);
                                    })
                            }).catch((error) => {
                                callback(true, error);
                            })
                    }).catch((error) => {
                        callback(true, error);
                    })
            }).catch((error) => {
                callback(true, error);
            })

    })


}

exports.forwardPymntsTickts = (data, stg_cmnt_tx, atchmnt_doc_ids, user, callback) => {
    console.log(data)
    count = 0;
    var multiselect = (wrk_pymnt_id) => {

        var clse_in
        measrmntMdl.getPymntTcktDtls(wrk_pymnt_id)
            .then(function (ticketdata) {
                measrmntMdl.getnextstageMdl(ticketdata[0]).then(function (tcktDtls) {
                    if(tcktDtls && tcktDtls.length)
                    {
                        clse_in=0
                    }
                    else{
                        clse_in=1 
                    }
                    measrmntMdl.fwdPymntStgMdl(tcktDtls[0], user, ticketdata[0],stg_cmnt_tx,clse_in).then(function (fwd) {
                       
                                if(atchmnt_doc_ids.length ){
                                    attachmentUtils.updateUploadDocVndrID(user, atchmnt_doc_ids, ticketdata[0].tckt_stg_rel_ky, (updt_doc_err, updt_doc_res) => {
                                        if(!updt_doc_err){
                                            console.log(count, data.length)
                                            if (++count == data.length) {
                                                // count++;
                                                // 
                                                callback(false, tcktDtls)
                                            }
                                            else {
                                                multiselect(data[count].wrk_pymnt_id)
                                            }

                                        }
                                        else{
                                            callback(true, updt_doc_err)
                                        }

                                    })

                                }
                                else{
                                    console.log(count, data.length)
                                    if (++count == data.length) {
                                        // count++;
                                        // 
                                        callback(false, tcktDtls)
                                    }
                                    else {
                                        multiselect(data[count].wrk_pymnt_id)
                                    }

                                }
                              
                               
                          

                    }).catch((error) => {
                        console.log(error, "kkkkkkkkkkkkkkkkkkkkkkk")
                        callback(true, error);
                    })

                }).catch((error) => {
                    console.log(error, "rrrrrrrrrrrrrrrr")
                    callback(true, error);
                })


            }).catch((error) => {
                callback(true, error);
            })
    }
    multiselect(data[count].wrk_pymnt_id)


}
exports.rejectPymntTickts= (data, stg_cmnt_tx, atchmnt_doc_ids, user, callback) => {
    console.log(data)
    count = 0;
    var multiselect = (wrk_pymnt_id) => {

        var clse_in
        measrmntMdl.getPymntTcktDtls(wrk_pymnt_id)
            .then(function (ticketdata) {
                measrmntMdl.getrejectstageMdl(ticketdata[0]).then(function (tcktDtls) {
                   
                    measrmntMdl.fwdTcktrejectStgMdl(tcktDtls[0], user, ticketdata[0],stg_cmnt_tx).then(function (fwd) {
                        console.log(count, data.length)
                        if (++count == data.length) {
                            // count++;
                            // 
                            callback(false, tcktDtls)
                        }
                        else {
                            multiselect(data[count].wrk_pymnt_id)
                        }
                    }).catch((error) => {
                        console.log(error, "kkkkkkkkkkkkkkkkkkkkkkk")
                        callback(true, error);
                    })

                }).catch((error) => {
                    console.log(error, "rrrrrrrrrrrrrrrr")
                    callback(true, error);
                })


            }).catch((error) => {
                callback(true, error);
            })
    }
    multiselect(data[count].wrk_pymnt_id)
}
exports.updatestsHistory = updatestsHistory