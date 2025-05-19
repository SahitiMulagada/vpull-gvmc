
var jwt = require('jsonwebtoken');
var validateToken = require('./jwtValidator');
var accessMdl = require('../models/accessMdl');
var std = require(appRoot + '/utils/standardMessages');
var df = require(appRoot + '/utils/dflower.utils');
var cntxtDtls = df.getModuleMetaData(__dirname, __filename);
var _ = require('lodash');
var log = require(appRoot + '/utils/logmessages');
var ssAuth2Ctrl = require(appRoot + '/server/api/modules/auth2/controllers/ssAuth2Ctrl');
/**
 * token validation
 */

exports.hasToken = (req, res, next) => {
   // console.log("kkkkkkkkkkkkkkkkkkkkk")

    
    if(appSettings.app.environment=='testing'){
        req.user=appSettings.app.testing.user;
        next();
    } else{

    let token = req.headers['x-access-token'];

    if (!token) {
       // console.log('No token', req.url)
        return res.status(std.message.UN_AUTH_ACCESS.code).send({ auth: false, message: std.message.UN_AUTH_ACCESS.message, data: [] });
    }

    let parts = token.split('.');

    if (parts.length !== 3) {
        console.log('No token', req.url)
        return res.status(std.message.UN_AUTH_ACCESS.code).send({ auth: false, message: std.message.UN_AUTH_ACCESS.message, data: [] });
    }

   //console.log('dif api - sessionID', req.sessionID);
    sessionStore.get(req.sessionID, (err, val) => {

        if (err) {
            console.log('Error in session', err);
            return res.status(std.message.UN_AUTH_ACCESS.code).send({ auth: false, message: std.message.UN_AUTH_ACCESS.message, data: [] });
        } else {
            console.log(val)
            if (val && (val.jwtToken == token)) {

                let user = jwt.decode(token);
                let ignoreExp = true;
                if (req.isMobile) ignoreExp = false;
                if (!req.isMobile && (appSettings.app.environment=='prod' ? true: false) && (req.headers['origin'] && req.headers['origin'].indexOf('localhost') > -1)) {
                    console.log('Origin/Host Mismatch', req.url);
                    return res.status(std.message.UN_AUTH_ACCESS.code).send({ auth: false, message: std.message.UN_AUTH_ACCESS.message, data: [] });
                }
                if (!req.isMobile && req.headers['origin'] && user.origin && req.headers['origin'] != user.origin) {
                    console.log('Origin/Host Mismatch', req.url);
                    return res.status(std.message.UN_AUTH_ACCESS.code).send({ auth: false, message: std.message.UN_AUTH_ACCESS.message, data: [] });
                }

                if (validateToken.isExpired(token)) {
                    const accessToken = validateToken.generateNewToken(token, ignoreExp);

                    if (!accessToken)
                        return res.status(std.message.UN_AUTH_ACCESS.code).send({ auth: false, message: std.message.UN_AUTH_ACCESS.message, data: [] });
                    
                    let user = jwt.decode(accessToken);
                    req.user = user;

                    req.session.usr_id = user.usr_id;
                    req.session.jwtToken = accessToken;
                    sessionStore.set(req.sessionID, req.session, (err, val) => {
                        if (err)
                            return df.formatErrorRes(res, err, cntxtDtls, 'Error while setting session in sessionStore', {});
                        res.setHeader('x-access-token', accessToken);
                        next();
                    });
                } else {
                    const publicKey = fs.readFileSync('public_key.pem', 'utf8');
                    jwt.verify(token, publicKey,{ algorithms: ['RS256'] }, function (err, decoded) {
                   
                        if (err) {
                            console.log('failed token', req.url)
                            return res.status(std.message.UN_AUTH_ACCESS.code).send({ auth: false, message: std.message.UN_AUTH_ACCESS.message, data: [] });
                        }
                        // if everything good, save to request for use in other controllers
                        req.user = decoded;
                        next();
                    });
                }
            } else {
                console.log('No session token :: ' + req.url)
                return res.status(std.message.SESSION_EXPIRED.code).send({ auth: false, message: std.message.SESSION_EXPIRED.message, data: [] });
            }
        }
    });
    }
}

