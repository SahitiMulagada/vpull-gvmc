var df              = require(appRoot + '/utils/dflower.utils');
var cntxtDtls       = df.getModuleMetaData(__dirname, __filename);
var jsonUtils       = require(appRoot + '/utils/json.utils');

var std             = require(appRoot + '/utils/standardMessages');
var dbutil          = require(appRoot + '/utils/db.utils');
var ldEntitiesUtils      = require(appRoot + '/utils/core/app-dev/loadEntities')
var genMasterApi    = require('../models/genMasterApiMdl');
var entity="Gender"
var entity="gender"

var stngs={"clnt_bsed":false,"tnt_basd":false}


/**************************************************************************************
* Controller     : get_MstrDtaCtrl
* Parameters     : req,res
* Description    : get all master data for an entity or details on one.
* Change History :
* 24/06/2022    -  SCRIPT GENERATED  - Initial Function
*
***************************************************************************************/
exports.get_MstrDtaCtrl = function (req, res) {
    //console.log("In get_MstrDtaCtrl ======>>>>>>>>")
    var fnm = "get_MstrDtaCtrl";
    // console.log("Parameters :: "+req.params.hndlr_tx);
    const entry_hndlr=(req.params.hndlr_tx=== undefined ? 'none':req.params.hndlr_tx);
    const key_id=(req.params.id=== undefined ? null:req.params.id);
    //var clnt_id = (stngs.clnt_bsed==true) ? req.user.clnt.clnt_id : null;
    
    if(local_tables.details.entry_lst[entry_hndlr]===undefined){
        return df.formatSucessRes(req, res, [], cntxtDtls, fnm, {
            "success_status": std.varSuccessMsg("NO_DATA_LIST", [{ "k": "OBJ", "v": 'defined entry' }]).success_status
            ,"success_msg": std.varSuccessMsg("NO_DATA_LIST", [{ "k": "OBJ", "v": 'defined entry' }]).success_msg
        });
    }else{
    let SQL_LST = ldEntitiesUtils.gen_Select_sql(req,local_tables.details.entry_lst[entry_hndlr],key_id); 
    console.log(SQL_LST)
    let entity=local_tables.details['entry_lst'][entry_hndlr]['etry_nm'];

    genMasterApi.get_MstrLstMdl(SQL_LST)
        .then(function (results) {
            if (results && results.length > 0) {  // When more than 0 records found
                return df.formatSucessRes(req, res, results, cntxtDtls, fnm, {});
            } else{  // When No records in database
                return df.formatSucessRes(req, res, results, cntxtDtls, fnm, {
                    "success_status": std.varSuccessMsg("NO_DATA_LIST", [{ "k": "OBJ", "v": entity }]).success_status
                    ,"success_msg": std.varSuccessMsg("NO_DATA_LIST", [{ "k": "OBJ", "v": entity }]).success_msg
                });
            }
        }).catch(function (error) {
            return df.formatErrorRes(res, error, cntxtDtls, fnm, {});
        });
    }
}
/**************************************************************************************
* Controller     : get_RltdMstrDtaCtrl
* Parameters     : req,res
* Description    : get all master data for an entity or details on one.
* Change History :
* 24/06/2022    -  SCRIPT GENERATED  - Initial Function
*
***************************************************************************************/
exports.get_RltdMstrDtaCtrl = function (req, res) {
    //console.log("In get_MstrDtaCtrl ======>>>>>>>>")
    var fnm = "get_MstrDtaCtrl";
    // console.log("Parameters :: "+req.params.hndlr_tx);
    const entry_hndlr=(req.params.hndlr_tx=== undefined ? 'none':req.params.hndlr_tx);
    const rltd_entry_hndlr=(req.params.hndlr_tx=== undefined ? 'none':req.params.rltd_hndlr_tx);
    console.log("rltd_entry_hndlr :: "+rltd_entry_hndlr);
    
    const key_id=(req.params.id=== undefined ? null:req.params.id);
    //var clnt_id = (stngs.clnt_bsed==true) ? req.user.clnt.clnt_id : null;
    
    if(local_tables.details.entry_lst[entry_hndlr]===undefined||local_tables.details.entry_lst[rltd_entry_hndlr]===undefined){
        return df.formatSucessRes(req, res, [], cntxtDtls, fnm, {
            "success_status": std.varSuccessMsg("NO_DATA_LIST", [{ "k": "OBJ", "v": 'defined entry' }]).success_status
            ,"success_msg": std.varSuccessMsg("NO_DATA_LIST", [{ "k": "OBJ", "v": 'defined entry' }]).success_msg
        });
    }else{
    const entry_key=local_tables.details.entry_lst[entry_hndlr]['prmry_ky_nm'];
    console.log("entry_key :: "+entry_key)
    let SQL_LST =  ldEntitiesUtils.gen_Search_sql(req,local_tables.details.entry_lst[rltd_entry_hndlr],{ [entry_key] : parseInt(req.params.id)},false); 
    let entity=local_tables.details['entry_lst'][rltd_entry_hndlr]['etry_nm'];

    genMasterApi.get_MstrLstMdl(SQL_LST)
        .then(function (results) {
            if (results && results.length > 0) {  // When more than 0 records found
                return df.formatSucessRes(req, res, results, cntxtDtls, fnm, {});
            } else{  // When No records in database
                return df.formatSucessRes(req, res, results, cntxtDtls, fnm, {
                    "success_status": std.varSuccessMsg("NO_DATA_LIST", [{ "k": "OBJ", "v": entity }]).success_status
                    ,"success_msg": std.varSuccessMsg("NO_DATA_LIST", [{ "k": "OBJ", "v": entity }]).success_msg
                });
            }
        }).catch(function (error) {
            return df.formatErrorRes(res, error, cntxtDtls, fnm, {});
        });
    }
}
/**************************************************************************************
* Controller     : Srch_MstrDtaCtrl
* Parameters     : req,res
* Description    : get all master data for an entity or details on one.
* Change History :
* 24/06/2022    -  SCRIPT GENERATED  - Initial Function
*
***************************************************************************************/
exports.Srch_MstrDtaCtrl = function (req, res) {
    //console.log("In get_MstrDtaCtrl ======>>>>>>>>")
    var fnm = "get_MstrDtaCtrl";
    // console.log("Parameters :: "+req.params.hndlr_tx);
    const entry_hndlr=(req.params.hndlr_tx=== undefined ? 'none':req.params.hndlr_tx);
    const key_id=(req.params.id=== undefined ? null:req.params.id);
    var data = (req.body.data == undefined) ? req.body :req.body.data;
    //var clnt_id = (stngs.clnt_bsed==true) ? req.user.clnt.clnt_id : null;
    
    if(local_tables.details.entry_lst[entry_hndlr]===undefined){
        return df.formatSucessRes(req, res, [], cntxtDtls, fnm, {
            "success_status": std.varSuccessMsg("NO_DATA_LIST", [{ "k": "OBJ", "v": 'defined entry' }]).success_status
            ,"success_msg": std.varSuccessMsg("NO_DATA_LIST", [{ "k": "OBJ", "v": 'defined entry' }]).success_msg
        });
    }else{


        validate.validate_input_params(data, local_tables.details.entry_lst[entry_hndlr]['vldtns']['src'], function (err, n_val) {

            if (n_val.status != 1) {
                return df.formatErrorRes(res, [{ "message": n_val.error_msg }], cntxtDtls, fnm, { "error_status": n_val.status, "err_message": n_val.msg });
            } else { // valid request body
                let SQL_LST = ldEntitiesUtils.gen_Search_sql(req,local_tables.details.entry_lst[entry_hndlr],data,false); 
                let entity=local_tables.details['entry_lst'][entry_hndlr]['etry_nm'];
               // console.log("SQL_LST ::"+SQL_LST)
                genMasterApi.get_MstrLstMdl(SQL_LST)
                    .then(function (results) {
                        if (results && results.length > 0) {  // When more than 0 records found
                            return df.formatSucessRes(req, res, results, cntxtDtls, fnm, {});
                        } else{  // When No records in database
                            return df.formatSucessRes(req, res, results, cntxtDtls, fnm, {
                                "success_status": std.varSuccessMsg("NO_DATA_LIST", [{ "k": "OBJ", "v": entity }]).success_status
                                ,"success_msg": std.varSuccessMsg("NO_DATA_LIST", [{ "k": "OBJ", "v": entity }]).success_msg
                            });
                        }
                    }).catch(function (error) {
                        return df.formatErrorRes(res, error, cntxtDtls, fnm, {});
                    });
            }
        });

    }
}
/**************************************************************************************
* Controller     : get_DltdMstrDtaCtrl
* Parameters     : req,res
* Description    : get all master data for an entity or details on one.
* Change History :
* 24/06/2022    -  SCRIPT GENERATED  - Initial Function
*
***************************************************************************************/
exports.get_DltdMstrDtaCtrl = function (req, res) {
    console.log("In get_DltdMstrDtaCtrl ======>>>>>>>>")
    var fnm = "get_DltdMstrDtaCtrl";
     // console.log("Parameters :: "+req.params.hndlr_tx);
     const entry_hndlr=(req.params.hndlr_tx=== undefined ? 'none':req.params.hndlr_tx);
     const key_id=(req.params.id=== undefined ? null:req.params.id);
     //var clnt_id = (stngs.clnt_bsed==true) ? req.user.clnt.clnt_id : null;
     
     if(local_tables.details.entry_lst[entry_hndlr]===undefined){
         return df.formatSucessRes(req, res, [], cntxtDtls, fnm, {
             "success_status": std.varSuccessMsg("NO_DATA_LIST", [{ "k": "OBJ", "v": 'defined entry' }]).success_status
             ,"success_msg": std.varSuccessMsg("NO_DATA_LIST", [{ "k": "OBJ", "v": 'defined entry' }]).success_msg
         });
     }else{
     let SQL_LST = ldEntitiesUtils.gen_SelectDel_sql(req,local_tables.details.entry_lst[entry_hndlr],key_id); 
     let entity=local_tables.details['entry_lst'][entry_hndlr]['etry_nm'];
     console.log("local_tables.details['entry_lst'][entry_hndlr]['sw_dltd_in'] ::"+local_tables.details['entry_lst'][entry_hndlr]['sw_dltd_in'])
     if (local_tables.details['entry_lst'][entry_hndlr]['sw_dltd_in']===0){
        return df.formatSucessRes(req, res, null, cntxtDtls, fnm, {
            "success_status": std.varSuccessMsg("CANT_SW_DELETED", [{ "k": "OBJ", "v": entity }]).success_status
            ,"success_msg": std.varSuccessMsg("CANT_SW_DELETED", [{ "k": "OBJ", "v": entity }]).success_msg
        });
     }else
     genMasterApi.get_MstrLstMdl(SQL_LST)
         .then(function (results) {
             if (results && results.length > 0) {  // When more than 0 records found
                 return df.formatSucessRes(req, res, results, cntxtDtls, fnm, {});
             } else{  // When No records in database
                 return df.formatSucessRes(req, res, results, cntxtDtls, fnm, {
                     "success_status": std.varSuccessMsg("NO_DEL_RECORDS", [{ "k": "OBJ", "v": entity }]).success_status
                     ,"success_msg": std.varSuccessMsg("NO_DEL_RECORDS", [{ "k": "OBJ", "v": entity }]).success_msg
                 });
             }
         }).catch(function (error) {
             return df.formatErrorRes(res, error, cntxtDtls, fnm, {});
         });
     }
}
/**************************************************************************************
* Controller     : get_MstrLstCtrl
* Parameters     : req,res
* Description    : Get the list for dropdowns
* Change History :
* 24/06/2022    -  SCRIPT GENERATED  - Initial Function
*
***************************************************************************************/
exports.get_MstrLstCtrl = function (req, res) {
    console.log("In get_MstrLstCtrl ======>>>>>>>>")
     var fnm = "get_MstrLstCtrl";
     // console.log("Parameters :: "+req.params.hndlr_tx);
     const entry_hndlr=(req.params.hndlr_tx=== undefined ? 'none':req.params.hndlr_tx)
     console.log("entry_hndlr ::"+entry_hndlr)
     //var clnt_id = (stngs.clnt_bsed==true) ? req.user.clnt.clnt_id : null;
     
     

    //  console.log("local_tables.details['entry_lst'][entry_hndlr]");
    //  console.log(local_tables.details['entry_lst'][entry_hndlr])
     if(local_tables.details['entry_lst'][entry_hndlr]===undefined){
         return df.formatSucessRes(req, res, [], cntxtDtls, fnm, {
             "success_status": std.varSuccessMsg("NO_DATA_LIST", [{ "k": "OBJ", "v": 'defined entry' }]).success_status
             ,"success_msg": std.varSuccessMsg("NO_DATA_LIST", [{ "k": "OBJ", "v": 'defined entry' }]).success_msg
         });
     }else{
 
     

     let SQL_LST = ldEntitiesUtils.gen_List_sql(req,local_tables.details.entry_lst[entry_hndlr]); 
     let entity=local_tables.details['entry_lst'][entry_hndlr]['etry_nm'];
     console.log(SQL_LST)
     genMasterApi.get_MstrLstMdl(SQL_LST)
         .then(function (results) {
             if (results && results.length > 0) {  // When more than 0 records found
                 return df.formatSucessRes(req, res, results, cntxtDtls, fnm, {});
             } else{  // When No records in database
                 return df.formatSucessRes(req, res, results, cntxtDtls, fnm, {
                     "success_status": std.varSuccessMsg("NO_DATA_LIST", [{ "k": "OBJ", "v": entity }]).success_status
                     ,"success_msg": std.varSuccessMsg("NO_DATA_LIST", [{ "k": "OBJ", "v": entity }]).success_msg
                 });
             }
         }).catch(function (error) {
             return df.formatErrorRes(res, error, cntxtDtls, fnm, {});
         });
     }
 }
 /**************************************************************************************
* Controller     : get_RltdMstrLstCtrl
* Parameters     : req,res
* Description    : Get the list for dropdowns
* Change History :
* 24/06/2022    -  SCRIPT GENERATED  - Initial Function
*
***************************************************************************************/
exports.get_RltdMstrLstCtrl = function (req, res) {
    console.log("In get_RltdMstrLstCtrl ======>>>>>>>>")
     var fnm = "get_RltdMstrLstCtrl";
     // console.log("Parameters :: "+req.params.hndlr_tx);


     
     const key_id=(req.params.id=== undefined ? null:req.params.id);

     const entry_hndlr=(req.params.hndlr_tx=== undefined ? 'none':req.params.hndlr_tx);
     const rltd_entry_hndlr=(req.params.hndlr_tx=== undefined ? 'none':req.params.rltd_hndlr_tx);
     console.log("rltd_entry_hndlr :: "+rltd_entry_hndlr);
     //var clnt_id = (stngs.clnt_bsed==true) ? req.user.clnt.clnt_id : null;
     
     

     // console.log("local_tables.details['entry_lst'][entry_hndlr]");
     // console.log(local_tables.details['entry_lst'][entry_hndlr])
     if(local_tables.details.entry_lst[entry_hndlr]===undefined||local_tables.details.entry_lst[rltd_entry_hndlr]===undefined){
        return df.formatSucessRes(req, res, [], cntxtDtls, fnm, {
            "success_status": std.varSuccessMsg("NO_DATA_LIST", [{ "k": "OBJ", "v": 'defined entry' }]).success_status
            ,"success_msg": std.varSuccessMsg("NO_DATA_LIST", [{ "k": "OBJ", "v": 'defined entry' }]).success_msg
        });
    }else{
 
     
        const entry_key=local_tables.details.entry_lst[entry_hndlr]['prmry_ky_nm'];
        console.log("entry_key :: "+entry_key)
        let SQL_LST =  ldEntitiesUtils.gen_Search_sql(req,local_tables.details.entry_lst[rltd_entry_hndlr],{ [entry_key] : parseInt(req.params.id)},true); 
        console.log(SQL_LST)
        let entity=local_tables.details['entry_lst'][rltd_entry_hndlr]['etry_nm'];


     genMasterApi.get_MstrLstMdl(SQL_LST)
         .then(function (results) {
             if (results && results.length > 0) {  // When more than 0 records found
                 return df.formatSucessRes(req, res, results, cntxtDtls, fnm, {});
             } else{  // When No records in database
                 return df.formatSucessRes(req, res, results, cntxtDtls, fnm, {
                     "success_status": std.varSuccessMsg("NO_DATA_LIST", [{ "k": "OBJ", "v": entity }]).success_status
                     ,"success_msg": std.varSuccessMsg("NO_DATA_LIST", [{ "k": "OBJ", "v": entity }]).success_msg
                 });
             }
         }).catch(function (error) {
             return df.formatErrorRes(res, error, cntxtDtls, fnm, {});
         });
     }
 }
