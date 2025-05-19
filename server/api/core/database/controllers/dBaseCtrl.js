var df = require(appRoot + '/utils/dflower.utils');
var cntxtDtls = df.getModuleMetaData(__dirname, __filename);
var jsonUtils = require(appRoot + '/utils/json.utils');
var log = require(appRoot + '/utils/logmessages');
var request = require('request');
const { json } = require('body-parser');
var _ = require('lodash');

var dBaseMdl = require('../models/dBaseMdl.js')

var replaceQuotesFromStrng = (body) => {
    Object.keys(body).filter((k) => {
        if (body[k] && typeof body[k] == "string") {
            body[k] = `${body[k].replace(/["']/g, "")}`;
        } else if (body[k] && Array.isArray(body[k])) {
            let counter = 0;
            body[k].filter((a) => {
                if (a && typeof a == "string") {
                    a = `${a.replace(/["']/g, "")}`;
                    body[k][counter] = a;
                } else if (a && typeof a == "object") {
                    replaceQuotesFromStrng(a);
                }
                counter++;
            });
        }
        else if (body[k] && typeof body[k] == 'object') {
            replaceQuotesFromStrng(body[k]);
        }
        else if (body[k] == null) {
            body[k] = "";
        }
    });

    return body;
};

/**************************************************************************************
* Controller     : get_DbTypeCtrl
* Parameters     : req,res()
* Description    : 
* Change History :
* 22/03/2023   - Sunil Mulagada - Initial Function
*
***************************************************************************************/
exports.get_DbTypeCtrl = function (req, res) {
    var fnm = "get_DbTypeCtrl";
   console.log( cntxtDtls, 100, `In ${fnm}`);
    // Model gets called Here 
    var data = (req.body.data == undefined) ? req.body : req.body.data;
    dBaseMdl.get_DbTypeMdl(req.user, data).then(function (results) {
        df.formatSucessRes(req, res, results, cntxtDtls, fnm, {});
    }, function (error) {
        df.formatErrorRes(res, error, cntxtDtls, fnm, {});
    });
}

/**************************************************************************************
* Controller     : get_RdbmsTypeCtrl
* Parameters     : req,res()
* Description    : 
* Change History :
* 22/03/2023   - Sunil Mulagada - Initial Function
*
***************************************************************************************/
exports.get_RdbmsTypeCtrl = function (req, res) {
    var fnm = "get_RdbmsTypeCtrl";
   console.log( cntxtDtls, 100, `In ${fnm}`);
    // Model gets called Here 
    var data = (req.body.data == undefined) ? req.body : req.body.data;
    dBaseMdl.get_RdbmsTypeMdl(req.user, data).then(function (results) {
        df.formatSucessRes(req, res, results, cntxtDtls, fnm, {});
    }, function (error) {
        df.formatErrorRes(res, error, cntxtDtls, fnm, {});
    });
}

/**************************************************************************************
* Controller     : get_RdbmsTypeCtrl
* Parameters     : req,res()
* Description    : 
* Change History :
* 22/03/2023   - Sunil Mulagada - Initial Function
*
***************************************************************************************/
exports.get_DBCnctrLstCtrl = function (req, res) {
    var fnm = "get_DBCnctrLstCtrl";
    console.log( cntxtDtls, 100, `In ${fnm}`);
    // Model gets called Here 
    var data = (req.body.data == undefined) ? req.body : req.body.data;
    dBaseMdl.get_DBCnctrLstMdl(req.user, data).then(function (results) {
        df.formatSucessRes(req, res, results, cntxtDtls, fnm, {});
    }, function (error) {
        df.formatErrorRes(res, error, cntxtDtls, fnm, {});
    });
}
/**************************************************************************************
* Controller     : get_DBSrceListCtrl
* Parameters     : req,res()
* Description    : 
* Change History :
* 22/03/2023   - Sunil Mulagada - Initial Function
*
***************************************************************************************/
exports.get_DBSrceListCtrl = function (req, res) {
    var fnm = "get_DBSrceListCtrl";
    console.log( cntxtDtls, 100, `In ${fnm}`);
    // Model gets called Here 
    var data = (req.body.data == undefined) ? req.body : req.body.data;
    dBaseMdl.get_DBSrceListMdl(req.user, data).then(function (results) {
        df.formatSucessRes(req, res, results, cntxtDtls, fnm, {});
    }, function (error) {
        df.formatErrorRes(res, error, cntxtDtls, fnm, {});
    });
}
