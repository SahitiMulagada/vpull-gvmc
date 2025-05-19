// Standard Inclusions
var log = require(appRoot + '/utils/logmessages');
var std = require(appRoot + '/utils/standardMessages');
var df = require(appRoot + '/utils/dflower.utils'); var jsonUtils = require(appRoot + '/utils/json.utils');
var sqldb = require(appRoot + '/config/db.config');
var cntxtDtls = df.getModuleMetaData(__dirname, __filename);
var jsSHA = require('jssha');

var request = require('request');

var dbutil = require(appRoot + '/utils/db.utils');
var smsutil = require(appRoot + '/utils/sms.utils');


/*****************************************************************************
 * Function      : loginMdl
 * Description   : login
 * Arguments     : callback function
 ******************************************************************************/
exports.loginMdl = function (data, sltKey) {

    // select u.usr_id, u.dsgns_id, mrcht_usr_nm, mrcht_pswrd, mrcht_acnt_no, prdctn_mde from usr_lst_t u
    // LEFT JOIN usr_mswipe_acnt_rel m on m.usr_id = u.usr_id and m.a_in = 1
    // where u.usr_nm = ${data.username} and u.pwd_tx = SHA1(${data.password}) and (u.d_in is null or u.d_in = 0)

    // var QRY_TO_EXEC = `
    // select u.usr_id, u.dsgns_id, u.mswpe_dvc_mode_in, CONCAT(u.fst_nm, ' ', u.lst_nm) as name from usr_lst_t u
    // where u.usr_nm = ${data.username} and u.pwd_tx = SHA1(${data.password}) and (u.d_in is null or u.d_in = 0)`;

    var QRY_TO_EXEC = `SELECT u.usr_id, u.fst_nm, u.lst_nm,3 as tm_id, DATE_FORMAT(h.i_ts,'%d-%m-%Y %H:%i:%s') as lst_lgn_ts  
                        from usr_lst_t u
                            left join usr_lgn_hstry_dtl_t h on h.usr_id = u.usr_id and ctzn_in = 0
                        where u.usr_nm = ${data.username} and 
                                 MD5(CONCAT(MD5(pln_pwd_tx), '${sltKey}')) = ${data.password} and
                            u.a_in=1 order by h.i_ts desc limit 0,1;`
    console.log(QRY_TO_EXEC)
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};

/*****************************************************************************
 * Function      : recordLoginHistoryMdl
 * Description   : login
 * Arguments     : callback function
 ******************************************************************************/
exports.recordLoginHistoryMdl = function (data) {
    var QRY_TO_EXEC = `INSERT INTO usr_lgn_hstry_dtl_t (usr_id, cmpnt_ctgry_id,ctzn_in,clnt_id, i_ts) 
                       VALUES (${data.usr_id},${data.cmpnt_ctgry_id},${data.ctzn_in},${data.clnt_id || null}, current_timestamp());`;
    // console.log(QRY_TO_EXEC)
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};

/*****************************************************************************
 * Function      : getClntUsrMdl
 * Description   : check user exit or not
 * Arguments     : callback function
 ******************************************************************************/
exports.getClntUsrMdl = function (usrId, callback) {

    var QRY_TO_EXEC = "select usr_id, dsgns_id FROM usr_lst_t where usr_id = " + usrId;

    if (callback && typeof callback == "function")
        dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls, function (err, results) {
            callback(err, results);
            return;
        });
    else
        return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};

/*****************************************************************************
 * Function      : getUsrClntsMdl
 * Description   : check user exit or not
 * Arguments     : callback function
 ******************************************************************************/