exports.getRefreshToken = (req, res) => {
    let token = req.body.data;
    let ignoreExp = true;
    sessionStore.get(req.sessionID, (err, val) => {
        if (err) {
            console.log('Error in session', err);
            return res.status(std.message.SESSION_ERR.code).send({ message: std.message.SESSION_ERR.message, data: [] });
        } else {
            if (val && val.jwtToken == token) {
                const accessToken = validateToken.generateNewToken(token, ignoreExp);

                if (!accessToken)
                    return res.status(std.message.UN_AUTH_ACCESS.code).send({ message: std.message.UN_AUTH_ACCESS.message, data: [] });

                req.session.jwtToken = accessToken;
                sessionStore.set(req.sessionID, req.session, (err, val1) => {
                    if (err) {
                        console.log('Error in session', err);
                        return res.status(std.message.SESSION_ERR.code).send({ message: std.message.SESSION_ERR.message, data: [] });
                    }
                    // if everything good, save to request for use in other controllers
                    req.user = val.user;
                    return res.status(std.message.SUCCESS.code).send({ message: std.message.SUCCESS.message, data: accessToken });
                });
            } else {
                return res.status(std.message.SESSION_EXPIRED.code).send({ message: std.message.SESSION_EXPIRED.message, data: [] });
            }
        }
    })
}
exports.plantationApphasToken = (req,res, next) => {
    let token = req.headers['x-access-token'];

    if (!token) {
        console.log('No token', req.url)
        return res.status(std.message.UN_AUTH_ACCESS.code).send({ auth: false, message: std.message.UN_AUTH_ACCESS.message, data: [] });
    }

    let parts = token.split('.');

    if (parts.length !== 3) {
        console.log('No token', req.url)
        return res.status(std.message.UN_AUTH_ACCESS.code).send({ auth: false, message: std.message.UN_AUTH_ACCESS.message, data: [] });
    }
    // appSettings.app.jwt_options.expiresIn = '365d';

    if (validateToken.isExpired(token)) {
        const accessToken = validateToken.generateNewToken(token, ignoreExp);

        if (!accessToken)
            return res.status(std.message.UN_AUTH_ACCESS.code).send({ auth: false, message: std.message.UN_AUTH_ACCESS.message, data: [] });

        let user = jwt.decode(accessToken);
        req.user = user;

         res.setHeader('x-access-token', accessToken);
            next();
    } else {
        jwt.verify(token, appSettings.app.session_sec_key, function (err, decoded) {
            if (err) {
                console.log('failed token', req.url)
                return res.status(std.message.UN_AUTH_ACCESS.code).send({ auth: false, message: std.message.UN_AUTH_ACCESS.message, data: [] });
            }
            // if everything good, save to request for use in other controllers
            req.user = decoded;

            next();
        });
    }
}

function checkPermission(req, res, next, keyword, perm_in) {
    // //console.log(req.user.mrcht_usr_id);
    var id = req.headers['access_id'];
    if (!id) {
        return next();
    }
    if (req.user) {
        return a(req, res, next, keyword, perm_in, id);
    } else {
        sessionStore.get(req.user.mrcht_usr_id + '_' + req.user.app, function (err, data) {
            req.user = data;
            return a(req, res, next, keyword, perm_in, id);
        });
    }
}

