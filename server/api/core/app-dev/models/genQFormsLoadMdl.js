var df = require(appRoot + '/utils/dflower.utils');
var sqldb = require(appRoot + '/config/db.config');
var cntxtDtls = df.getModuleMetaData(__dirname, __filename);
let attachmentUtils = require(appRoot + '/utils/attachment.utils');

var dbutil = require(appRoot + '/utils/db.utils');


/**************************************************************************************
* Controller     : get_OneClientsDtlsMdl
* Parameters     : req,res
* Description    : Delete existing  gender
* Change History :
* 24/06/2022    -  SCRIPT GENERATED  - Initial Function
*
***************************************************************************************/
exports.get_OneClientsDtlsMdl = function (clnt_id) {

    var QRY_TO_EXEC =  `SELECT C.clnt_id, H.clnt_hrchy_id,H.sqnce_id,H.clnt_hrchy_id,E.etry_id ,E.etry_tble_nm,E.etry_nm,E.hndlr_tx,GROUP_CONCAT(CL.tble_clmn_nm) as  prmry_ky
                                ,E2.etry_nm as prnt_etry_nm,E2.hndlr_tx as prnt_hndlr_tx,E2.etry_id as prnt_etry_id
                                ,H.rltn_etry_id,E3.etry_tble_nm as rltn_etry_tble_nm
                                ,C.clnt_nm,C.clnt_dsply_nm,C.clnt_scndy_dsply_nm
                        FROM  cfg_clnt_hrchy_lst_t H
                            JOIN clnt_dtl_t C ON C.clnt_id=H.clnt_id AND C.a_in=1 and H.a_in=1
                            JOIN cfg_db_etry_lst_t E ON E.etry_id=H.etry_id AND E.a_in=1
                            JOIN cfg_db_etry_clmn_lst_t CL ON E.etry_id=CL.etry_id AND CL.prmry_ky_in =1
                            LEFT JOIN cfg_db_etry_lst_t  E3 ON E3.etry_id=H.rltn_etry_id AND E3.a_in=1
                            LEFT JOIN cfg_db_etry_lst_t E2 ON H.prnt_clnt_hrchy_id=E2.etry_id AND E2.a_in=1
                        WHERE C.clnt_id =${clnt_id}
                        GROUP BY H.clnt_hrchy_id
                        ORDER BY C.clnt_id ,H.sqnce_id;`;
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};



/**************************************************************************************
* Controller     : get_AllQFormsDtlsMdl
* Parameters     : req,res
* Description    : Delete existing  gender
* Change History :
* 24/06/2022    -  SCRIPT GENERATED  - Initial Function
*
***************************************************************************************/
exports.get_AllQFormsDtlsMdl = function () {

    var QRY_TO_EXEC =  `SELECT  QF.hndlr_tx as frm_hndlr_tx,QF.frm_id,QF.frm_nm,QF.frm_hdr_nm,QF.frm_hdr_sb_tx 
,QF.alw_eml_in,QF.enble_cpy_in ,QF.enble_svs_in,QF.grd_ct as grp_grd_ct,QFC.cs_cls_tx as grp_cs_cls_tx
,QFG.ip_grp_id,QFG.ip_grp_nm,QFG.grd_ct ,QFG.cs_cls_tx as grp_css_tx
,QFC.frm_clmn_ky ,QFC.clmn_id ,C.tble_clmn_nm as clmn_nm,QFC.edble_in ,QFC.sqnce_id,QFC.ip_dflt_vle_tx,QFC.hnt_tx,QFC.udble_in,QFC.blk_upd_in
,QFC.grd_ct,QFC.vldtr_id,V.hndlr_tx as vldtr_tx,V.vldtn_ptrn_tx,QFC.ip_type_id,IT.hndlr_tx as ip_type_nm,QFC.rqrd_in
,QFC.mn_vlue_ct,QFC.mx_vlue_ct,QFC.mn_lngh_ct,QFC.mx_lngh_ct,QFC.plce_hldr_tx,QFC.lbl_tx,QFC.rfrne_etry_id,RE.hndlr_tx as rfnce_hndlr_tx
,QFC.rfrne_clmn_id,RC.tble_clmn_nm as rfnce_id,QFC.rfrne_slct_clmn_tx as rfnce_nm,QFC.trgr_frm_clmn_ky,TE.hndlr_tx as trgr_hndlr_tx,QFC.cs_cls_tx,QFC.stle_tx
,QFC.vsble_cndtn_tx,QFC.rqrd_cndtn_tx,QFC.dsble_cndtn_tx,QFC.rst_cndtn_tx,QFC.lbl_cndtn_tx,QFC.hnt_cndtn_tx,QFC.dfld_vle_cndtn_tx,QFC.nw_frm_id
FROM cfg_qfrm_lst_t QF 
	JOIN cfg_qfrm_clmn_rel_t QFC ON QF.frm_id =QFC.frm_id AND QF.a_in=1
	JOIN cfg_db_etry_clmn_lst_t C ON QFC.clmn_id =C.clmn_id 
	JOIN cfg_db_etry_vldtr_lst_t V on V.vldtr_id=C.vldtr_id 
	JOIN cfg_qfrm_ip_type_lst_t IT ON IT.ip_type_id=QFC.ip_type_id
	LEFT JOIN cfg_db_etry_clmn_lst_t RC ON QFC.rfrne_clmn_id  =RC.clmn_id 
	LEFT JOIN cfg_db_etry_lst_t RE ON QFC.rfrne_etry_id  =RE.etry_id  
	LEFT JOIN cfg_qfrm_ip_grp_lst_t QFG ON QFC.ip_grp_id=QFG.ip_grp_id
	LEFT JOIN cfg_qfrm_clmn_rel_t QFR ON QFR.frm_clmn_ky=QFC.trgr_frm_clmn_ky
	LEFT JOIN cfg_db_etry_lst_t TE ON QFR.rfrne_etry_id  =TE.etry_id  
WHERE QF.hndlr_tx='beneficiaries'`;
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};