exports.getUsrClntsMdl = function (usrId, callback) {

    var QRY_TO_EXEC = `SELECT au.ulb_id,c.lat as clat,c.clnt_loc,c.lng as clng,ua.usr_id, 
                                c.clnt_ftr_nm,
                                ua.clnt_id,ua.app_prfle_id,ua.clnt_admn_in,
                                ua.tnt_admn_in, c.clnt_dsply_nm, tnt_nm, tnt_dsply_nm,tnt_lgo_url_tx,
                                c.clnt_lgo_url_tx,
                                CASE WHEN tnt_dsply_nm IS NULL THEN c.clnt_dsply_nm ELSE tnt_dsply_nm END AS dsply_nm,
                                CASE WHEN tnt_scndy_dsply_nm IS NULL THEN c.clnt_scndy_dsply_nm ELSE tnt_scndy_dsply_nm END AS scndy_dsply_nm,
                                CASE WHEN tnt_lgo_url_tx IS NULL THEN c.clnt_lgo_url_tx ELSE tnt_lgo_url_tx END AS dsply_lgo_url_tx,
                               null AS lat, null AS lng,
                                ua.dsgns_id,dsgns_nm,ua.rle_id,rle_nm,admn_rle_in
                        FROM usr_clnt_tnt_rel_t as ua 
                            JOIN usr_lst_t as u ON u.usr_id = ua.usr_id and u.a_in = 1
                            JOIN clnt_dtl_t as c ON ua.clnt_id = c.clnt_id
                            JOIN usr_rle_lst_t rl ON ua.rle_id = rl.rle_id
                            LEFT JOIN adm_ulb_lst_t au ON au.clnt_id = c.clnt_id 
                            LEFT JOIN usr_dsgns_lst_t ud ON ua.dsgns_id=ud.dsgns_id
                        WHERE u.usr_id = ${usrId} and ua.a_in <> 0;`
    // console.log(QRY_TO_EXEC)
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};

/*****************************************************************************
 * Function      : getUsrsAdtMdl
 * Description   : check user exit or not
 * Arguments     : callback function
 ******************************************************************************/
exports.getUsrsAdtMdl = function (data, callback) {

    var QRY_TO_EXEC = `SELECT ua.usr_adt_id, ua.usr_id, u.usr_nm, ua.app_typ, DATE_FORMAT(ua.i_ts,'%d-%m-%Y %h:%m:%s') as loggedinAt  
                        FROM usr_adt_t as ua 
                            JOIN usr_lst_t as u on ua.usr_id = u.usr_id
                        WHERE ua.d_in = 0;`;

    if (callback && typeof callback == "function")
        dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls, function (err, results) {
            callback(err, results);
            return;
        });
    else
        return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};

/*****************************************************************************
 * Function      : getUsrAdtMdl
 * Description   : check user exit or not
 * Arguments     : callback function
 ******************************************************************************/
exports.getUsrAdtMdl = function (data, dt) {

    var QRY_TO_EXEC = `SELECT ua.usr_adt_id, ua.usr_id, u.usr_nm, ua.app_typ, DATE_FORMAT(ua.i_ts,'%b %D %y') as date
                            , DATE_FORMAT(ua.i_ts,'%H:%i') as time  
                        FROM usr_adt_t as ua 
                            JOIN usr_lst_t as u on ua.usr_id = u.usr_id
                        WHERE ua.usr_id=${data.usr_id} and ua.d_in = 0 and date(ua.i_ts) between CURDATE()-interval ${dt} day and CURDATE() order by ua.i_ts desc;`;

    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};

/*****************************************************************************
 * Function      : forget_pwdMdl
 * Description   : check user exit or not
 * Arguments     : callback function
 ******************************************************************************/
exports.forget_pwdMdl = function (data, callback) {
    var QRY_TO_EXEC = `SELECT usr_nm,eml_tx 
                       FROM usr_lst_t 
                       WHERE usr_nm = ${data.username} 
                            AND eml_tx = ${data.email} 
                            AND d_in is null;`;

    if (callback && typeof callback == "function")
        dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls, function (err, results) {
            callback(err, results);
            return;
        });
    else
        return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};

/*****************************************************************************
 * Function      : change_pwdMdl
 * Description   : confirm password
 * Arguments     : callback function
 ******************************************************************************/
exports.change_pwdMdl = function (data) {
    var QRY_TO_EXEC = `update usr_lst_t set pwd=${data.password} , pwd_tx = SHA1(${data.password}) where usr_nm = ${data.username} and d_in is null`;

    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};

/*****************************************************************************
 * Function      : reset_pwdMdl
 * Description   : confirm password
 * Arguments     : callback function
 ******************************************************************************/
exports.reset_pwdMdl = function (data, usrId) {
    var QRY_TO_EXEC = `update usr_lst_t set pwd=${data.password} , pwd_tx = SHA1(${data.newPassword}) where usr_id = ${usrId} and d_in is null`;

    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};

/*****************************************************************************
 * Function      : get_allOrgnsLstMdl
 * Description   : To get all tenants list
 * Arguments     : callback function
 ******************************************************************************/
