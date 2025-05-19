var df = require(appRoot + '/utils/dflower.utils');
var sqldb = require(appRoot + '/config/db.config');
var cntxtDtls = df.getModuleMetaData(__dirname, __filename);
let attachmentUtils = require(appRoot + '/utils/attachment.utils');

var dbutil = require(appRoot + '/utils/db.utils');


/**************************************************************************************
* Controller     : get_EntryDtlsMdl
* Parameters     : req,res
* Description    : Delete existing  gender
* Change History :
* 24/06/2022    -  SCRIPT GENERATED  - Initial Function
*
***************************************************************************************/
exports.get_EntryDtlsMdl = function (entry_hndlr) {

    var QRY_TO_EXEC =  `SELECT E.etry_id,E.etry_nm,E.etry_tble_nm,E.hndlr_tx,ET.etry_type_nm,ET.hndlr_tx as etry_type_hndlr_tx,ES.hndlr_tx as scpe_hndlr_tx,ES.scpe_nm,ST.tble_nm as sltn_tble_nm,HT.tble_nm as hst_tble_nm
                            ,E.hrchy_mstr_in,E.trk_vws_in,E.trk_chngs_in,E.trck_sn_in,E.trck_sn_in,E.enble_hks_in,E.sw_snu_in,E.sw_chge_usr_in,E.sw_dltd_in,E.rprt_fltr_in,E.mp_fnce_in,E.rprt_in,E.blk_imprt_in ,E.blk_exprt_in ,E.blk_updte_in ,E.blk_vldtr_in ,E.hrchy_bsd_dta_in 
                            ,C.sqnce_id,C.clmn_id,C.clmn_nm,C.tble_clmn_nm,C.lbl_nm,C.incmt_in,C.dscn_tx,C.rqrd_in,C.ip_unq_in,C.unq_wthn_flds_tx,C.slct_clmn_in,C.lst_clmn_in,C.srch_clmn_in,C.srce_id,C.fld_type_id
                            ,C.vldtr_id,V.hndlr_tx as vldtr_hndlr_tx,C.dtype_id,C.grd_in,C.ip_dflt_vle_tx,C.prmn_lvl_id,C.exprt_in,C.imprt_in,C.cpy_pat_fld_in,C.rfrne_etry_id,C.rfrne_clmn_id,C.rfrne_clmn_in,C.chr_mn_vle_ct,C.chr_mx_vle_ct,C.nmbr_prcn_ct,C.nmbr_prcn_scle_ct,C.dte_prcn_tx,C.clm_type_tx,C.tp_fltr_in,C.prmry_ky_in,C.crte_indx_in
                            ,E2.etry_tble_nm as rfrne_etry_nm ,C2.tble_clmn_nm as rfrne_clmn_nm
                            ,GROUP_CONCAT( C3.tble_clmn_nm) as rfrne_lst_clmn_nm,PK.prmry_ky_nm
                        FROM cfg_db_etry_lst_t E
                            JOIN cfg_db_etry_clmn_lst_t C ON E.etry_id =C.etry_id AND C.a_in=1 AND E.a_in=1
                            JOIN cfg_db_etry_vldtr_lst_t V ON V.vldtr_id=C.vldtr_id AND V.a_in=1
                            JOIN cfg_db_etry_type_lst_t ET ON E.etry_type_id =ET.etry_type_id
                            JOIN cfg_db_etry_scpe_lst_t ES ON ES.scpe_id =E.scpe_id 
                            JOIN (SELECT E.etry_id,GROUP_CONCAT(C.tble_clmn_nm) as prmry_ky_nm
                        			FROM cfg_db_etry_lst_t E
                            			JOIN cfg_db_etry_clmn_lst_t C ON E.etry_id =C.etry_id AND C.a_in=1 and E.a_in=1 AND C.prmry_ky_in=1
                           			GROUP BY E.etry_id) PK ON PK.etry_id=E.etry_id
                            LEFT JOIN cfg_db_sltn_tble_lst_t ST ON E.sltn_tble_id=ST.sltn_tble_id
                            LEFT JOIN cfg_db_hst_tble_lst_t HT ON E.hst_tble_id=HT.hst_tble_id
                            LEFT JOIN cfg_db_etry_clmn_lst_t C2 ON  C.rfrne_clmn_id=C2.clmn_id AND C2.a_in=1
                            LEFT JOIN cfg_db_etry_lst_t E2 ON   C.rfrne_etry_id=E2.etry_id AND E2.a_in=1
                            LEFT JOIN cfg_db_etry_clmn_lst_t C3 ON  E2.etry_id=C3.etry_id AND C3.a_in=1 AND C3.lst_clmn_in=1 AND C3.prmry_ky_in=0
                        WHERE  E.hndlr_tx ='${entry_hndlr}' AND E.a_in=1
                        GROUP BY  E.etry_id, C.clmn_id
                        ORDER BY E.etry_id,C.sqnce_id;`;
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};



