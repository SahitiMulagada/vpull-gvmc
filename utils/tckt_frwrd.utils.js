
var log = require(appRoot + '/utils/logmessages');
var std = require(appRoot + '/utils/standardMessages');
var df = require(appRoot + '/utils/dflower.utils'); var jsonUtils = require(appRoot + '/utils/json.utils');
var sqldb = require(appRoot + '/config/db.config');
var attachmentUtils = require(appRoot + '/utils/attachment.utils');
const fs = require('fs');
var cntxtDtls = df.getModuleMetaData(__dirname, __filename);
var dbutil = require(appRoot + '/utils/db.utils');
var workflowctrl = require('../server/api/modules/asset-tracking/models/wrkflwMdl')
var NtfctnTmpltMdl = require('../server/api/modules/push_notifications/models/NtfctnTmpltMdl')
var supportMdl = require('../server/api/modules/support/models/supportMdl');




/******************************************************************************************
* Controller     : Forward Ticket Stages
* Parameters     : None
* Description    : 
* Change History :
 ******************************************************************************************/

exports.forwardAssetTrackingStages = (tckt_id, stge_id, stg_cmnt_tx, atchmnt_doc_ids, user, callback) => {
    var clse_in

    user = {
        usr_id: user.usr_id,
        clnt_id: user.clnt_id,
        tnt_id: user.tnt_id
    }
    console.log(atchmnt_doc_ids,"atchmnt_doc_ids")
    workflowctrl.getForwardTcktDtlsMdl(tckt_id,user).then(function (ticketdata) {
            console.log(ticketdata,"ticketdata")
            workflowctrl.getnextstageMdl(ticketdata[0]).then(function (tcktDtls) {

                if (tcktDtls && tcktDtls.length) {
                    clse_in = 0
                }
                else {
                    clse_in = 1
                }
                console.log(clse_in,"clse_in")
                workflowctrl.fwdTcktStgMdl(tcktDtls[0], user, ticketdata[0], stg_cmnt_tx, clse_in).then(function (fwd) {
                    var insert_id
                    insert_id = fwd[1]['insertId']

                    console.log(fwd,fwd[1]['insertId'],"fwd")
                    workflowctrl.udteTcktDtls(insert_id, ticketdata[0],clse_in).then(function () {
                        console.log(ticketdata[0].tckt_stg_rel_ky,"llllllllllll")
                        if (atchmnt_doc_ids && atchmnt_doc_ids.length) {
                            attachmentUtils.updateUploadDocVndrID(user, atchmnt_doc_ids, ticketdata[0].tckt_stg_rel_ky, (updt_doc_err, updt_doc_res) => {
                                console.log('it is entered here')
                                console.log()
                                if (!updt_doc_err) {
                                    callback(false, ticketdata[0].tckt_stg_rel_ky)
                                }
                                else {
                                    callback(true, updt_doc_err)
                                }
                            })
                        }
                        else {
                            callback(false, ticketdata[0].tckt_stg_rel_ky)
                        }
                    })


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
/******************************************************************************************
* Controller     : Forward Work Ticket Stages
* Parameters     : None
* Description    : 
* Change History :
 ******************************************************************************************/

exports.forwardWrkTrackingStages = (tckt_id,data, stg_cmnt_tx, atchmnt_doc_ids, user, stg_dta,callback) => {
    var clse_in
   

    user = {
        usr_id: user.usr_id,
        clnt_id: user.clnt_id,
        tnt_id: user.tnt_id
    }
    console.log(atchmnt_doc_ids,"atchmnt_doc_ids",user,"ggggggfgggfgg")
    workflowctrl.getForwardTcktDtlsMdl(tckt_id,user).then(function (ticketdata) {
            console.log(ticketdata,"ticketdata")
            if(ticketdata && ticketdata.length){
                ticketdata[0]['hldr']=data.hldr
            }
            workflowctrl.getnextstageMdl(ticketdata[0]).then(function (tcktDtls){
                console.log(tcktDtls,"tcktDtls")
                data['aprve_stge_id'] = tcktDtls[0].aprve_stge_id
                if (tcktDtls && tcktDtls.length && tcktDtls[0].aprve_stge_id) {
                    clse_in = 0
                }
                else {
                    clse_in = 1
                }
                console.log(clse_in,"clse_in")
              
                workflowctrl.wrkfwdTcktStgMdl(tcktDtls[0], user, ticketdata[0], stg_cmnt_tx, clse_in,stg_dta).then(function (fwd) {
                    var insert_id
                    insert_id = fwd[1]['insertId']

                    console.log(fwd,fwd[1]['insertId'],"fwd")
                    workflowctrl.udteTcktDtls(insert_id, ticketdata[0],clse_in,data,user).then(function () {
                        console.log(ticketdata[0].tckt_stg_rel_ky,"llllllllllll")
                        if(clse_in == 0){
                            sendNotification(insert_id,data.wrk_id,user)
                        }
                        if (atchmnt_doc_ids && atchmnt_doc_ids.length) {
                            attachmentUtils.updateUploadDocVndrID(user, atchmnt_doc_ids, ticketdata[0].tckt_stg_rel_ky, (updt_doc_err, updt_doc_res) => {
                                console.log('it is entered here')
                                console.log()
                                if (!updt_doc_err) {
                                    callback(false, ticketdata[0].tckt_stg_rel_ky)
                                }
                                else {
                                    callback(true, updt_doc_err)
                                }
                            })
                        }
                        else {
                            callback(false, ticketdata[0].tckt_stg_rel_ky)
                        }
                    })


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

// function sendNotification(insert_id,wrk_id,user) {
//     workflowctrl.getwrkOwnrDtlsMdl(wrk_id,user).then(function (tktOwnrDtl){
//     // supportMdl.getTcktOwnrDtlsMdl(insert_id).then(function (tktOwnrDtl) { 
//         console.log(tktOwnrDtl, 'notifications');
//         if (tktOwnrDtl.length > 0) {
//              var notification_data = tktOwnrDtl[0]
//             notification_data['tckt_id'] = insert_id
//             notification_data['ntfy_hdr'] = 'Stage Forwarding Notification'
//             notification_data['ntfy_bdy'] = `Please verify and complete the current stage and forward to next stage`
//             notification_data['lnch_pg_url'] = '/works-list'
//             notification_data['ctzn_in'] = 1
//             console.log('pushhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh starttttttttttt')
//             NtfctnTmpltMdl.getNtfctnId(notification_data).then(trns_res => {
//                 if (trns_res) {
//                     var insertId = trns_res.insertId
//                     Ctznfn(notification_data, insertId);
//                 }

//             });

//             var Ctznfn = (et, insertId) => {
//                 NtfctnTmpltMdl.sendNotificationAllMdl(et, insertId, function (error, result) {
//                     if (error) {
//                         return df.formatErrorRes(res, error, cntxtDtls, fnm, {});
//                     }
//                     console.log('pushhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh Emndddddddddddddddd')
//                     return df.formatSucessRes(req, res, result, cntxtDtls, fnm, {});
//                 });
//             }
//         } else {
//             return df.formatSucessRes(req, res, [], cntxtDtls, fnm, {});
//         }
//     }, function (error) {
//         return df.formatErrorRes(res, error, cntxtDtls, fnm, {});
//     })

// }


function sendNotification(insert_id, wrk_id, user) {
    console.log(insert_id,wrk_id,'for harsha')
    workflowctrl.getwrkOwnrDtlsMdl(wrk_id, user).then(function (tktOwnrDtl) {
        console.log(tktOwnrDtl, 'notifications');
        if (tktOwnrDtl.length > 0) {
            // Process notifications for each owner in the array
            const processNotifications = async () => {
                for (const ownerDetail of tktOwnrDtl) {
                    const notification_data = {
                        ...ownerDetail,
                        tckt_stg_rel_ky: insert_id,
                        ntfy_hdr: 'Work Stage Forwarded',
                        ntfy_bdy: `"Kindly verify and complete the current ${ownerDetail.stge_nm} stage. Please proceed to forward it to the next stage. The Previous stage was forwarded by ${ownerDetail.fst_nm} (${ownerDetail.dsgns_nm})."`, 
                        lnch_pg_url: '/works-list',
                        ctzn_in: 1
                    };

                    try {
                        const trns_res = await NtfctnTmpltMdl.getNtfctnId(notification_data);
                        if (trns_res) {
                            await new Promise((resolve, reject) => {
                                NtfctnTmpltMdl.sendNotificationAllMdl(notification_data, trns_res.insertId, function (error, result) {
                                    if (error) {
                                        reject(error);
                                    } else {
                                        resolve(result);
                                    }
                                });
                            });
                        }
                    } catch (error) {
                        // return df.formatErrorRes(res, error, cntxtDtls, fnm, {});
                    }
                }
                // return df.formatSucessRes(req, res, { message: 'Notifications sent successfully' }, cntxtDtls, fnm, {});
            };

            // Execute the async function
            processNotifications().catch(error => {
                // return df.formatErrorRes(res, error, cntxtDtls, fnm, {});
            });
        } else {
            // return df.formatSucessRes(req, res, [], cntxtDtls, fnm, {});
        }
    }, function (error) {
        // return df.formatErrorRes(res, error, cntxtDtls, fnm, {});
    });
}




exports.RejectAssetTrackingStages= (tckt_id, stge_id, stg_cmnt_tx, atchmnt_doc_ids, user, callback) => {
    var clse_in
 console.log(tckt_id,"kfgkbbggggg")
    user = {
        usr_id: user.usr_id,
        clnt_id: user.clnt_id,
        tnt_id: user.tnt_id
    }
    console.log(atchmnt_doc_ids)
    workflowctrl.getForwardTcktDtlsMdl(tckt_id)
        .then(function (ticketdata) {
            workflowctrl.getrejectstageMdl(ticketdata[0]).then(function (tcktDtls) {
                if (tcktDtls && tcktDtls.length) {
                    clse_in = 0
                }
                else {
                    clse_in = 1
                }
                console.log(clse_in)
               
                workflowctrl.fwdTcktrejectStgMdl(tcktDtls[0], user, ticketdata[0],stg_cmnt_tx).then(function (fwd) {
                
                  
                    var insert_id
                    insert_id = fwd[1]['insertId']

                    console.log(fwd,fwd[1]['insertId'])
                    workflowctrl.udteTcktDtls(insert_id, ticketdata[0],clse_in).then(function () {
                        console.log(ticketdata[0].tckt_stg_rel_ky,"llllllllllll")
                        if (atchmnt_doc_ids && atchmnt_doc_ids.length) {
                            attachmentUtils.updateUploadDocVndrID(user, atchmnt_doc_ids, ticketdata[0].tckt_stg_rel_ky, (updt_doc_err, updt_doc_res) => {
                                console.log('it is entered here')
                                console.log()
                                if (!updt_doc_err) {
                                    callback(false, ticketdata[0].tckt_stg_rel_ky)
                                }
                                else {
                                    callback(true, updt_doc_err)
                                }
                            })
                        }
                        else {
                            callback(false, ticketdata[0].tckt_stg_rel_ky)
                        }
                    })
                  
                       
                    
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