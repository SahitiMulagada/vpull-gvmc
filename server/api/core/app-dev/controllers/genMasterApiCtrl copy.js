var df              = require(appRoot + '/utils/dflower.utils');
var cntxtDtls       = df.getModuleMetaData(__dirname, __filename);
var jsonUtils       = require(appRoot + '/utils/json.utils');

var std             = require(appRoot + '/utils/standardMessages');
var dbutil          = require(appRoot + '/utils/db.utils');

var genMasterApi    = require('../models/genMasterApiMdl');
var entity="Gender"
var entity_single="gender"

var stngs={"clnt_bsed":false,"tnt_basd":false}

function update_entry (){
    console.log("update_entry  update_entry update_entry");
    local_tables.details['entry_lst']={}
    local_tables.details['entry_lst']['gender']={
        'entry_id':1,'etry_tble_nm':'usr_gndr_lst_t','entry_nm':'Gender','db_id':1,"db_hndl_tx":'default'
    ,'etry_type_id':12
    ,'clnt_in':0,'hrchy_in':false
    ,'api':{
        'get_':{
            'mthd':'get'
            ,'data':''
            ,'dscn_tx':''
            ,'vldte_b':''
            ,'vldte_q':''
            ,'slct_qry_tx':"SELECT gndr_id,gndr_nm,gndr_cd FROM usr_gndr_lst_t where a_in=1"
        },
        'put_':{

        },post_:{},delete_:{},list_:{'slct_qry_tx':"SELECT gndr_id,gndr_nm,gndr_cd FROM usr_gndr_lst_t where a_in=1"}
    }
    ,pge:{
        'default':{
            'tmplte_nm':''
            ,'tle_tx':''
            ,'grd_tx':''
            ,'frm_tx':[]
            ,'smry':[]
            ,'filters':[]
            ,rles:[]
            ,api:{'data':'','update':'','new':'','del':'','select':'','details':''}
        }
        
    }
    ,slct_qry_tx:"SELECT grd_id,grd_nm,grd_cd,clnt_id FROM gndrl_lst_t"
    ,insert_qry_tx:""
    ,updr_qry_tx:""
    ,dl_qry_tx:"" 
    ,'sel_clmns':['clmn_id','tble_clmn_nm','unq_in','vldtr_id','vldtr_nm','unq_wthn_flds_tx','srce_id','prmn_lvl_id','dflt_vle_tx'
            ,'rqrd_in','incmt_in','udble_in'
            ,'rfnce_clmn_in']
    ,'rfnce_slt':[]
    ,'lst_clmns':['gndr_id','gndr_cd','gndr_nm']
    ,'ky_clmn':'gndr_id'
    ,vldt_clmns:[
        { "field": "gndr_id", "type": "int", "required": false, "name": "Gender ID" },
        { "field": "gndr_nm", "type": "text", "required": true, "name": "Gender Name" },
        { "field": "gndr_cd", "type": "text", "required": false, "name": "Gender code" },
        { "field": "dscn_tx", "type": "description", "required": true, "name": "Description" }]
    ,grd_clmsn:[]
    ,frm_clmns:[]
    ,rles_lst:[] 
    ,frm_rfnces:[]
    ,smry_lst:[]}
}
/**************************************************************************************
* Controller     : get_MstrDtaLstCtrl
* Parameters     : req,res
* Description    :  get list of all Gender (For dropdowns/lists)
* SNo  *    Date    * Developer Name   *   Comment
* 1    * 05/04/2022 * SCRIPT DENERATED   * Initial Code
*
***************************************************************************************/
exports.get_MstrDtaLstCtrl = function (req, res) {
    var fnm = "get_MstrDtaLstCtrl";
    var clnt_id = (stngs.clnt_bsed==true) ? req.user.clnt.clnt_id : null;

  
    console.log(local_tables.details['entry_lst'])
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
* Controller     : get_MstrDtaApiCtrl
* Parameters     : req,res
* Description    :  get list of all Gender (For dropdowns/lists)
* SNo  *    Date    * Developer Name   *   Comment
* 1    * 05/04/2022 * SCRIPT DENERATED   * Initial Code
*
***************************************************************************************/
exports.get_MstrDtaApiCtrl = function (req, res) {
    var fnm = "get_MstrDtaApiCtrl";
    var clnt_id = (stngs.clnt_bsed==true) ? req.user.clnt.clnt_id : null;

    local_tables.details['entry_lst']['gender']={'entry_id':1,'etry_tble_nm':'gndr_lst_t','db_id':1,"db_hndl_tx":'default'
                                                ,etry_type_id
                                                ,clnt_in:0,hrchy_in:false
                                                ,api:[{
                                                    'mthd':'get'
                                                    ,'data':''
                                                    ,'dscn_tx':''
                                                    ,'vldte_b':''
                                                    ,'vldte_q':''
                                                    ,'sql_tx':''
                                                }]
                                                ,pge:{
                                                    'default':{
                                                        'tmplte_nm':''
                                                        ,'tle_tx':''
                                                        ,'grd_tx':''
                                                        ,'frm_tx':[]
                                                        ,'smry':[]
                                                        ,rles:[]
                                                        ,api:[]
                                                    }
                                                    
                                                }
                                                ,slct_qry_tx:"SELECT grd_id,grd_nm,grd_cd,clnt_id FROM gndrl_lst_t"
                                                ,insert_qry_tx:""
                                                ,updr_qry_tx:""
                                                ,dl_qry_tx:""
                                                ,'sel_clmns':['clmn_id','tble_clmn_nm','unq_in','vldtr_id','vldtr_nm','unq_wthn_flds_tx','srce_id','prmn_lvl_id','dflt_vle_tx'
                                                        ,'rqrd_in','incmt_in','udble_in'
                                                        ,'rfnce_clmn_in']
                                                ,'rfnce_slt':[]
                                                ,'lst_clmns':['gndr_id','gndr_cd','gndr_nm']
                                                ,'ky_clmn':'gndr_id'
                                                ,vldt_clmns:[
                                                    { "field": "gndr_id", "type": "int", "required": false, "name": "Gender ID" },
                                                    { "field": "gndr_nm", "type": "text", "required": true, "name": "Gender Name" },
                                                    { "field": "gndr_cd", "type": "text", "required": false, "name": "Gender code" },
                                                    { "field": "dscn_tx", "type": "description", "required": true, "name": "Description" }]
                                                ,grd_clmsn:[]
                                                ,frm_clmns:[]
                                                ,rles_lst:[] 
                                                ,frm_rfnces:[]
                                                ,smry_lst:[]}
    console.log(local_tables.details['entry_lst'])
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
* Controller     : get_MstrDtaCtrl
* Parameters     : req,res
* Description    : get details of all Gender (Master data management)
* Change History :
* 24/06/2022    -  SCRIPT GENERATED  - Initial Function
*
***************************************************************************************/
exports.get_MstrDtaCtrl = function (req, res) {
   // console.log("In get_MstrDtaCtrl ======>>>>>>>>")
    var fnm = "get_MstrDtaCtrl";
    // console.log("Parameters :: "+req.params.hndlr_tx);
    const entry_hndlr=(req.params.hndlr_tx=== undefined ? 'none':req.params.hndlr_tx)
    //var clnt_id = (stngs.clnt_bsed==true) ? req.user.clnt.clnt_id : null;
    
    update_entry();
    // console.log("local_tables.details['entry_lst'][entry_hndlr]");
    // console.log(local_tables.details['entry_lst'][entry_hndlr])
    if(local_tables.details['entry_lst'][entry_hndlr]===undefined){
        return df.formatSucessRes(req, res, [], cntxtDtls, fnm, {
            "success_status": std.varSuccessMsg("NO_DATA_LIST", [{ "k": "OBJ", "v": 'defined entry' }]).success_status
            ,"success_msg": std.varSuccessMsg("NO_DATA_LIST", [{ "k": "OBJ", "v": 'defined entry' }]).success_msg
        });
    }else{

    
    // console.log("In ['entry_lst']['gender'] ")
    // console.log(local_tables.details['entry_lst'][entry_hndlr]['api']['get_']['slct_qry_tx']);
    let SQL_LST = local_tables.details['entry_lst'][entry_hndlr]['api']['get_']['slct_qry_tx'];
    let entity=local_tables.details['entry_lst'][entry_hndlr]['entry_nm'];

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
* Controller     : get_MstrLstCtrl
* Parameters     : req,res
* Description    : get details of all Gender (Master data management)
* Change History :
* 24/06/2022    -  SCRIPT GENERATED  - Initial Function
*
***************************************************************************************/
exports.get_MstrLstCtrl = function (req, res) {
    // console.log("In get_MstrDtaCtrl ======>>>>>>>>")
     var fnm = "get_MstrDtaCtrl";
     // console.log("Parameters :: "+req.params.hndlr_tx);
     const entry_hndlr=(req.params.hndlr_tx=== undefined ? 'none':req.params.hndlr_tx)
     //var clnt_id = (stngs.clnt_bsed==true) ? req.user.clnt.clnt_id : null;
     
     update_entry();
     // console.log("local_tables.details['entry_lst'][entry_hndlr]");
     // console.log(local_tables.details['entry_lst'][entry_hndlr])
     if(local_tables.details['entry_lst'][entry_hndlr]===undefined){
         return df.formatSucessRes(req, res, [], cntxtDtls, fnm, {
             "success_status": std.varSuccessMsg("NO_DATA_LIST", [{ "k": "OBJ", "v": 'defined entry' }]).success_status
             ,"success_msg": std.varSuccessMsg("NO_DATA_LIST", [{ "k": "OBJ", "v": 'defined entry' }]).success_msg
         });
     }else{
 
     
     // console.log("In ['entry_lst']['gender'] ")
     // console.log(local_tables.details['entry_lst'][entry_hndlr]['api']['get_']['slct_qry_tx']);
     let SQL_LST = local_tables.details['entry_lst'][entry_hndlr]['api']['lst_']['slct_qry_tx'];
     let entity=local_tables.details['entry_lst'][entry_hndlr]['entry_nm'];
 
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
    console.log(data)
    validate.validate_input_params(data, [
             { "field": "gndr_nm", "type": "alpha_space", "required": true, "name": "Gender Name" }, 
             { "field": "gndr_cd", "type": "alpha", "required": true, "name": "Gender code" }, 
              
    ], function (err, n_val) {

        if (n_val.status != 1) {
            return df.formatErrorRes(res, [{ "message": n_val.error_msg }], cntxtDtls, fnm, { "error_status": n_val.status, "err_message": n_val.msg });
        } else { // valid request body
            
                dbutil.validate_duplicate_db_data("usr_gndr_lst_t",[   { "flds": "gndr_cd",  "nm": "Gender code" }, 
                                                                      ]
                ,data,null,null,clnt_id,(vld,msg)=>{
                if(vld==true) { //-- Data with similar data already exists
                    return df.formatErrorRes(  res, [{ "message": msg }], cntxtDtls, fnm, {
                        "error_status":std.varSuccessMsg("ERROR_INSERT_DUPLICATE", [{ "k": "OBJ", "v": entity_single }]).success_status
                        ,"err_message": msg
                    });
                }else{ // correct data
                    
                                genMasterApi.insrt_genMasterApi(data,req.user, clnt_id)
                                .then(function (results) {
                                    if (results.affectedRows > 0){ // Successfully Inserted
                                        return df.formatSucessRes(req, res, results, cntxtDtls, fnm, {
                                            "success_status":std.varSuccessMsg("SUCCESS_INSERT", [{ "k": "OBJ", "v": entity_single }]).success_status
                                            ,"success_msg": std.varSuccessMsg("SUCCESS_INSERT", [{ "k": "OBJ", "v": entity_single }]).success_msg
                                        });
                                    }
                                   else { //-- Not Inserted
                                    return df.formatErrorRes(res, results, cntxtDtls, fnm, {
                                          "error_status": std.varSuccessMsg("FAILED_INSERT", [{ "k": "OBJ", "v": entity_single }]).success_status
                                         , "err_message": std.varSuccessMsg("FAILED_INSERT", [{ "k": "OBJ", "v": entity_single }]).success_msg
                                        });
                                   }
                                }).catch(function (error) {
                                   return df.formatErrorRes(res, error, cntxtDtls, fnm,{
                                                "error_status": std.varSuccessMsg("ERROR_INSERT", [{ "k": "OBJ", "v": entity_single }]).success_status
                                              , "err_message": std.varSuccessMsg("ERROR_INSERT", [{ "k": "OBJ", "v": entity_single }]).success_msg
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

    var clnt_id = (stngs.clnt_bsed==true) ? req.user.clnt.clnt_id : null;
    
    var data = (req.body.data == undefined) ? req.body :req.body.data;
    console.table(data)
    validate.validate_input_params(req.params, [
         { "field": "gndr_id", "type": "int", "required": true, "name": "Gender Identifier" }, 
          
    ], function (err, n_val) {
        // console.log(err)
        if (n_val.status != 1) {
            return df.formatErrorRes(res, [{ "message": n_val.error_msg }], cntxtDtls, fnm, { "error_status": n_val.status, "err_message": n_val.msg });
        } else { // valid request body
            validate.validate_input_params(data, [
             { "field": "gndr_nm", "type": "alpha_space", "required": true, "name": "Gender Name" }, 
             { "field": "gndr_cd", "type": "alpha", "required": true, "name": "Gender code" }, 
              
            ], function (err, n_val) {
                // console.log(n_val)
                if (n_val.status != 1) {
                    return df.formatErrorRes(res, [{ "message": n_val.error_msg }], cntxtDtls, fnm, { "error_status": n_val.status, "err_message": n_val.msg });
                } else { // valid formated request body

                    
                    dbutil.validate_duplicate_db_data("usr_gndr_lst_t",[   { "flds": "gndr_cd",  "nm": "Gender code" }, 
                                                                          ]
                    ,data,null,"gndr_id != "+req.params.gndr_id,clnt_id,(vld,msg)=>{
                    if(vld==true) { //-- Data with similar data already exists
                        return df.formatErrorRes(  res, [{ "message": msg }], cntxtDtls, fnm, {
                            "error_status":std.varSuccessMsg("ERROR_INSERT_DUPLICATE", [{ "k": "OBJ", "v": entity_single }]).success_status
                            ,"err_message": msg
                        });
                    }else{ // correct data
                        
                            genMasterApi.updte_genMasterApi(data,req.params,req.user,  clnt_id)
                                .then(function (results) {
                                    if (results.affectedRows > 0){ // Successfully Update
                                        return df.formatSucessRes(req, res, results, cntxtDtls, fnm, {
                                            "success_status":std.varSuccessMsg("SUCCESS_UPDATE", [{ "k": "OBJ", "v": entity_single }]).success_status
                                            ,"success_msg": std.varSuccessMsg("SUCCESS_UPDATE", [{ "k": "OBJ", "v": entity_single }]).success_msg
                                        });
                                    }else{
                                        return df.formatErrorRes(res, results, cntxtDtls, fnm, {
                                            "error_status": std.varSuccessMsg("ZERO_UPDATE", [{ "k": "OBJ", "v": entity_single }]).success_status
                                        , "err_message": std.varSuccessMsg("ZERO_UPDATE", [{ "k": "OBJ", "v": entity }]).success_msg
                                        });
                                    }
                                }).catch(function (error) {
                                    return df.formatErrorRes(res, results, cntxtDtls, fnm, {
                                        "error_status": std.varSuccessMsg("ERROR_UPDATE", [{ "k": "OBJ", "v": entity_single }]).success_status
                                    , "err_message": std.varSuccessMsg("ERROR_UPDATE", [{ "k": "OBJ", "v": entity_single }]).success_msg
                                    });
                                });
            
                        }//-- Correct data else end
                    }); // -- validate_duplicate_db_data
                       
                } 
            })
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

    var clnt_id = (stngs.clnt_bsed==true) ? req.user.clnt.clnt_id : null;
    
    console.log(req.params)
    validate.validate_input_params(req.params, [
     { "field": "gndr_id", "type": "int", "required": true, "name": "Gender Identifier" }, 
      
    ], function (err, n_val) {
        if (n_val.status != 1) {
            return df.formatErrorRes(res, [{ "message": n_val.error_msg }], cntxtDtls, fnm, { "error_status": n_val.status, "err_message": n_val.msg });
        } else { // valid request body
            console.log("Input valid")
            genMasterApi.dlte_genMasterApi(req.params, req.user, clnt_id)
                .then(function (results) {
                    if (results.affectedRows > 0){ // Successfully Deleted
                        return df.formatSucessRes(req, res, results, cntxtDtls, fnm, {
                            "success_status":std.varSuccessMsg("SUCCESS_DELETE", [{ "k": "OBJ", "v": entity_single }]).success_status
                            ,"success_msg": std.varSuccessMsg("SUCCESS_DELETE", [{ "k": "OBJ", "v": entity_single }]).success_msg
                        });
                    }else{
                        return df.formatErrorRes(res, results, cntxtDtls, fnm, {
                            "error_status": std.varSuccessMsg("ZERO_DELETE", [{ "k": "OBJ", "v": entity_single }]).success_status
                           , "err_message": std.varSuccessMsg("ZERO_DELETE", [{ "k": "OBJ", "v": entity_single }]).success_msg
                          });
                    }
                }).catch(function (error) {
                    return df.formatErrorRes(res, results, cntxtDtls, fnm, {
                        "error_status": std.varSuccessMsg("ERROR_DELETE", [{ "k": "OBJ", "v": entity_single }]).success_status
                       , "err_message": std.varSuccessMsg("ERROR_DELETE", [{ "k": "OBJ", "v": entity_single }]).success_msg
                      });
                });
        }
    })
}