/**************************************************************************************
* Controller     : get_AllEntryDtlsMdl
* Parameters     : req,res
* Description    : Delete existing  gender
* Change History :
* 24/06/2022    -  SCRIPT GENERATED  - Initial Function
*
***************************************************************************************/
exports.get_AllEntryDtlsMdl = function () {

    var QRY_TO_EXEC =  `SELECT E.etry_id,E.etry_nm,E.etry_tble_nm,E.hndlr_tx,ET.etry_type_nm,ET.hndlr_tx as etry_type_hndlr_tx,ES.hndlr_tx as scpe_hndlr_tx,ES.scpe_nm,ST.tble_nm as sltn_tble_nm,HT.tble_nm as hst_tble_nm
                            ,E.hrchy_mstr_in,E.trk_vws_in,E.trk_chngs_in,E.trck_sn_in,E.trck_sn_in,E.enble_hks_in,E.sw_snu_in,E.sw_chge_usr_in,E.sw_dltd_in,E.rprt_fltr_in,E.mp_fnce_in,E.rprt_in,E.blk_imprt_in ,E.blk_exprt_in ,E.blk_updte_in ,E.blk_vldtr_in ,E.hrchy_bsd_dta_in 
                            ,C.sqnce_id,C.clmn_id,C.clmn_nm,C.tble_clmn_nm,C.lbl_nm,C.incmt_in,C.dscn_tx,C.rqrd_in,C.ip_unq_in,C.unq_wthn_flds_tx,C.slct_clmn_in,C.lst_clmn_in,C.srch_clmn_in,C.srce_id,C.fld_type_id
                            ,C.vldtr_id,V.hndlr_tx as vldtr_hndlr_tx,C.dtype_id,C.grd_in,C.ip_dflt_vle_tx,C.prmn_lvl_id,C.exprt_in,C.imprt_in,C.cpy_pat_fld_in,C.rfrne_etry_id,C.rfrne_clmn_id,C.rfrne_clmn_in,C.chr_mn_vle_ct,C.chr_mx_vle_ct,C.nmbr_prcn_ct,C.nmbr_prcn_scle_ct,C.dte_prcn_tx,C.clm_type_tx,C.tp_fltr_in,C.prmry_ky_in,C.crte_indx_in
                            ,E2.etry_tble_nm as rfrne_etry_nm ,E2.hndlr_tx as rfnce_hndlr_tx,C2.tble_clmn_nm as rfrne_clmn_nm
                            ,GROUP_CONCAT( C3.tble_clmn_nm) as rfrne_lst_clmn_nm,PK.prmry_ky_nm
                        FROM cfg_db_etry_lst_t E
                            JOIN cfg_db_etry_clmn_lst_t C ON E.etry_id =C.etry_id AND C.a_in=1 AND E.a_in=1
                            JOIN cfg_db_etry_vldtr_lst_t V ON V.vldtr_id=C.vldtr_id AND V.a_in=1
                            JOIN cfg_db_etry_type_lst_t ET ON E.etry_type_id =ET.etry_type_id
                            JOIN cfg_db_etry_scpe_lst_t ES ON ES.scpe_id =E.scpe_id 
                            JOIN (SELECT E.etry_id,GROUP_CONCAT(C.tble_clmn_nm) as prmry_ky_nm
                        			FROM cfg_db_etry_lst_t E
                            			JOIN cfg_db_etry_clmn_lst_t C ON E.etry_id =C.etry_id AND C.a_in=1 and E.a_in=1 AND C.prmry_ky_in=1
                           			GROUP BY E.etry_id) PK ON PK.etry_id=E.etry_id
                            LEFT JOIN cfg_db_sltn_tble_lst_t ST ON E.sltn_tble_id=ST.sltn_tble_id
                            LEFt JOIN cfg_db_hst_tble_lst_t HT ON E.hst_tble_id=HT.hst_tble_id
                             LEFT JOIN cfg_db_etry_clmn_lst_t C2 ON  C.rfrne_clmn_id=C2.clmn_id AND C2.a_in=1
                            LEFT JOIN cfg_db_etry_lst_t E2 ON   C.rfrne_etry_id=E2.etry_id AND E2.a_in=1
                            LEFT JOIN cfg_db_etry_clmn_lst_t C3 ON  E2.etry_id=C3.etry_id AND C3.a_in=1 AND C3.lst_clmn_in=1 AND C3.prmry_ky_in=0
                        WHERE  E.a_in=1 AND E.hndlr_tx IS NOT NULL
                        GROUP BY  E.etry_id, C.clmn_id
                        ORDER BY E.etry_id,C.sqnce_id;`;
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};