/**************************************************************************************
* Controller     : get_MstrPgeCtrl
* Parameters     : req,res
* Description    : get details of all Gender (Master data management)
* Change History :
* 24/06/2022    -  SCRIPT GENERATED  - Initial Function
*
***************************************************************************************/
exports.get_MstrPgeCtrl = function (req, res) {
    var fnm = "get_MstrPgeCtrl";
    var clnt_id = (stngs.clnt_bsed==true) ? req.user.clnt.clnt_id : null;
    

    genMasterApi.get_genMasterApi(req.user, clnt_id)
        .then(function (results) {
            if (results && results.length > 0) {  // When more than 0 records found
                return df.formatSucessRes(req, res, results, cntxtDtls, fnm, {});
            } else{  // When No records in database
                return df.formatSucessRes(req, res, results, cntxtDtls, fnm, {
                    "success_status": std.varSuccessMsg("NO_DATA_LIST", [{ "k": "OBJ", "v": entity }]).success_status
                    ,"success_msg": std.varSuccessMsg("NO_DATA_LIST", [{ "k": "OBJ", "v": entity }]).success_msg
                });
            }
        }).catch(function (error) {
            return df.formatErrorRes(res, error, cntxtDtls, fnm, {});
        });
}
/**************************************************************************************
* Controller     : ins_MstrDtaCtrl
* Parameters     : req,res
* Description    : Add new  gender
* Change History : 
* 24/06/2022    -  SCRIPT GENERATED  - Initial Function
*
***************************************************************************************/
exports.ins_MstrDtaCtrl = function (req, res) {
    var fnm = "ins_MstrDtaCtrl";

    var clnt_id = (stngs.clnt_bsed==true) ? req.user.clnt.clnt_id : null;
    
    var data = (req.body.data == undefined) ? req.body :req.body.data;
   // console.log(data)

   const entry_hndlr=(req.params.hndlr_tx=== undefined ? 'none':req.params.hndlr_tx)
    var INS_SQL= ldEntitiesUtils.gen_Ins_sql(req,local_tables.details.entry_lst[entry_hndlr],data);
    console.log(INS_SQL,'INS_SQL')
    let entity=local_tables.details.entry_lst[entry_hndlr]['etry_nm'];
    console.log(local_tables.details.entry_lst[entry_hndlr].vldtns,"entity")
    validate.validate_input_params(data, local_tables.details.entry_lst[entry_hndlr]['vldtns']['ins'], function (err, n_val) {

        if (n_val.status != 1) {
            return df.formatErrorRes(res, [{ "message": n_val.error_msg }], cntxtDtls, fnm, { "error_status": n_val.status, "err_message": n_val.msg });
        } else { // valid request body
            
                dbutil.validate_duplicate_db_data(local_tables.details.entry_lst[entry_hndlr]['etry_tble_nm']
                                                ,local_tables.details.entry_lst[entry_hndlr]['vldtns']['unq']  
                                                ,data,null,null,clnt_id,(vld,msg)=>{
                                                    console.log("callback for duplicates called vld ::"+vld)
                if(vld==true) { //-- Data with similar data already exists
                    return df.formatErrorRes(  res, [{ "message": msg }], cntxtDtls, fnm, {
                        "error_status":std.varSuccessMsg("ERROR_INSERT_DUPLICATE", [{ "k": "OBJ", "v": entity }]).success_status
                        ,"err_message": msg
                    });
                }else{ // correct data
                               
                                genMasterApi.insrt_genMasterApi(INS_SQL)
                                .then(function (results) {
                    
                                    if (results.affectedRows > 0){ // Successfully Inserted
                                        return df.formatSucessRes(req, res, results, cntxtDtls, fnm, {
                                            "success_status":std.varSuccessMsg("SUCCESS_INSERT", [{ "k": "OBJ", "v": entity }]).success_status
                                            ,"success_msg": std.varSuccessMsg("SUCCESS_INSERT", [{ "k": "OBJ", "v": entity }]).success_msg
                                        });
                                    }
                                   else { //-- Not Inserted
                                    return df.formatErrorRes(res, results, cntxtDtls, fnm, {
                                          "error_status": std.varSuccessMsg("FAILED_INSERT", [{ "k": "OBJ", "v": entity }]).success_status
                                         , "err_message": std.varSuccessMsg("FAILED_INSERT", [{ "k": "OBJ", "v": entity }]).success_msg
                                        });
                                   }
                                }).catch(function (error) {
                                                             return df.formatErrorRes(res, error, cntxtDtls, fnm,{
                                                "error_status": std.varSuccessMsg("ERROR_INSERT", [{ "k": "OBJ", "v": entity }]).success_status
                                              , "err_message": std.varSuccessMsg("ERROR_INSERT", [{ "k": "OBJ", "v": entity }]).success_msg
                                   });
                                });

                        
                        }//-- Correct data else end
                    }); // -- validate_duplicate_db_data
                     
        }
    })
}

