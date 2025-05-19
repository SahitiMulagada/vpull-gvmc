
var df = require(appRoot + '/utils/dflower.utils');
var cntxtDtls = df.getModuleMetaData(__dirname, __filename);
var jsonUtils = require(appRoot + '/utils/json.utils');

var localMdl = require('../models/localTablesMdl');


var std = require(appRoot + '/utils/standardMessages');

var _ = require('lodash');


/**************************************************************************************
* Controller     : loadLocalTablesCtrl
* Parameters     : req,res()
* Description    : 
* Change History :
* 19/04/2021   -Sunil Mulagada - Added parameter validation and location outside city condition
***************************************************************************************/
exports.loadLocalTablesCtrl = function (req, res) {
    var fnm = "loadLocalTablesCtrl";

    console.info( cntxtDtls, 100, `In ${fnm}`);
    let usr = (req.user === undefined) ? null : req.user;
    localMdl.getLocalTablesMdl(usr).then(function (results) {
        //console.log(JSON.stringify(results))
        if (results.length == 0) {
            df.formatErrorRes(res, null, cntxtDtls, fnm, std.varErrorMsg('LOCATION_OUSIDE_LIMITS'));
        } else {
            local_tables.summary=[];
            for(let i=0;i<results.length;i++){

                localMdl.execSelectMdl(results[i]['sql_tx']).then(function (sql_result){
                    local_tables.details[results[i]['tble_nm']]=sql_result;
                    local_tables.summary.push({tble_id:results[i].tble_id,tble_nm:results[i].tble_nm
                                            ,ttl_ct:results[i].ttl_ct,hndl_tx:results[i].hndl_tx
                                            ,rcrt_ct:sql_result.length
                                            ,load_ts:results[i].load_ts
                                            ,dscn_tx:results[i].dscn_tx});

                    if(i==results.length-1){
                        df.formatSucessRes(req, res, local_tables.summary, cntxtDtls, fnm, std.varSuccessMsg("LODED_LOCAL_TABLES", [{ "k": "TBLE_CT", "v": results.length }]));
                    }
                   // console.log(sql_result)
                }, function (error) {
                    df.formatErrorRes(res, error, cntxtDtls, fnm, {});
                });
            }
           
        }
    }, function (error) {
        df.formatErrorRes(res, error, cntxtDtls, fnm, {});
    });
}

exports.getAllLocalTableDtlsCtrl = function (req, res) {
    var fnm = "getAllLocalTableDtlsCtrl";
    df.formatSucessRes(req, res, local_tables.details, cntxtDtls, fnm, {});
}

exports.getLocalTableDtlsCtrl = function (req, res) {
    console.info(req.params['table'])
    var fnm = "getLocalTableDtlsCtrl";
    if(req.params['table']=== undefined 
    || local_tables.details[req.params['table']]=== undefined){
        df.formatSucessRes(req, res, local_tables.summary, cntxtDtls, fnm, {});
    }else 
    df.formatSucessRes(req, res, local_tables.details[req.params['table']], cntxtDtls, fnm, {});
}
exports.getLocalTableSmryCtrl = function (req, res) {
    var fnm = "getLocalTableSmryCtrl";
    df.formatSucessRes(req, res, local_tables.summary, cntxtDtls, fnm, {});
}