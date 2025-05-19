var log = require(appRoot + '/utils/logmessages');
var std = require(appRoot + '/utils/standardMessages');
var df = require(appRoot + '/utils/dflower.utils');
var sqldb = require(appRoot + '/config/db.config');
var cntxtDtls = df.getModuleMetaData(__dirname, __filename);

var dbutil = require(appRoot + '/utils/db.utils');


/*****************************************************************************
* Function      : getctzndtlsMdl
* Description   : 
* Arguments     : callback function
******************************************************************************/
exports.getctzndtlsMdl = function (ctzn_id) {
    var QRY_TO_EXEC = `select c.ctzn_id,c.ctzn_nm,c.ctzn_ph,c.addr_tx,c.wrd_nu,c.eml_tx,c.orgn_nm, DATE_FORMAT(h.i_ts,'%d-%m-%Y %H:%i:%s') as lst_lgn_ts from ctzn_lst_t c
    left join usr_lgn_hstry_dtl_t h on h.usr_id = c.ctzn_id and ctzn_in = 1
    where ctzn_id=${ctzn_id} order by h.i_ts desc limit 0,1;`
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};


/*****************************************************************************
 * Function      : updateCtznMdl
 * Description   : 
 * Arguments     : callback function
 ******************************************************************************/
exports.updateCtznMdl = function (data, user, ctzn_id, tckt_id) {
    var QRY_TO_EXEC = `Update ctzn_lst_t set ctzn_nm = ${data.ctzn_nm || null}, ctzn_ph=${data.ctzn_ph || null},eml_tx = ${data.eml_tx || null}, 
    addr_tx=${data.addr_tx || null},orgn_nm = ${data.orgn_nm || null},u_ts=CURRENT_TIMESTAMP()
     where ctzn_id=${ctzn_id};`
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};

/*****************************************************************************
* Function      : getCtznToChkCtznMdl
* Description   : 
* Arguments     : callback function
******************************************************************************/
exports.getCtznToChkCtznMdl = function (user, id) {

    var QRY_TO_EXEC = `select ctzn_id,ctzn_nm,ctzn_ph,addr_tx,wrd_nu,eml_tx,orgn_nm 
                        from ctzn_lst_t 
                        where ctzn_id=${user.usr_id};`
    console.log(QRY_TO_EXEC)
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
}


/*****************************************************************************
* Function      : postVpullMdl
* Description   : 
* Arguments     : callback function
******************************************************************************/

exports.postVpullMdl = function (data,user) {
    var QRY_TO_EXEC = `insert into vp_pst_dtl_t (tle_tx,dscn_tx,pst_ctgry_id,crte_usr_id,i_ts) values (${data.title},${data.content},${data.pst_ctgry_id},${user.usr_id},CURRENT_TIMESTAMP())`;
    console.log(QRY_TO_EXEC)
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
}



exports.addpostDcmntMdl = (atchmnt, data, user) => {
    var QRY_TO_EXEC = `insert into vp_pst_dcmnt_rel_t  (pst_id,	dcmnt_nm, dcmnt_type_id, dcmnt_url_tx,a_in,	crte_usr_id,i_ts)
    values(${data.pst_id},${atchmnt.dcmnt_nm},${atchmnt.dcmnt_type_id},'${atchmnt.dcmnt_url_tx}',1,${user.usr_id},CURRENT_TIMESTAMP())
   `;
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
}

/*****************************************************************************
 * Function      : updatePostCoverImageMdl
 * Description   : Updates the cover image URL for a post
 * Arguments     : pst_id - Post ID, cvr_imge_url_tx - Cover image URL
 ******************************************************************************/
exports.updatePostCoverImageMdl = function (pst_id, cvr_imge_url_tx) {
    var QRY_TO_EXEC = `
        UPDATE pst_lst_t 
        SET cvr_imge_url_tx = ${cvr_imge_url_tx}, 
            u_ts = CURRENT_TIMESTAMP() 
        WHERE pst_id = ${pst_id}
    `;
    
    console.log('Updating post cover image:', QRY_TO_EXEC);
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};

/*****************************************************************************
 * Function      : getVpullPostsMdl
 * Description   : Get Posts
 * Arguments     : usr_id - User ID
 ******************************************************************************/
exports.getVpullPostsMdl = function (usr_id) {
    var QRY_TO_EXEC = `SELECT 
    pst.pst_id,
    pst.prtnr_id,
    pst.tle_tx,
    pst.dscn_tx,
    pst.logo_imge_url_tx,
    pst.mbr_id,
    pst.pst_ctgry_id,
    pst.alw_cmnt_in,
    pst.alw_shre_in,
    pst.alw_lke_in,
    pst.url_tx,
    pst.mta_kys_tx,
    pst.pblsh_ts,
    pst.strt_dt,
    pst.end_dt,
    pst.strt_tm,
    pst.end_tm,
    pst.cvr_imge_url_tx,
    pst.clnt_id,
    pst.a_in AS pst_active,
    pst.crte_usr_id,
    pst.updte_usr_id,
    DATE_FORMAT(pst.i_ts, '%d %b, %Y') AS pst_create_ts,
    DATE_FORMAT(pst.u_ts, '%d %b, %Y') AS pst_update_ts,

    doc.dcmnt_id,
    doc.dcmnt_nm,
    doc.dcmnt_type_id,
    CASE 
    WHEN doc.dcmnt_type_id = 1 THEN 'image'
    WHEN doc.dcmnt_type_id = 3 THEN 'document'
    ELSE 'video'
    END AS dcmnt_type,
    doc.dcmnt_url_tx,
    doc.a_in AS doc_active,
    doc.crte_usr_id AS doc_created_by,
    doc.upd_usr_id AS doc_updated_by,
    DATE_FORMAT(doc.i_ts, '%d %b, %Y') AS doc_create_ts,
    DATE_FORMAT(doc.u_ts, '%d %b, %Y') AS doc_update_ts,
    u.usr_nm,
	u.usr_imge_url_tx,
    u.eml_tx

FROM vp_pst_dtl_t pst
LEFT JOIN vp_pst_dcmnt_rel_t doc ON pst.pst_id = doc.pst_id
JOIN usr_lst_t u on u.usr_id = pst.crte_usr_id
where pst.a_in = 1 and pst.crte_usr_id = ${usr_id}
ORDER BY pst.pst_id DESC;
`;
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
}