exports.get_allOrgnsLstMdl = function (callback) {
    var QRY_TO_EXEC = `SELECT tnt_nm,tnt_dsply_nm FROM tnt_lst_t WHERE clnt_id=201 `;
    if (callback && typeof callback == "function")
        dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls, function (err, results) {
            callback(err, results);
            return;
        });
    else
        return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};

/*****************************************************************************
 * Function      : get_goToLgnMdl
 * Description   : To get all tenants list
 * Arguments     : callback function
 ******************************************************************************/
exports.get_goToLgnMdl = function (tnt_id, callback) {
    var QRY_TO_EXEC = `SELECT * FROM tnt_lst_t WHERE clnt_id=201 AND tnt_id=${tnt_id} ORDER BY tnt_id`;

    if (callback && typeof callback == "function")
        dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls, function (err, results) {
            callback(err, results);
            return;
        });
    else
        return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};

/*****************************************************************************
 * Function      : getUsrAsgndPrflesMdl
 * Description   : get login user assigned profiles
 * Arguments     : callback function
 ******************************************************************************/
exports.getUsrAsgndPrflesMdl = function (clnt_id, tnt_id, usr_rle_id) {

    var QRY_TO_EXEC = `SELECT apr.rle_id,apr.prfle_id,prfle_nm,prfle_ctgry_cd,CONCAT('internal',prfle_dshbd_url_tx) as prfle_dshbd_url_tx,apl.prfle_ctgry_id,prfle_ctgry_nm 
                        FROM app_prfle_rle_rel_t apr
                            LEFT JOIN app_prfle_lst_t apl ON apr.prfle_id = apl.prfle_id
                            JOIN app_prfle_ctgry_lst_t apc ON apl.prfle_ctgry_id = apc.prfle_ctgry_id
                        WHERE rle_id=${usr_rle_id} AND apr.a_in=1 AND apr.clnt_id=${clnt_id} 
                        ORDER BY apl.prfle_id;`;

    // console.log(QRY_TO_EXEC);
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};

/*****************************************************************************
 * Function      : getUsrPrmsDataMdl
 * Description   : Get permissions according to login
 * Arguments     : callback function
 ******************************************************************************/
exports.getUsrPrmsDataMdl = function (user, prm_txt) {
    console.log('QRY_TO_EXEC');
    var QRY_TO_EXEC = ` SELECT ro.slct_in,ro.insrt_in,ro.updt_in,ro.dlte_in,ro.exprt_in ,o.spcl_prmsns_in,o.adt_in 
                        FROM usr_rle_objct_lst_t o
                            JOIN usr_rle_objct_rel_t ro on o.objct_id=ro.objct_id
                            JOIN usr_rle_lst_t r on r.rle_id=ro.rle_id
                            JOIN usr_clnt_tnt_rel_t ru on r.rle_id=ru.rle_id
                        WHERE o.objct_nm=${prm_txt}
                            AND ru.usr_id=${user.usr_id} AND ru.a_in=1 and ro.a_in=1;`;
    // console.log(QRY_TO_EXEC);
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};

/*****************************************************************************
 * Function      : getDshbrdPrmsDtMdl
 * Description   : Get permissions according to login
 * Arguments     : callback function
 ******************************************************************************/
exports.getDshbrdPrmsDtMdl = function (user, prm_txt) {
    // console.log('QRY_TO_EXEC');
    var QRY_TO_EXEC = ` SELECT objct_nm as obj,ro.slct_in,ro.insrt_in,ro.updt_in,ro.dlte_in,ro.exprt_in ,o.spcl_prmsns_in,o.adt_in 
                        from usr_rle_objct_lst_t o
                            JOIN usr_rle_objct_rel_t ro on o.objct_id=ro.objct_id
                            JOIN usr_rle_lst_t r on r.rle_id=ro.rle_id
                            JOIN usr_clnt_tnt_rel_t ru on r.rle_id=ru.rle_id
                        WHERE o.objct_nm in (${prm_txt})
                            AND ru.usr_id=${user.usr_id} AND ru.a_in=1 and ro.a_in=1;`;
    // console.log(QRY_TO_EXEC);
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};
/*****************************************************************************
 * Function      : getUsrRolesLstMdl
 * Description   : Get user roles
 * Arguments     : callback function
 ******************************************************************************/