function a(req, res, next, keyword, perm_in, id) {
    var data = jsonUtils.concateArr(req.user.appprfls || [], req.user.mnuprfls || []);
    var perm = false;
    // //console.log(data);
    for (var i = 0; i < data.length; i++) {
        // //console.log(data[i]);
        data[i].id = data[i].mnu_itm_id || data[i].app_id;
        if (data[i].id == id) {
            if (data[i].kywrd_tx && keyword) {
                if (data[i].kywrd_tx == keyword) {
                    if (perm_in == 'r_in') perm_in = data[i].r_in;
                    else if (perm_in == 'c_in') perm_in = data[i].c_in;
                    else if (perm_in == 'u_in') perm_in = data[i].u_in;
                    else if (perm_in == 'd_in') perm_in = data[i].d_in;
                }
            } else {
                if (perm_in == 'r_in') perm_in = data[i].r_in;
                else if (perm_in == 'c_in') perm_in = data[i].c_in;
                else if (perm_in == 'u_in') perm_in = data[i].u_in;
                else if (perm_in == 'd_in') perm_in = data[i].d_in;
            }
        }
        perm = perm_in == 1 ? true : false;
    }
    if (perm) {
        return next();
    }
    else {
        return res.status(666).send({ access: false, message: 'Permission Denied.', data: [] });
    }
}

function canRead(keyword) {
    return canRead[keyword] || (canRead[keyword] = function (req, res, next) {
        checkPermission(req, res, next, keyword, 'r_in');
    })
}
function canCreate(keyword) {
    return canCreate[keyword] || (canCreate[keyword] = function (req, res, next) {
        checkPermission(req, res, next, keyword, 'c_in');
    })
}
function canUpdate(keyword) {
    return canUpdate[keyword] || (canUpdate[keyword] = function (req, res, next) {
        checkPermission(req, res, next, keyword, 'u_in');
    })
}
function canDelete(keyword) {
    return canDelete[keyword] || (canDelete[keyword] = function (req, res, next) {
        checkPermission(req, res, next, keyword, 'd_in');
    })
}


var prepare_array_valdtn = (req_body, validate_string, calbk) => {
    let schema_rqured_mtchd_keys = [];
    let err_msg = ' ';
    calbk(false, {
        schema_rqured_mtchd_keys: [],
        err_msg: err_msg
    })
}

var prepare_object_valdtn = (req_body, validate_string, calbk) => {
    let schema_rqured_mtchd_keys = [];
    let err_msg = ' ';
    //console.log(validate_string)
    validate_string.fields.filter((f) => {
        if (f.required == 'true') {
            let mtchd_key = false
            let mtchd_val = false
            let counter = 0;
            let no_of_obj = Object.keys(req_body)
            for (key in req_body) {
                counter++;
                if (f.nm == key) {
                    mtchd_key = true;
                    if (req_body[key] != null && req_body[key] != undefined && req_body[key] != '') {
                        mtchd_val = true;
                    }
                }
                if (counter == no_of_obj.length) {

                    if (mtchd_key == false) {
                        schema_rqured_mtchd_keys.push({
                            rqrd_fld_nm: f.nm,
                            recieve_fld_val: req_body[f.nm],
                            err_msg: 'field should be required'
                        })
                    }

                    if (mtchd_val == false) {
                        schema_rqured_mtchd_keys.push({
                            rqrd_fld_nm: f.nm,
                            recieve_fld_val: req_body[f.nm],
                            err_msg: 'value must not be empty'
                        })
                    }

                }
            }
        }
        else if (f.required == 'false') {
        }
    })

    let fld_rqrd_mtchd = false;
    if (schema_rqured_mtchd_keys.length > 0) {
        err_msg = 'Required Fields not matched';
        fld_rqrd_mtchd = true;
    }
    else {
        err_msg = 'correct format';
        fld_rqrd_mtchd = false;
    }
    calbk(fld_rqrd_mtchd, {
        schema_rqured_mtchd_keys: _.orderBy(schema_rqured_mtchd_keys, 'req_body_indx_val'),
        err_msg: err_msg
    })
}

