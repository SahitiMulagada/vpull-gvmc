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
exports.loginMdl = function (data) {
    var QRY_TO_EXEC = `select u.usr_id, u.fst_nm, u.lst_nm,3 as tm_id, DATE_FORMAT(h.i_ts,'%d-%m-%Y %H:%i:%s') as lst_lgn_ts  
                        from usr_lst_t u
                            left join usr_lgn_hstry_dtl_t h on h.usr_id = u.usr_id and ctzn_in = 0
                        where u.usr_nm = ${data.username} 
                            and u.pwd_tx = SHA1(${data.password}) 
                            AND u.a_in=1 
                        order by h.i_ts desc limit 0,1;`
    // console.log(QRY_TO_EXEC)
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};

/*****************************************************************************
 * Function      : recordLoginHistoryMdl
 * Description   : login
 * Arguments     : callback function
 ******************************************************************************/
exports.recordLoginHistoryMdl = function (data) {
    var QRY_TO_EXEC = `INSERT INTO usr_lgn_hstry_dtl_t (usr_id, cmpnt_ctgry_id,ctzn_in,clnt_id,tnt_id, i_ts) 
                       VALUES (${data.usr_id},${data.cmpnt_ctgry_id},${data.ctzn_in},${data.clnt_id || null},${data.tnt_id || null}, current_timestamp());`;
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

    // var QRY_TO_EXEC = `select c.lat as clat,c.clnt_loc,c.lng as clng,ua.usr_id, 
    // c.clnt_ftr_nm,
    // ua.clnt_id,ua.tnt_id,ua.app_prfle_id,ua.clnt_admn_in,
    // ua.tnt_admn_in, c.clnt_dsply_nm,
    // CASE WHEN c.clnt_dsply_nm IS NULL THEN tnt_dsply_nm ELSE c.clnt_dsply_nm END AS dsply_nm,
    // CASE WHEN c.clnt_scndy_dsply_nm IS NULL THEN tnt_scndy_dsply_nm ELSE c.clnt_dsply_nm END AS scndy_dsply_nm,
    // CASE WHEN c.clnt_lgo_url_tx IS NULL THEN tnt_lgo_url_tx ELSE c.clnt_lgo_url_tx END AS dsply_lgo_url_tx,
    // c.clnt_lgo_url_tx,ua.dsgns_id,dsgns_nm
    // from usr_clnt_tnt_rel_t as ua 
    // join usr_lst_t as u on u.usr_id = ua.usr_id
    // join clnt_dtl_t as c on ua.clnt_id = c.clnt_id
    // LEFT JOIN usr_dsgns_lst_t ud ON ua.dsgns_id=ud.dsgns_id
    // where u.usr_id = ${usrId} and ua.a_in <> 0`;

    var QRY_TO_EXEC = `select au.ulb_id,c.lat as clat,c.clnt_loc,c.lng as clng,ua.usr_id, 
                                c.clnt_ftr_nm,
                                ua.clnt_id,ua.tnt_id,ua.app_prfle_id,ua.clnt_admn_in,
                                ua.tnt_admn_in, c.clnt_dsply_nm, tnt_nm, tnt_dsply_nm,tnt_lgo_url_tx,
                                c.clnt_lgo_url_tx,
                                CASE WHEN tnt_dsply_nm IS NULL THEN c.clnt_dsply_nm ELSE tnt_dsply_nm END AS dsply_nm,
                                CASE WHEN tnt_scndy_dsply_nm IS NULL THEN c.clnt_scndy_dsply_nm ELSE tnt_scndy_dsply_nm END AS scndy_dsply_nm,
                                CASE WHEN tnt_lgo_url_tx IS NULL THEN c.clnt_lgo_url_tx ELSE tnt_lgo_url_tx END AS dsply_lgo_url_tx,
                                CASE WHEN ct.lat IS NULL THEN c.lat ELSE ct.lat END AS lat,
                                CASE WHEN ct.lng IS NULL THEN c.lng ELSE ct.lng END AS lng,
                                ua.dsgns_id,dsgns_nm,ua.rle_id,rle_nm,admn_rle_in
                        from usr_clnt_tnt_rel_t as ua 
                            join usr_lst_t as u on u.usr_id = ua.usr_id and u.a_in = 1
                            join clnt_dtl_t as c on ua.clnt_id = c.clnt_id
                            JOIN clnt_tnt_lst_t ct ON ua.tnt_id = ct.tnt_id
                            JOIN usr_rle_lst_t rl ON ua.rle_id = rl.rle_id
                            left join adm_ulb_lst_t au on au.clnt_id = c.clnt_id and au.tnt_id= ct.tnt_id and ct.ste_id = au.ste_id and ct.dstrct_id = au.dstrt_id
                            LEFT JOIN usr_dsgns_lst_t ud ON ua.dsgns_id=ud.dsgns_id
                        where u.usr_id = ${usrId} and ua.a_in <> 0;`
    // console.log(QRY_TO_EXEC)
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};