exports.getUsrRolesLstMdl = function (user) {
    var where = '';
    if (user.clnt_id) {
        where += ` and clnt_id = ${user.clnt_id}`;
    }

    var QRY_TO_EXEC = ` SELECT * FROM usr_rle_lst_t
                        WHERE a_in=1 ${where}
                        ORDER BY rle_id;`;
    // console.log(QRY_TO_EXEC);
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};

/*****************************************************************************
 * Function      : crteCtznWthPwdM
 * Description   : create user
 * Arguments     : callback function
 ******************************************************************************/
exports.crteCtznWthPwdM = function (data) {
    var ctznNm = `${data.firstname || ''} ${data.lastname || ''}`;
    var QRY_TO_EXEC = `INSERT INTO ctzn_lst_t (ctzn_id,ctzn_nm,ctzn_ph,eml_tx,addr_tx,clnt_id,a_in, i_ts, pwd_tx, pln_pwd_tx, cmpnt_id) VALUES 
    (${data.ctzn_id},${ctznNm},${data.phonenumber},${data.email || ''},${data.address || ''},1,1, current_timestamp(), sha1('${data.password}'), '${data.password}', ${data.cmpnt_id || null});`;
    // console.log(QRY_TO_EXEC);

    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};
/*****************************************************************************
* Function      : sesn_logoutM
* Description   : get roles premessions
* Arguments     : callback function
******************************************************************************/
exports.sesn_logoutM = function (user) {
    var exp = Math.round(new Date().getTime() - 3000);
    // console.log(exp);
    var QRY_TO_EXEC = `INSERT INTO user_session_hstry_t(session_id,expires, token, i_ts ) 
                        SELECT session_id, ${exp},token, current_timestamp() 
                            FROM user_session_dtl_t
                        WHERE JSON_EXTRACT(token, '$.usr_id')= ${user.usr_id} 
                                AND JSON_EXTRACT(token, '$.app') ='${user.app}';`;

    var QRY_TO_EXEC1 = `delete from user_session_dtl_t where JSON_EXTRACT(token, '$.usr_id')= ${user.usr_id} and JSON_EXTRACT(token, '$.app') ='${user.app}';`;
    // console.log(QRY_TO_EXEC);

    return new Promise((resolve, reject) => {
        dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls, user).then(result => {
            console.log(QRY_TO_EXEC1);

            dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC1, cntxtDtls, user).then(result => {
                resolve(result);
            }).catch(error => {
                reject(error);
            })
        }).catch(error => {
            reject(error);
        })

    })
};
/*****************************************************************************
* Function      : expr_prvs_sesnsM
* Description   : get roles premessions
* Arguments     : callback function
******************************************************************************/
exports.expr_prvs_sesnsM = function (user) {
    var exp = Math.round(new Date().getTime() / 1000);
    // console.log(exp);
    var QRY_TO_EXEC = `update user_session_dtl_t set expires = ${exp}
    where JSON_EXTRACT(token, '$.usr_id')= ${user.usr_id} and JSON_EXTRACT(token, '$.app') = '${user.app}';`;
    // console.log(QRY_TO_EXEC)
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls, user);
};
/*****************************************************************************
 * Function      : crteCtznMdl
 * Description   : create user
 * Arguments     : callback function
 ******************************************************************************/
exports.crteCtznMdl = function (data) {
    var ctznNm = `${data.fst_nm || ''} ${data.lst_nm || ''}`;
    var QRY_TO_EXEC = `INSERT INTO ctzn_lst_t (ctzn_id , ctzn_nm,ctzn_ph,eml_tx,addr_tx,clnt_id,a_in, i_ts, gle_id, fb_id, apple_id,cmpnt_id) 
                        VALUES (${data.ctzn_id},${ctznNm},${data.phonenumber || null},${data.eml_tx || ''},${data.addr_tx || ''},1,1, current_timestamp(), ${data.googleId || null}, ${data.fbId || null}, ${data.appleId}, ${data.cmpnt_id || null});`;
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};

/*****************************************************************************
 * Function      : validateOtpMdl
 * Description   : To check if session with user details created or not
 * Arguments     : callback function
 ******************************************************************************/