var usr_valdtion = (tbl_obj, req, fnm, calbk) => {
    //console.log(fnm);
    let obj = tbl_obj;
    // var user = "114841790497948546";
    
    if (obj && req.user) {
        accessMdl.checkPermissionMdl(obj, req.user)
            .then(function (results) {
                if (results.length < 1) {
                    // req.perm = { "slct_in": 0, "insrt_in": 0, "updt_in": 0, "dlte_in": 0, "exprt_in": 0 };
                    req.perm = undefined;
                    calbk(true, 'No Access');
                } else {
                    req.perm = results;
                    if (fnm == 'vldSelect') {
                        // //console.log('results.length', results.length, 'results[0].slct_in', results[0].slct_in)
                        var fnVal = results.length && results[0].slct_in == 1;
                    }
                    else if (fnm == 'vldInsert') {
                        var fnVal = results.length && results[0].insrt_in == 1;
                    } else if (fnm == 'vldUpdate') {
                        var fnVal = results.length && results[0].updt_in == 1;
                    }
                    else if (fnm == 'vldDelete') {
                        var fnVal = results.length && results[0].dlte_in == 1;
                    }
                    //console.log('fnVal', fnVal)
                    if (fnVal) {
                        //console.log(results)
                        req.perm = results;
                        calbk(false, 'success');
                    } else {
                        req.perm = undefined;
                        calbk(true, 'No Access');
                    }
                }

            }, function (error) {
                calbk(true, error);
            });
    } else {
        calbk(true, 'User ID Required');
    }
}