/*****************************************************************************
 * Function      : getUsrsAdtMdl
 * Description   : check user exit or not
 * Arguments     : callback function
 ******************************************************************************/
exports.getUsrsAdtMdl = function (data, callback) {

    var QRY_TO_EXEC = `select ua.usr_adt_id, ua.usr_id, u.usr_nm, ua.app_typ, DATE_FORMAT(ua.i_ts,'%d-%m-%Y %h:%m:%s') as loggedinAt  
                        from usr_adt_t as ua 
                            join usr_lst_t as u on ua.usr_id = u.usr_id
                        where ua.d_in = 0;`;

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

    var QRY_TO_EXEC = `select ua.usr_adt_id, ua.usr_id, u.usr_nm, ua.app_typ, DATE_FORMAT(ua.i_ts,'%b %D %y') as date, DATE_FORMAT(ua.i_ts,'%H:%i') as time  
    from usr_adt_t as ua 
        join usr_lst_t as u on ua.usr_id = u.usr_id
    where ua.usr_id=${data.usr_id} and ua.d_in = 0 and date(ua.i_ts) between CURDATE()-interval ${dt} day and CURDATE() 
    order by ua.i_ts desc;`;

    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};

/*****************************************************************************
 * Function      : forget_pwdMdl
 * Description   : check user exit or not
 * Arguments     : callback function
 ******************************************************************************/