exports.validateOtpMdl = function (data, callback) {
    var where = ''
    if (data.usr_id) {
        where = ` and usr_id = ${data.usr_id}`;
    }
    var QRY_TO_EXEC = `SELECT * 
                        FROM usr_otp_lst_t 
                        WHERE usr_mbl_nu=${data.phonenumber} 
                            AND otp_id=${data.otpID} ${where}
                        ORDER BY i_ts desc LIMIT 1;`;
    // console.log(QRY_TO_EXEC)
    dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls, function (error, results) {
        callback(error, results);
        return;
    })
}
/*****************************************************************************
 * Function      : incOtpattemptCtMdl
 * Description   : To check if session with user details created or not
 * Arguments     : callback function
 ******************************************************************************/
exports.incOtpattemptCtMdl = function (opt_id) {
    var QRY_TO_EXEC = `UPDATE usr_otp_lst_t 
                        SET atmpt_ct=atmpt_ct+1
                        WHERE otp_id=${opt_id};`;
    // console.log(QRY_TO_EXEC)
    dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls, function (error, results) {
        //  callback(error, results);
        return;
    })
}
/*****************************************************************************
 * Function      : getCtznDtlsByPh
 * Description   : get Citizen details by Phone number
 * Arguments     : callback function
 ******************************************************************************/
exports.getCtznDtlsByPh = function (ctzn_ph, callback) {
    var QRY_TO_EXEC = `SELECT ctzn_id,ctzn_nm,ctzn_ph,clnt_id,(case when pwd_tx is null then 0 else 1 end) as pwd_in 
                            FROM ctzn_lst_t 
                            WHERE a_in=1 and ctzn_ph =${ctzn_ph} 
                            ORDER BY i_ts desc LIMIT 1;`;
    console.log(QRY_TO_EXEC)
    dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls, function (error, results) {
        callback(error, results);
        return;
    })
}
/*****************************************************************************
* Function : lgnCtznUsrMdl
* Description : login
* Arguments : callback function
******************************************************************************/
exports.lgnCtznUsrMdl = function (data, sltKey) {
    var QRY_TO_EXEC = `SELECT ctzn_id,ctzn_nm,ctzn_ph,clnt_id 
                        from ctzn_lst_t 
                        where ctzn_ph = ${data.username}
                        AND MD5(CONCAT(MD5(pln_pwd_tx), '${sltKey}')) = ${data.password} 
                        and a_in =1 ;`
    console.log(QRY_TO_EXEC)
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};

/*****************************************************************************
* Function : gleLgnUsrMdl
* Description : login
* Arguments : callback function
******************************************************************************/
exports.sclLgnUsrMdl = function (data) {
    var where = '';
    if (data.googleId) {
        where = ` and gle_id = ${data.googleId}`
    } else if (data.fbId) {
        where = ` and fb_id = ${data.fbId}`
    } else if (data.appleId) {
        where = ` and apple_id = ${data.appleId}`
    }
    var QRY_TO_EXEC = `SELECT ctzn_id,ctzn_nm,ctzn_ph,eml_tx,clnt_id from ctzn_lst_t where a_in =1 ${where};`
    console.log(QRY_TO_EXEC)
    console.log(QRY_TO_EXEC);
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};

/*****************************************************************************
* Function : ctzn_rst_pswrdM
* Description : login
* Arguments : callback function
******************************************************************************/
exports.ctzn_rst_pswrdM = function (data, user) {

    var QRY_TO_EXEC = `update ctzn_lst_t set pwd_tx = sha1(${data.password}) , pln_pwd_tx = ${data.password} , u_ts=current_timestamp(), updte_usr_id=${user.ctzn_id} where ctzn_id=${user.ctzn_id};`
    console.log(QRY_TO_EXEC)
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};
/*****************************************************************************
* Function : ctznChngePswrdMdl
* Description : login
* Arguments : callback function
******************************************************************************/
exports.ctznChngePswrdMdl = function (data, user) {

    var QRY_TO_EXEC = `update ctzn_lst_t set pwd_tx = sha1(${data.nw_pswrd}) , pln_pwd_tx = ${data.nw_pswrd} , u_ts=current_timestamp(), updte_usr_id=${user.usr_id} where ctzn_id=${user.usr_id};`
    console.log(QRY_TO_EXEC)
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};
/*****************************************************************************
 * Function      : check_usrMdl
 * Description   : check user exit or not
 * Arguments     : callback function
 ******************************************************************************/
exports.check_usrMdl = function (data) {
    var QRY_TO_EXEC = `SELECT u.usr_id,u.usr_nm,u.mble_ph
                        from usr_lst_t u 
                        where  u.a_in = 1 and u.mble_ph = ${data.mobile} and u.usr_nm = ${data.usr_nm} ;`;
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};

