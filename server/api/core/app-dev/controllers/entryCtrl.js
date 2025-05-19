var df = require(appRoot + '/utils/dflower.utils'); 
var cntxtDtls = df.getModuleMetaData(__dirname, __filename);
var jsonUtils = require(appRoot + '/utils/json.utils');
var appstrMdl= require('../models/entryMdl');

/**************************************************************************************
* Controller     : getappsLst
* Parameters     : req,res()
* Description    : To get list of apps
* Change History :
* 15/10/2020   - B V S Sri Vardhan - Initial Function
*
***************************************************************************************/
exports.getappsLstCtrl = function (req, res) {
    var fnm = "getappsLstCtrl";
    var clnt_id = req.user.clnt.clnt_id;
    
    var cmpnt_id = req.params.cmpnt_id
    validate.validate_input_params(req.params, [{ "field": "cmpnt_id", "type": "int", "required": true, "name": "Component ID" }], function (err, n_val) {
          if (n_val.status != 1) {
              return df.formatErrorRes(res, [{ "message": n_val.error_msg }], cntxtDtls, fnm, { "error_status": n_val.status, "err_message": n_val.msg });
          }
          else
          {
           console.log( cntxtDtls, 100, `In ${fnm}`);
            // Model gets called Here 
            appstrMdl.getappsLstMdl(cmpnt_id,clnt_id).then(function (results) {
                df.formatSucessRes(req, res, results, cntxtDtls, fnm, {});
            }, function (error) {
                df.formatErrorRes(res, error, cntxtDtls, fnm, {});
            });
          }
        })
    
}

/**************************************************************************************
* Controller     : get app category List
* Parameters     : req,res()
* Description    : To get app categories
* Change History :
* 15/10/2020   - B V S Sri Vardhan - Initial Function
*
***************************************************************************************/
exports.getappctgryLstCtrl = function (req, res) {
    var fnm = "getappctgryLstCtrl";
    var clnt_id = req.user.clnt.clnt_id;
    
    
   console.log( cntxtDtls, 100, `In ${fnm}`);
    // Model gets called Here 
    appstrMdl.getappctgryLstMdl().then(function (results) {
        df.formatSucessRes(req, res, results, cntxtDtls, fnm, {});
    }, function (error) {
        df.formatErrorRes(res, error, cntxtDtls, fnm, {});
    });
}

/**************************************************************************************
* Controller     : get app Details List
* Parameters     : req,res()
* Description    : To get app details
* Change History :
* 15/10/2020   - B V S Sri Vardhan - Initial Function
*
***************************************************************************************/
exports.getappDtlsCtrl = function (req, res) {
    var fnm = "getappDtlsCtrl";
    var clnt_id = req.user.clnt.clnt_id;
    
    var url= req.body.url
    // return;
    var reqBody={};
    if(req.body === undefined ) null
    else reqBody=req.body;
    console.log(req.body)
   console.log( cntxtDtls, 100, `In ${fnm}`);
    // Model gets called Here 
    validate.validate_input_params(reqBody, [{ "field": "url", "type": "special_name", "required": true, "name": "Application Url"}], function (err, n_val) {
          if (n_val.status != 1) {
              return df.formatErrorRes(res, [{ "message": n_val.error_msg }], cntxtDtls, fnm, { "error_status": n_val.status, "err_message": n_val.msg });
          }
        else
    {
        appstrMdl.getappDtlsMdl(url,clnt_id).then(function (results) {
            df.formatSucessRes(req, res, results, cntxtDtls, fnm, {});
        }, function (error) {
            df.formatErrorRes(res, error, cntxtDtls, fnm, {});
        });
    }})
    
}