exports.forget_pwdMdl = function (data, callback) {
    var QRY_TO_EXEC = `select usr_nm,eml_tx 
                    from usr_lst_t 
                    where usr_nm = ${data.username} and eml_tx = ${data.email} and d_in is null;`;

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
    var QRY_TO_EXEC = `SELECT tnt_id,tnt_nm,tnt_dsply_nm FROM tnt_lst_t WHERE clnt_id=201 ORDER BY tnt_id`;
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
    // var QRY_TO_EXEC = `SELECT apu.prfle_id,prfle_nm,prfle_ctgry_cd,prfle_dshbd_url_tx,apl.prfle_ctgry_id,prfle_ctgry_nm
    //                     FROM app_prfle_usr_rel_t apu
    //                     LEFT JOIN app_prfle_lst_t apl ON apu.prfle_id = apl.prfle_id
    //                     JOIN app_prfle_ctgry_lst_t apc ON apl.prfle_ctgry_id = apc.prfle_ctgry_id
    //                     WHERE 
    //                     usr_rel_ky=${usr_id} AND apu.a_in=1
    //                     ORDER BY apu.prfle_id;`;
    var QRY_TO_EXEC = `SELECT apr.rle_id,apr.prfle_id,prfle_nm,prfle_ctgry_cd,CONCAT('internal',prfle_dshbd_url_tx) as prfle_dshbd_url_tx,apl.prfle_ctgry_id,prfle_ctgry_nm 
                        FROM app_prfle_rle_rel_t apr
                            LEFT JOIN app_prfle_lst_t apl ON apr.prfle_id = apl.prfle_id
                            JOIN app_prfle_ctgry_lst_t apc ON apl.prfle_ctgry_id = apc.prfle_ctgry_id
                        WHERE rle_id=${usr_rle_id} AND apr.a_in=1 AND apr.clnt_id=${clnt_id} AND apr.tnt_id=${tnt_id}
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
    var QRY_TO_EXEC = ` select ro.slct_in,ro.insrt_in,ro.updt_in,ro.dlte_in,ro.exprt_in ,o.spcl_prmsns_in,o.adt_in 
    from usr_rle_objct_lst_t o
    join usr_rle_objct_rel_t ro on o.objct_id=ro.objct_id
    join usr_rle_lst_t r on r.rle_id=ro.rle_id
    join usr_clnt_tnt_rel_t ru on r.rle_id=ru.rle_id
    WHERE o.objct_nm=${prm_txt}
    and ru.usr_id=${user.usr_id} AND ru.a_in=1 and ro.a_in=1;`;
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
    var QRY_TO_EXEC = ` select objct_nm as obj,ro.slct_in,ro.insrt_in,ro.updt_in,ro.dlte_in,ro.exprt_in ,o.spcl_prmsns_in,o.adt_in from usr_rle_objct_lst_t o
    join usr_rle_objct_rel_t ro on o.objct_id=ro.objct_id
    join usr_rle_lst_t r on r.rle_id=ro.rle_id
    join usr_clnt_tnt_rel_t ru on r.rle_id=ru.rle_id
    WHERE o.objct_nm in (${prm_txt})
    and ru.usr_id=${user.usr_id} AND ru.a_in=1 and ro.a_in=1;`;
    console.log(QRY_TO_EXEC);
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
    if (user.tnt_id) {
        where += ` and tnt_id in (${user.tnt_id})`;
    }
    var QRY_TO_EXEC = ` SELECT * FROM usr_rle_lst_t
                        WHERE a_in=1 ${where}
                        ORDER BY rle_id;`;
    // console.log(QRY_TO_EXEC);
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};

/*****************************************************************************
 * Function      : crteCtznMdl
 * Description   : create user
 * Arguments     : callback function
 ******************************************************************************/
exports.crteCtznMdl = function (data) {
    var ctznNm = `${data.fst_nm || ''} ${data.lst_nm || ''}`;
    var password = null, plnpassword = null;

    if (data.password) {
        password = "sha1('" + `${data.password}` + "')";
        plnpassword = "'" + `${data.password}` + "'";
    }
    var QRY_TO_EXEC = `INSERT INTO ctzn_lst_t (ctzn_nm,ctzn_ph,eml_tx,addr_tx,clnt_id,tnt_id,a_in, i_ts, pwd_tx, pln_pwd_tx, gle_id, fb_id, apple_id, cmpnt_id) VALUES (${ctznNm},${data.mble_nu || null},${data.eml_tx || ''},${data.addr_tx || ''},1,3,1, current_timestamp(), ${password}, ${plnpassword}, ${data.googleId || null}, ${data.fbId || null}, '${data.appleId || null}', ${data.cmpnt_id || null});`;
    // console.log(QRY_TO_EXEC);
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};
/*****************************************************************************
 * Function      : validateOtpMdl
 * Description   : To check if session with user details created or not
 * Arguments     : callback function
 ******************************************************************************/
exports.validateOtpMdl = function (data, user, callback) {

    var QRY_TO_EXEC = `SELECT * FROM usr_otp_lst_t 
                        WHERE usr_mbl_nu=${data.phno}
                        order by i_ts desc limit 1;`;
    console.log(QRY_TO_EXEC)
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
    var QRY_TO_EXEC = `select ctzn_id,ctzn_nm,ctzn_ph,clnt_id,tnt_id,(case when pwd_tx is null then 0 else 1 end) as pwd_in 
                            from ctzn_lst_t 
                            where a_in=1 and ctzn_ph =${ctzn_ph} 
                            order by i_ts desc LIMIT 1;`;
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
exports.lgnCtznUsrMdl = function (data) {
    var where = '';
    if (data.password) {
        where = ` and pwd_tx = sha1(${data.password}) `;
    }
    var QRY_TO_EXEC = `select ctzn_id,ctzn_nm,ctzn_ph,clnt_id,tnt_id from ctzn_lst_t where ctzn_ph = ${data.phonenumber} and a_in =1 ${where};`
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
    }
    if (data.fbId) {
        where = ` and fb_id = ${data.fbId}`
    }
    var QRY_TO_EXEC = `select ctzn_id,ctzn_nm,ctzn_ph,eml_tx,clnt_id,tnt_id from ctzn_lst_t where a_in =1 ${where};`
    console.log(QRY_TO_EXEC)
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};

/*****************************************************************************
* Function : ctzn_rst_pswrdM
* Description : login
* Arguments : callback function
******************************************************************************/
exports.ctzn_rst_pswrdM = function (data, user) {

    var QRY_TO_EXEC = `update ctzn_lst_t set pwd_tx = sha1(${data.nw_pswrd}) , pln_pwd_tx = ${data.nw_pswrd} , u_ts=current_timestamp(), updte_usr_id=${user.ctzn_id} where ctzn_id=${user.ctzn_id};`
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
    var QRY_TO_EXEC = `select u.usr_id,u.usr_nm,u.mble_ph
                        from usr_lst_t u 
                        where  u.a_in = 1 and u.mble_ph = ${data.mobile} and u.usr_nm = ${data.usr_nm} ;`;
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};

/*****************************************************************************
* Function : getOtpCntMdl
* Description : check count of otp s sent today
* Arguments : callback function
******************************************************************************/
exports.getOtpCntMdl = function (phonenumber) {

    var QRY_TO_EXEC = `select otp_id,atmpt_ct from usr_otp_lst_t where date(i_ts) = CURRENT_DATE() and usr_mbl_nu = ${phonenumber};`
    console.log(QRY_TO_EXEC)
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};
/*****************************************************************************
* Function : lgnCtznUsrMdl
* Description : check count of otp s sent today
* Arguments : callback function
******************************************************************************/
exports.gtOtpCntMdl = function (phonenumber) {

    var QRY_TO_EXEC = `select count(*) as cnt from usr_otp_lst_t where date(i_ts) = CURRENT_DATE() and usr_mbl_nu = ${phonenumber};`
    console.log(QRY_TO_EXEC)
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};
/*****************************************************************************
 * Function      : updtSendOtpMdl
 * Description   : Send OTP
 * Arguments     : callback function
 ******************************************************************************/
exports.updtSendOtpMdl = function (phoneNo, callback) {
    var resUID;
    var totpObj = new TOTP();
    var otp = totpObj.getOTP('onetimepassword');
    var msg_tx = `Your One Time Password is ${otp}. Please use this OTP to validate your login.`;
    smsutil.sendNotifySMS(phoneNo, msg_tx, 1, function (err, smsres) {
        if (err) {
            callback(err);
            return;
        } else {
            var results = { "usr_mbl": phoneNo, uuid: resUID ? resUID : 0, code: otp, i_ts: new Date() };
            var QRY_TO_EXEC = `UPDATE usr_otp_lst_t SET atmpt_ct=atmpt_ct+1,code=${results.code}, u_ts=current_timestamp() where usr_mbl_nu = ${results.usr_mbl};`;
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
    });
}
/*****************************************************************************
 * Function      : sendOtpMdl
 * Description   : Send OTP
 * Arguments     : callback function
 ******************************************************************************/
exports.sendOtpMdl = function (phoneNo, data, callback) {
    var resUID;
    var totpObj = new TOTP();
    var otp = totpObj.getOTP('onetimepassword');
    var msg_tx = `Your One Time Password is ${otp}. Please use this OTP to validate your login.`;
    smsutil.sendNotifySMS(phoneNo, msg_tx, 1, function (err, smsres) {
        if (err) {
            callback(err);
            return;
        } else {
            var results = { "usr_mbl": phoneNo, uuid: resUID ? resUID : 0, code: otp, i_ts: new Date() };

            var QRY_TO_EXEC = `INSERT INTO usr_otp_lst_t (usr_mbl_nu, code, uuid,atmpt_ct,cmpnt_id, i_ts) VALUES (${results.usr_mbl},${results.code},${results.uuid},1,${data.cmpnt_id || null}, current_timestamp());`;
            console.log(QRY_TO_EXEC)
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
    });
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