/*****************************************************************************
* Function : getOtpCntMdl
* Description : check count of otp s sent today
* Arguments : callback function
******************************************************************************/
exports.getOtpCntMdl = function (phonenumber, cmpnt_id) {

    var QRY_TO_EXEC = `SELECT otp_id,atmpt_ct from usr_otp_lst_t 
    where date(i_ts) = CURRENT_DATE() and usr_mbl_nu = ${phonenumber} and cmpnt_id = ${cmpnt_id};`
    console.log(QRY_TO_EXEC)
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};
/*****************************************************************************
 * Function      : updtSendOtpMdl
 * Description   : Send OTP
 * Arguments     : callback function
 ******************************************************************************/
exports.updtSendOtpMdl = function (data, callback) {
    console.log('otpmdllllllllllllllllllllllllllllllllllllllllll')
    var resUID;
    var totpObj = new TOTP();
    var otp = totpObj.getOTP('onetimepassword');
    //var msg_tx = `Your One Time Password is ${otp}. Please use this OTP to validate your login.`;
    var msg_tx = `Your one time password for WMS Application login is ${otp}.%0ATeam Dreamstep`;

    smsutil.sendNotifySMS2(data.phoneNo, msg_tx, 1, function (err, smsres) {
        if (err) {
            callback(err);
            return;
        } else {
            var results = { "usr_mbl": data.phoneNo, uuid: resUID ? resUID : 0, code: otp, i_ts: new Date() };
            var QRY_TO_EXEC = `UPDATE usr_otp_lst_t SET atmpt_ct=atmpt_ct+1, code=${results.code}, u_ts=current_timestamp(), jsn_tx = ` + JSON.stringify(data.json) + `,usr_id=${data.usr_id || null} where otp_id = ${data.otp_id} and usr_mbl_nu = ${data.phoneNo};`;
            dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls, function (error, ins_results) {
                if (error) {
                    callback(error);
                    return;
                } else {
                    ins_results['code'] = results.code;
                    callback(error, ins_results);
                    return;
                }
            })
        }
    }, '1207163351724004210');
}
/*****************************************************************************
 * Function      : sendOtpMdl
 * Description   : Send OTP
 * Arguments     : callback function
 ******************************************************************************/
exports.sendOtpMdl = function (data, callback) {
    var resUID;
    var totpObj = new TOTP();
    var otp = totpObj.getOTP('onetimepassword');
    //var msg_tx = `Your One Time Password is ${otp}. Please use this OTP to validate your login.`;
    var msg_tx = `Your one time password for WMS Application login is ${otp}.%0ATeam Dreamstep`;
    smsutil.sendNotifySMS2(data.phoneNo, msg_tx, 1, function (err, smsres) {
        if (err) {
            callback(err);
            return;
        } else {
            var results = { "usr_mbl": data.phoneNo, uuid: resUID ? resUID : 0, code: otp, i_ts: new Date() };

            var QRY_TO_EXEC = `INSERT INTO usr_otp_lst_t (usr_mbl_nu, code, uuid,atmpt_ct,cmpnt_id, jsn_tx,usr_id, i_ts) 
            VALUES (${results.usr_mbl},${results.code},${results.uuid},1,${data.cmpnt_id || null},` + JSON.stringify(data.json) + `,${data.usr_id || null},
             current_timestamp());`;
            console.log(QRY_TO_EXEC);
            dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls, function (error, ins_results) {
                if (error) {
                    callback(error);
                    return;
                } else {
                    ins_results['code'] = results.code;
                    callback(error, ins_results);
                    return;
                }
            })
        }
    }, '1207163351724004210');
}

