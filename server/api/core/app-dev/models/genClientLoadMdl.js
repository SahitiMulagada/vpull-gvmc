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
* Controller     : get_AllEntryDtlsMdl
* Parameters     : req,res
* Description    : Delete existing  gender
* Change History :
* 24/06/2022    -  SCRIPT GENERATED  - Initial Function
*
***************************************************************************************/
exports.get_AllClientsDtlsMdl = function () {

    var QRY_TO_EXEC =  `SELECT C.clnt_id, H.clnt_hrchy_id,H.sqnce_id,H.clnt_hrchy_id,E.etry_id ,E.etry_tble_nm,E.etry_nm,E.hndlr_tx,GROUP_CONCAT(CL.tble_clmn_nm) as  prmry_ky
                                ,H.rltn_etry_id,E3.etry_tble_nm as rltn_etry_tble_nm
                                ,E2.etry_nm as prnt_etry_nm,E2.hndlr_tx as prnt_hndlr_tx,E2.etry_id as prnt_etry_id
                                ,C.clnt_nm,C.clnt_dsply_nm,C.clnt_scndy_dsply_nm
                        FROM  cfg_clnt_hrchy_lst_t H
                            JOIN clnt_dtl_t C ON C.clnt_id=H.clnt_id AND C.a_in=1 and H.a_in=1
                            JOIN cfg_db_etry_lst_t E ON E.etry_id=H.etry_id AND E.a_in=1
                            JOIN cfg_db_etry_clmn_lst_t CL ON E.etry_id=CL.etry_id AND CL.prmry_ky_in =1
                            LEFT JOIN cfg_db_etry_lst_t  E3 ON E3.etry_id=H.rltn_etry_id AND E3.a_in=1
                            LEFT JOIN cfg_db_etry_lst_t E2 ON H.prnt_clnt_hrchy_id=E2.etry_id AND E2.a_in=1
                        GROUP BY H.clnt_hrchy_id
                        ORDER BY C.clnt_id ,H.sqnce_id;`;
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};