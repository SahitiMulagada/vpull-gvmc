// Standard Inclusions
var log = require(appRoot + '/utils/logmessages');
var std = require(appRoot + '/utils/standardMessages');
var df = require(appRoot + '/utils/dflower.utils'); 
var jwt = require('jsonwebtoken'); // used to create, sign, and verify tokens
var cntxtDtls = df.getModuleMetaData(__dirname, __filename);
// Model Inclusions
var authMdl = require('../models/ssAuth2Mdl');

exports.postGoogleLoginCtrl = function (req, res) {
    var fnm = "postGoogleLoginCtrl";
    log.message("INFO", cntxtDtls, 100, `In ${fnm}`);

    let reqBody = req.body.data ? req.body.data : req.body;

    // Validate input
    authMdl.postGoogleLoginMdl(reqBody)
        .then((userResult) => {
            console.log('User login result:', userResult);

            if (!userResult || !userResult.usr_id) {
                return df.formatErrorRes(res, "Invalid user data returned", cntxtDtls, fnm, {});
            }
            let token = '';
            try {
                const privateKey = fs.readFileSync('private_key.pem', 'utf8');
                token = jwt.sign(userResult, { key: privateKey, passphrase: 'dreamstep@123' }, appSettings.app.jwt_options);
            }
            catch (e) {
                console.log('jwt error', e);
                return df.formatErrorRes(res, "Error in login", cntxtDtls, fnm, {});
            }

            req.session.usr_id = userResult.usr_id;
            req.session.jwtToken = token;
            req.session.app = 'app';
            authMdl.expr_prvs_sesnsM({ usr_id: req.session.usr_id, app: req.session.app }).then((results) => {
                console.log('login- sessionID', req.sessionID);
                sessionStore.set(req.sessionID, req.session, (err) => {
                    if (err) {
                        console.error('Session save error:', err);
                        return df.formatErrorRes(res, "Session storage error", cntxtDtls, fnm, {});
                    }

                    res.setHeader('x-access-token', token);
                    return df.formatSucessRes(req, res, {
                        usr_id: userResult.usr_id,
                        eml_tx: userResult.eml_tx,
                        token: token,
                        status: 'success'
                    }, cntxtDtls, fnm, {
                        "success_status": std.message.SUCCESS_LOGIN.code,
                        "success_msg": std.message.SUCCESS_LOGIN.message
                    });
                });
            }).catch(err => {
                console.error('Session save error:', err);
                return df.formatErrorRes(res, "Session storage error", cntxtDtls, fnm, {});
            });
        })
        .catch((error) => {
            console.error('LOGIN MODEL ERROR:', error);
            return df.formatErrorRes(res, error, cntxtDtls, fnm, {});
        });
};