/**************************************************************************************
* Controller     : upd_MstrDtaCtrl
* Parameters     : req,res
* Description    : Update existing  gender
* Change History :
* 24/06/2022    -  SCRIPT GENERATED  - Initial Function
*
***************************************************************************************/
exports.upd_MstrDtaCtrl = function (req, res) {
    var fnm = "upd_MstrDtaCtrl";

    const entry_hndlr=(req.params.hndlr_tx=== undefined ? 'none':req.params.hndlr_tx)
    var clnt_id = (stngs.clnt_bsed==true) ? req.user.clnt.clnt_id : null;
    
    var data = (req.body.data == undefined) ? req.body :req.body.data;
    console.table(data)



    validate.validate_input_params(req.params, local_tables.details.entry_lst[entry_hndlr]['vldtns']['del']
        , function (err, n_val) {
        // console.log(err)

        let ky_val = (req.params.id=== undefined ? null :req.params.id);
        var UPD_SQL= ldEntitiesUtils.gen_Update_sql(req,local_tables.details.entry_lst[entry_hndlr],data,ky_val);
        console.log(UPD_SQL,"upd_Ctrl")
        let entity=local_tables.details.entry_lst[entry_hndlr]['etry_nm'];

        if (n_val.status != 1) {
            return df.formatErrorRes(res, [{ "message": n_val.error_msg }], cntxtDtls, fnm, { "error_status": n_val.status, "err_message": n_val.msg });
        } else { // valid request body
            validate.validate_input_params(data, local_tables.details.entry_lst[entry_hndlr]['vldtns']['ins']
                , function (err, n_val) {
                // console.log(n_val)
                if (n_val.status != 1) {
                    return df.formatErrorRes(res, [{ "message": n_val.error_msg }], cntxtDtls, fnm, { "error_status": n_val.status, "err_message": n_val.msg });
                } else { // valid formated request body
                    let pky_field = local_tables.details.entry_lst[entry_hndlr]['prmry_ky_nm']
                    
                    dbutil.validate_duplicate_db_data(local_tables.details.entry_lst[entry_hndlr]['etry_tble_nm']
                                                    ,local_tables.details.entry_lst[entry_hndlr]['vldtns']['unq']
                                                    ,data,null,pky_field+" != "+ky_val,clnt_id,(vld,msg)=>{
                    if(vld==true) { //-- Data with similar data already exists
                        return df.formatErrorRes(  res, [{ "message": msg }], cntxtDtls, fnm, {
                            "error_status":std.varSuccessMsg("ERROR_INSERT_DUPLICATE", [{ "k": "OBJ", "v": entity }]).success_status
                            ,"err_message": msg
                        });
                    }else{ // correct data
                        
                            genMasterApi.updte_genMasterApi(UPD_SQL)
                                .then(function (results) {
                                    if (results.affectedRows > 0){ // Successfully Update
                                        return df.formatSucessRes(req, res, results, cntxtDtls, fnm, {
                                            "success_status":std.varSuccessMsg("SUCCESS_UPDATE", [{ "k": "OBJ", "v": entity }]).success_status
                                            ,"success_msg": std.varSuccessMsg("SUCCESS_UPDATE", [{ "k": "OBJ", "v": entity }]).success_msg
                                        }); 
                                    }else{
                                         return df.formatErrorRes(res, results, cntxtDtls, fnm, {
                                            "error_status": std.varSuccessMsg("ZERO_UPDATE", [{ "k": "OBJ", "v": entity }]).success_status
                                        , "err_message": std.varSuccessMsg("ZERO_UPDATE", [{ "k": "OBJ", "v": entity }]).success_msg
                                        });
                                    }
                                }).catch(function (error) {
                                    console.log("error received in update API")
                                    if(error['err_status'] === 608){ 
                                        return df.formatErrorRes(res, null, cntxtDtls, fnm, {
                                            "error_status": std.varSuccessMsg("NOCHANGE_UPDATE", [{ "k": "OBJ", "v": entity }]).success_status
                                        , "err_message": std.varSuccessMsg("NOCHANGE_UPDATE", [{ "k": "OBJ", "v": entity }]).success_msg
                                        });
                                    }else{
                                        return df.formatErrorRes(res, null, cntxtDtls, fnm, {
                                            "error_status": std.varSuccessMsg("ERROR_UPDATE", [{ "k": "OBJ", "v": entity }]).success_status
                                        , "err_message": std.varSuccessMsg("ERROR_UPDATE", [{ "k": "OBJ", "v": entity }]).success_msg
                                        });
                                    }

                                });
            
                        }//-- Correct data else end
                    }); // -- validate_duplicate_db_data
                       
                } 
            })
        }
    })

}
/**************************************************************************************
* Controller     : Undlt_MstrDtaCtrl
* Parameters     : req,res
* Description    : Update existing  gender
* Change History :
* 24/06/2022    -  SCRIPT GENERATED  - Initial Function
*
***************************************************************************************/
exports.Undlt_MstrDtaCtrl = function (req, res) {
    var fnm = "Undlt_MstrDtaCtrl";
    console.log(fnm)
    const entry_hndlr=(req.params.hndlr_tx=== undefined ? 'none':req.params.hndlr_tx)
    var clnt_id = (stngs.clnt_bsed==true) ? req.user.clnt.clnt_id : null;
    
    console.log(req.params)
    validate.validate_input_params(req.params, local_tables.details.entry_lst[entry_hndlr]['vldtns']['del']
        , function (err, n_val) {
        if (n_val.status != 1) {
            return df.formatErrorRes(res, [{ "message": n_val.error_msg }], cntxtDtls, fnm, { "error_status": n_val.status, "err_message": n_val.msg });
        } else { // valid request body
            console.log("Input valid")
            let ky_val = (req.params.id=== undefined ? null :req.params.id);
            var UN_DEL_SQL= ldEntitiesUtils.gen_UnDel_sql(req,local_tables.details.entry_lst[entry_hndlr],ky_val);
            console.log(UN_DEL_SQL)
            let entity=local_tables.details.entry_lst[entry_hndlr]['etry_nm'];

            genMasterApi.dlte_genMasterApi(UN_DEL_SQL)
                .then(function (results) {
                    if (results.affectedRows > 0){ // Successfully Deleted
                        return df.formatSucessRes(req, res, results, cntxtDtls, fnm, {
                            "success_status":std.varSuccessMsg("SUCCESS_DELETE", [{ "k": "OBJ", "v": entity }]).success_status
                            ,"success_msg": std.varSuccessMsg("SUCCESS_DELETE", [{ "k": "OBJ", "v": entity }]).success_msg
                        });
                    }else{
                        return df.formatErrorRes(res, results, cntxtDtls, fnm, {
                            "error_status": std.varSuccessMsg("ZERO_DELETE", [{ "k": "OBJ", "v": entity }]).success_status
                           , "err_message": std.varSuccessMsg("ZERO_DELETE", [{ "k": "OBJ", "v": entity }]).success_msg
                          });
                    }
                }).catch(function (error) {
                    console.error(error)
                    return df.formatErrorRes(res, null, cntxtDtls, fnm, {
                        "error_status": std.varSuccessMsg("ERROR_DELETE", [{ "k": "OBJ", "v": entity }]).success_status
                       , "err_message": std.varSuccessMsg("ERROR_DELETE", [{ "k": "OBJ", "v": entity }]).success_msg
                      });
                });
        }
    })

}
/**************************************************************************************
* Controller     : dlt_MstrDtaCtrl
* Parameters     : req,res
* Description    : Delete existing  gender
* Change History :
* 24/06/2022    -  SCRIPT GENERATED  - Initial Function
*
***************************************************************************************/
exports.dlt_MstrDtaCtrl = function (req, res) {
    var fnm = "dlt_MstrDtaCtrl";
    console.log(fnm)
    const entry_hndlr=(req.params.hndlr_tx=== undefined ? 'none':req.params.hndlr_tx)
    var clnt_id = (stngs.clnt_bsed==true) ? req.user.clnt.clnt_id : null;
    
    console.log(req.params)
    validate.validate_input_params(req.params, local_tables.details.entry_lst[entry_hndlr]['vldtns']['del']
        , function (err, n_val) {
        if (n_val.status != 1) {
            return df.formatErrorRes(res, [{ "message": n_val.error_msg }], cntxtDtls, fnm, { "error_status": n_val.status, "err_message": n_val.msg });
        } else { // valid request body
            console.log("Input valid")
            let ky_val = (req.params.id=== undefined ? null :req.params.id);
            var DEL_SQL= ldEntitiesUtils.gen_Del_sql(req,local_tables.details.entry_lst[entry_hndlr],ky_val);
            console.log(DEL_SQL)
            let entity=local_tables.details.entry_lst[entry_hndlr]['etry_nm'];

            genMasterApi.dlte_genMasterApi(DEL_SQL)
                .then(function (results) {
                    if (results.affectedRows > 0){ // Successfully Deleted
                        return df.formatSucessRes(req, res, results, cntxtDtls, fnm, {
                            "success_status":std.varSuccessMsg("SUCCESS_DELETE", [{ "k": "OBJ", "v": entity }]).success_status
                            ,"success_msg": std.varSuccessMsg("SUCCESS_DELETE", [{ "k": "OBJ", "v": entity }]).success_msg
                        });
                    }else{
                        return df.formatErrorRes(res, results, cntxtDtls, fnm, {
                            "error_status": std.varSuccessMsg("ZERO_DELETE", [{ "k": "OBJ", "v": entity }]).success_status
                           , "err_message": std.varSuccessMsg("ZERO_DELETE", [{ "k": "OBJ", "v": entity }]).success_msg
                          });
                    }
                }).catch(function (error) {
                    console.error(error)
                    return df.formatErrorRes(res, null, cntxtDtls, fnm, {
                        "error_status": std.varSuccessMsg("ERROR_DELETE", [{ "k": "OBJ", "v": entity }]).success_status
                       , "err_message": std.varSuccessMsg("ERROR_DELETE", [{ "k": "OBJ", "v": entity }]).success_msg
                      });
                });
        }
    })
}


