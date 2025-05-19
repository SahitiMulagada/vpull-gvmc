// Standard Inclusions
var log = require(appRoot + '/utils/logmessages');
var std = require(appRoot + '/utils/standardMessages');
var df = require(appRoot + '/utils/dflower.utils'); var jsonUtils = require(appRoot + '/utils/json.utils');
var sqldb = require(appRoot + '/config/db.config');
var cntxtDtls = df.getModuleMetaData(__dirname, __filename);

var dbutil = require(appRoot + '/utils/db.utils');

/*****************************************************************************
 * Function      : addTntDtls
 * Description   : addTntDtls
 * Arguments     : callback function
 ******************************************************************************/
exports.addTntDtls = function (clnt_id, tnt_id, data, callback) {
    console.log(data);
    var QRY_TO_EXEC = `insert into tnt_lst_t (clnt_id,a_in,tnt_nm,tnt_dsply_nm) values (${clnt_id},1,${data.tnt_nm},${data.tnt_nm})`;
    console.log(QRY_TO_EXEC)
    if (callback && typeof callback == "function") {
        dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls, (err, tntDtls) => {
            console.log(tntDtls);
            var QRY_TO_EXEC1 = `insert into tnt_addtnl_dtls_t
            (tnt_id,addrs_txt,cty,state,mg_par,mble_nu,eml_txt,gst_nu,pan_nu,adhr_crd_nu,drg_lcnse_nu1,drg_lcnse_nu2,fd_lcnse_nu,
            lbr_lcnse_nu,tan_nu,bank_nm,bnk_accnt_nu,bnk_ifsc_cde,a_in,i_ts) values (${tntDtls.insertId},${data.addrs_txt},${data.cty},${data.state},
            ${data.mg_par},${data.mble_nu},${data.eml_txt},${data.gst_nu},${data.pan_nu},${data.adhr_crd_nu},${data.drg_lcnse_nu1}
            ,${data.drg_lcnse_nu2},${data.fd_lcnse_nu},${data.lbr_lcnse_nu},${data.tan_nu},${data.bank_nm},${data.bnk_accnt_nu},${data.bnk_ifsc_cde},1,current_timestamp())`;
            console.log(QRY_TO_EXEC1)
            // if (callback && typeof callback == "function")
            dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC1, cntxtDtls, (err, tntAddtnl) => {
                callback(err, tntAddtnl);
                return;
            });

        });
    }
    else
        return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};

/*****************************************************************************
 * Function      : getTntDtls
 * Description   : 
 * Arguments     : callback function
 ******************************************************************************/
exports.getTntDtls = function (clnt_id, tnt_id, callback) {
    var QRY_TO_EXEC = `select * from tnt_lst_t  as t join tnt_addtnl_dtls_t as td on td.tnt_id=t.tnt_id where clnt_id=${clnt_id} and td.tnt_id=${tnt_id}`;
    console.log(QRY_TO_EXEC)
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};
/*****************************************************************************
 * Function      : addDlrCstmrInvceDtls
 * Description   : addDlrCstmrInvceDtls
 * Arguments     : callback function
 ******************************************************************************/
exports.addDlrCstmrInvceDtls = function (clnt_id, tnt_id, data, callback) {
    console.log(data);
    var count = 0;
    var QRY_TO_EXEC = `insert into cstmr_dtls_t (cstmr_nm,cstmr_addr_txt,state,cty,clnt_id,tnt_id,a_in) values (${data.rcvrDtls1},${data.rcvrDtls2} , ${data.rcvrDtls3} , ${data.rcvrDtls4},${clnt_id},${tnt_id},1) `;
    console.log(QRY_TO_EXEC)
    if (callback && typeof callback == "function") {
        dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls, (err, cstmrDtls) => {
            // console.log(tntDtls);
            var QRY_TO_EXEC1 = `insert into invce_dlr_cstmr_rel_t (dlr_id,cstmr_id,invce_nu,invce_dt,trnsprt_nm,cse_nu,wybl_nu,gst_nu,ste_cd,a_in,i_ts)
             values (${tnt_id},${cstmrDtls.insertId},${data.invcNmbr},${data.invcDte},${data.trnsprtNm},${data.casesNmbr},${data.wyblNmbr},${data.gstIn},${data.steCde},1,current_timestamp())`;
            console.log(QRY_TO_EXEC1)
            // if (callback && typeof callback == "function")
            dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC1, cntxtDtls, (err, invcDtls) => {
                for (var i = 0; i < data.products.length; i++) {
                    var QRY_TO_EXEC2 = `insert into invce_prdcts_lst_t (invce_dlr_cstmr_id,prdct_nm,prdct_qnty,prdct_rt,gst_prcntge,amnt,gstAmnt,cgstAmnt,sgstAmnt,a_in,i_ts) 
                    values (${invcDtls.insertId},${data.products[i].prdctNm},${data.products[i].qnty},${data.products[i].rate},${data.products[i].gstPrcnt},${data.products[i].amnt},${data.products[i].gstAmnt},${data.products[i].cgst},${data.products[i].sgst},1,current_timestamp())`;
                    console.log(QRY_TO_EXEC2)
                    // if (callback && typeof callback == "function")
                    dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC2, cntxtDtls, (err, prdctDtls) => {
                        count++;
                        if (count == data.products.length) {
                            callback(err, prdctDtls);
                            return;
                        }

                    });
                }

            });

        });
    }
    else
        return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};

/*****************************************************************************
 * Function      : getSteCodes
 * Description   : 
 * Arguments     : callback function
 ******************************************************************************/
exports.getSteCodes = function (clnt_id, tnt_id, callback) {
    var QRY_TO_EXEC = `select state_cde,state_nm from gst_cd_lst_t ORDER BY state_nm`;
    console.log(QRY_TO_EXEC)
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};

/*****************************************************************************
 * Function      : getGstTrdLst
 * Description   : 
 * Arguments     : callback function
 ******************************************************************************/
exports.getGstTrdLst = function (clnt_id, tnt_id, callback) {
    var QRY_TO_EXEC = `select * from gst_trd_lst_t;`;
    console.log(QRY_TO_EXEC)
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};