function TOTP() {

    var dec2hex = function (s) {
        return (s < 15.5 ? "0" : "") + Math.round(s).toString(16);
    };

    var hex2dec = function (s) {
        return parseInt(s, 16);
    };

    var leftpad = function (s, l, p) {
        if (l + 1 >= s.length) {
            s = Array(l + 1 - s.length).join(p) + s;
        }
        return s;
    };

    var base32tohex = function (base32) {
        var base32chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
        var bits = "";
        var hex = "";
        for (var i = 0; i < base32.length; i++) {
            var val = base32chars.indexOf(base32.charAt(i).toUpperCase());
            bits += leftpad(val.toString(2), 5, '0');
        }
        for (var i = 0; i + 4 <= bits.length; i += 4) {
            var chunk = bits.substr(i, 4);
            hex = hex + parseInt(chunk, 2).toString(16);
        }
        return hex;
    };

    this.getOTP = function (secret) {
        try {
            var epoch = Math.round(new Date().getTime() / 1000.0);
            var time = leftpad(dec2hex(Math.floor(epoch / 30)), 16, "0");
            var hmacObj = new jsSHA("SHA-1", "HEX");
            hmacObj.setHMACKey(base32tohex(secret), "HEX");
            hmacObj.update(time);
            var hmac = hmacObj.getHMAC("HEX");
            // var hmac = hmacObj.getHMAC(base32tohex(secret), "HEX", "SHA-1", "HEX");
            var offset = hex2dec(hmac.substring(hmac.length - 1));
            var otp = (hex2dec(hmac.substr(offset * 2, 8)) & hex2dec("7fffffff")) + "";
            otp = (otp).substr(otp.length - 6, 4);
            // // // console.log(otp)
        } catch (error) {
            throw error;
        }
        return otp;
    };

}



/*****************************************************************************
 * Function      : verifyEmplyeeDetailsMdl
 * Description   : check user exit or not
 * Arguments     : callback function
 ******************************************************************************/
exports.verifyEmplyeeDetailsMdl = function (data) {
    var QRY_TO_EXEC = `SELECT emp.emple_id,emp.fst_nm,
                       emp.mble_ph, emp.eml_tx , emp.clnt_id
                       from emple_lst_t  emp 
                       WHERE emp.a_in=1 AND emp.mble_ph is not null 
                       and emp.mble_ph=${data.phonenumber};`;
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};




exports.postGoogleLoginMdl = function (data) {
    // First check if user exists with this Google ID or email
    return new Promise((resolve, reject) => {
        var checkQuery = `
            SELECT usr_id, ggl_usr_id, eml_tx 
            FROM usr_lst_t 
            WHERE (ggl_usr_id = ${data.ggl_usr_id} OR eml_tx = '${data.email}')
                AND a_in = 1
            LIMIT 1;
        `;
        
        dbutil.execQuery(sqldb.MySQLConPool, checkQuery, cntxtDtls)
            .then(result => {
                if (result && result.length > 0) {
                    // User exists, update the record
                    var updateQuery = `
                        UPDATE usr_lst_t SET 
                            usr_nm = '${data.user_name}', 
                            eml_tx = '${data.email}',
                            usr_imge_url_tx = '${data.picture || null}', 
                            ggl_lgn_in = 1,
                            ggl_usr_id = '${data.ggl_usr_id}', 
                            updte_usr_id = 1234,
                            u_ts = CURRENT_TIMESTAMP()
                        WHERE usr_id = ${result[0].usr_id}
                    `;
                    
                    return dbutil.execQuery(sqldb.MySQLConPool, updateQuery, cntxtDtls)
                        .then(() => {
                            // Return user ID and email address
                            return { 
                                usr_id: result[0].usr_id,
                                eml_tx: data.email,
                                // usr_nm: data.user_name,
                                // usr_imge_url_tx: data.picture,
                                status: 'success',
                                message: 'User updated successfully'
                            };
                        });
                } else {
                    // User doesn't exist, insert new record
                    var insertQuery = `
                        INSERT INTO usr_lst_t (
                            usr_nm, eml_tx, usr_imge_url_tx, ggl_lgn_in, 
                            ggl_usr_id, a_in, i_ts, updte_usr_id
                        ) VALUES (
                            '${data.user_name}', '${data.email}', '${data.picture || null}', 
                            1, '${data.ggl_usr_id}', 1, 
                            CURRENT_TIMESTAMP(), 1234
                        )
                    `;
                    
                    return dbutil.execQuery(sqldb.MySQLConPool, insertQuery, cntxtDtls)
                        .then((insertResult) => {
                            // Return new user ID and email address
                            return { 
                                usr_id: insertResult.insertId,
                                eml_tx: data.email,
                                // usr_nm: data.user_name,
                                // usr_imge_url_tx: data.picture,
                                status: 'success',
                                message: 'User created successfully'
                            };
                        });
                }
            })
            .then(finalResult => {
                console.log('finalResult', finalResult);
                resolve(finalResult);
            })
            .catch(error => {
                reject(error);
            });
    });
};