/**************************************************************************************
* Controller     : vldSelect
* Parameters     : req,res,obj,validate_string
* Description    : validate the user got permissions on the object and if the passed fields are correct
* Change History :
* 08/01/2020    -  Sunil Mulagada  - Initial Function
*
***************************************************************************************/
function vldSelect(obj, validate_string) {
    return (req, res, next) => {
        if(appSettings.app.environment=='testing' && !(appSettings.app.testing.permission_validation===undefined) && appSettings.app.testing.permission_validation==false){
            req.perm = appSettings.app.testing.default_perm;
            return next();
        } else {
            var fnm = 'vldSelect';
            if (req.user) {
                usr_valdtion(obj, req, fnm, (usr_vald_err, usr_vald_res) => {
                    console.log(usr_vald_err, usr_vald_res);
                    if (usr_vald_err) {
                        return df.formatErrorRes(res, null, cntxtDtls, null, { "error_status": std.message.ACCESS_DENIED.code, "err_message": std.message.ACCESS_DENIED.message });
                    }
                    else {
                        return next();
                    }
                })
            }
        }

    }
}
/**************************************************************************************
* Controller     : vldSearch
* Parameters     : req,res,obj,validate_string
* Description    : validate the user got permissions on the object and if the passed fields are correct
* Change History :
* 08/01/2020    -  Sunil Mulagada  - Initial Function
*
***************************************************************************************/
function vldSearch(obj, validate_string) {
    return vldSearch[validate_string] || (vldSearch[validate_string] = function (req, res, next) {
        return next();
    })
}
/**************************************************************************************
* Controller     : vldInsert
* Parameters     : req,res,obj,validate_string
* Description    : validate the user got permissions on the object and if the passed fields are correct
* Change History :
* 08/01/2020    -  Sunil Mulagada  - Initial Function
*
***************************************************************************************/
function vldInsert(obj, validate_string) {
    return (req, res, next) => {

        if(appSettings.app.environment=='testing' && !(appSettings.app.testing.permission_validation===undefined) && appSettings.app.testing.permission_validation==false){
            req.perm = appSettings.app.testing.default_perm;
            return next();
        } else { // -- Non testing Mode

        let err_msg = ' ';
        let valdtn_res = [];
        let reqBody = req.body;
        if (req.body['data']) reqBody = req.body.data;
        if (!validate_string) validate_string = { fields: [] }
        //console.log(req.body.data)
        if (validate_string.fields.length == 0) {
            next()
        } else if (Array.isArray(reqBody)) {
            prepare_array_valdtn(reqBody, validate_string, (fld_rqrd_mtchd, results) => {
                valdtn_res = results

                if (fld_rqrd_mtchd == false) {
                    var fnm = 'vldInsert';

                    if (req.user) {
                        usr_valdtion(obj, req, fnm, (usr_vald_err, usr_vald_res) => {
                            console.log(usr_vald_err, usr_vald_res);
                            if (usr_vald_err) {
                                return df.formatErrorRes(res, null, cntxtDtls, null, { "error_status": std.message.ACCESS_DENIED.code, "err_message": std.message.ACCESS_DENIED.message });
                            }
                            else {
                                return next();
                            }
                        })
                    }
                    else {
                        return next();
                    }


                }
                else {
                    return res.status(555).send({ auth: false, message: 'Fields not Matched', data: [] });
                }
            })
            
        }
        else if (typeof reqBody == 'object') {
            prepare_object_valdtn(reqBody, validate_string, (fld_rqrd_mtchd, results) => {
                valdtn_res = results;
                //console.log("------------------------------------------------------------------------------------------- -")
                //console.log(fld_rqrd_mtchd)
                if (fld_rqrd_mtchd == true) {
                    var fnm = 'vldInsert';
                    if (req.user) {
                        usr_valdtion(obj, req, fnm, (usr_vald_err, usr_vald_res) => {
                            console.log(usr_vald_err, usr_vald_res);
                            if (usr_vald_err) {
                                return df.formatErrorRes(res, null, cntxtDtls, null, { "error_status": std.message.ACCESS_DENIED.code, "err_message": std.message.ACCESS_DENIED.message });
                            }
                            else {
                                return next();
                            }
                        })
                    }
                    else {
                        return next();
                    }


                }
                else {
                    return res.status(555).send({ auth: false, message: 'Fields not Matched', data: [] });
                }
            })
        }
        else {
            return res.status(666).send({ access: false, message: 'Bad format.', data: [] });
        }

    }
    } // -- Non testing mode end
}
/**************************************************************************************
* Controller     : vldUpdate
* Parameters     : req,res,obj,validate_string
* Description    : validate the user got permissions on the object and if the passed fields are correct
* Change History :
* 08/01/2020    -  Sunil Mulagada  - Initial Function
*
***************************************************************************************/
function vldUpdate(obj, validate_string) {
    return (req, res, next) => {
        if(appSettings.app.environment=='testing' && !(appSettings.app.testing.permission_validation===undefined) && appSettings.app.testing.permission_validation==false){
            req.perm = appSettings.app.testing.default_perm;
            return next();
        } else { // -- Non testing Mode
        let err_msg = ' ';
        let valdtn_res = [];
        if (!validate_string) validate_string = { fields: [] };
        let reqBody = req.body;
        if (req.body['data']) reqBody = req.body.data;
        if (validate_string.fields.length == 0) {
            next()
        } else if (Array.isArray(reqBody)) {
            prepare_array_valdtn(reqBody, validate_string, (fld_rqrd_mtchd, results) => {
                valdtn_res = results
                if (fld_rqrd_mtchd == false) {
                    var fnm = 'vldUpdate';
                    if (req.user) {
                        usr_valdtion(obj, req, fnm, (usr_vald_err, usr_vald_res) => {
                            console.log(usr_vald_err, usr_vald_res);
                            if (usr_vald_err) {
                                return df.formatErrorRes(res, null, cntxtDtls, null, { "error_status": std.message.ACCESS_DENIED.code, "err_message": std.message.ACCESS_DENIED.message });
                            }
                            else {
                                return next();
                            }
                        })
                    }
                }
                else {
                    return res.status(555).send({ auth: false, message: 'Fields not Matched', data: [] });
                }
            })
        }
        else if (typeof reqBody == 'object') {
            prepare_object_valdtn(reqBody, validate_string, (fld_rqrd_mtchd, results) => {
                valdtn_res = results;
                if (fld_rqrd_mtchd == true) {
                    var fnm = 'vldUpdate';
                    if (req.user) {
                        usr_valdtion(obj, req, fnm, (usr_vald_err, usr_vald_res) => {
                            console.log(usr_vald_err, usr_vald_res);
                            if (usr_vald_err) {
                                return df.formatErrorRes(res, null, cntxtDtls, null, { "error_status": std.message.ACCESS_DENIED.code, "err_message": std.message.ACCESS_DENIED.message });
                            }
                            else {
                                return next();
                            }
                        })
                    }
                }
                else {
                    return res.status(555).send({ auth: false, message: 'Fields not Matched', data: [] });
                }
            })
        }
        else {
            return res.status(666).send({ access: false, message: 'Bad format.', data: [] });
        }

    }
    } // --Non testing Mode end
}
/**************************************************************************************
* Controller     : vldDelete
* Parameters     : req,res,obj,validate_string
* Description    : validate the user got permissions on the object and if the passed fields are correct
* Change History :
* 08/01/2020    -  Sunil Mulagada  - Initial Function
*
***************************************************************************************/
function vldDelete(obj, validate_string) {
    return (req, res, next) => {
        if(appSettings.app.environment=='testing' && !(appSettings.app.testing.permission_validation===undefined) && appSettings.app.testing.permission_validation==false){
            req.perm = appSettings.app.testing.default_perm;
            return next();
        } else { // -- Non testing Mode
        let err_msg = ' ';
        let valdtn_res = [];
        let reqBody = req.body;
        if (req.body['data']) reqBody = req.body.data;
        if (!validate_string) validate_string = { fields: [] }
        if (validate_string.fields.length == 0) {
            next()
        } else if (Array.isArray(reqBody)) {
            prepare_array_valdtn(reqBody, validate_string, (fld_rqrd_mtchd, results) => {
                valdtn_res = results
                if (fld_rqrd_mtchd == false) {
                    var fnm = 'vldDelete';
                    if (req.user) {
                        usr_valdtion(obj, req, fnm, (usr_vald_err, usr_vald_res) => {
                            console.log(usr_vald_err, usr_vald_res);
                            if (usr_vald_err) {
                                return df.formatErrorRes(res, null, cntxtDtls, null, { "error_status": std.message.ACCESS_DENIED.code, "err_message": std.message.ACCESS_DENIED.message });
                            }
                            else {
                                return next();
                            }
                        })
                    }
                }
                else {
                    return res.status(555).send({ auth: false, message: 'Fields not Matched', data: [] });
                }
            })
        }
        else if (typeof reqBody == 'object') {
            prepare_object_valdtn(reqBody, validate_string, (fld_rqrd_mtchd, results) => {
                valdtn_res = results;
                if (fld_rqrd_mtchd == false) {
                    var fnm = 'vldDelete';
                    if (req.user) {
                        usr_valdtion(obj, req, fnm, (usr_vald_err, usr_vald_res) => {
                            console.log(usr_vald_err, usr_vald_res);
                            if (usr_vald_err) {
                                return df.formatErrorRes(res, null, cntxtDtls, null, { "error_status": std.message.ACCESS_DENIED.code, "err_message": std.message.ACCESS_DENIED.message });
                            }
                            else {
                                return next();
                            }
                        })
                    }
                }
                else {
                    return res.status(555).send({ auth: false, message: 'Fields not Matched', data: [] });
                }
            })
        }
        else {
            return res.status(666).send({ access: false, message: 'Bad format.', data: [] });
        }

    }
    } // -- Non testing Mode end 
}

exports.canRead = canRead;
exports.canCreate = canCreate;
exports.canDelete = canDelete;
exports.canUpdate = canUpdate;
exports.vldSelect = vldSelect;
exports.vldSearch = vldSearch;
exports.vldInsert = vldInsert;
exports.vldUpdate = vldUpdate;
exports.vldDelete = vldDelete;