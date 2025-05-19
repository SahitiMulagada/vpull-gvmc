var df = require(appRoot + '/utils/dflower.utils');
var sqldb = require(appRoot + '/config/db.config');
var cntxtDtls = df.getModuleMetaData(__dirname, __filename);
let attachmentUtils = require(appRoot + '/utils/attachment.utils');

var dbutil = require(appRoot + '/utils/db.utils');

/**************************************************************************************
* Controller     : get_MstrLstMdl
* Parameters     : user, clnt_id
* Description    :  get master list
* SNo  *    Date    * Developer Name   *   Comment
* 1    * 05/04/2022 * SCRIPT DENERATED   * Initial Code
*
***************************************************************************************/
exports.get_MstrLstMdl = (get_sql_lst) => {
    var QRY_TO_EXEC = get_sql_lst;
  return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
}

/**************************************************************************************
* Controller     : insrt_genMasterApi
* Parameters     : user, clnt_id
* Description    :  get master list
* SNo  *    Date    * Developer Name   *   Comment
* 1    * 05/04/2022 * SCRIPT DENERATED   * Initial Code
*
***************************************************************************************/
exports.insrt_genMasterApi = (get_sql_lst) => {
    var QRY_TO_EXEC = get_sql_lst;
  return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
}
/**************************************************************************************
* Controller     : updte_genMasterApi
* Parameters     : user, clnt_id
* Description    :  get master list
* SNo  *    Date    * Developer Name   *   Comment
* 1    * 05/04/2022 * SCRIPT DENERATED   * Initial Code
*
***************************************************************************************/
exports.updte_genMasterApi = (get_sql_lst) => {
    var QRY_TO_EXEC = get_sql_lst;
  return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
}
/**************************************************************************************
* Controller     : dlte_genMasterApi
* Parameters     : user, clnt_id
* Description    :  get master list
* SNo  *    Date    * Developer Name   *   Comment
* 1    * 05/04/2022 * SCRIPT DENERATED   * Initial Code
*
***************************************************************************************/
exports.dlte_genMasterApi = (get_sql_lst) => {
    var QRY_TO_EXEC = get_sql_lst;
  return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
}

/**************************************************************************************
* Controller     : get_UsrGndrLstMdl
* Parameters     : user, clnt_
* Description    :  get list of all Gender (For dropdowns/lists)
* SNo  *    Date    * Developer Name   *   Comment
* 1    * 05/04/2022 * SCRIPT DENERATED   * Initial Code
*
***************************************************************************************/
exports.get_UsrGndrLstMdl = (user, clnt_id) => {
    var QRY_TO_EXEC = `SELECT    gndr_id  , gndr_nm  , gndr_cd
                      FROM usr_gndr_lst_t 
                      WHERE  a_in = 1
                              AND  coalesce(clnt_id,0)=${clnt_id || 0}  
                             
                     ORDER BY    gndr_nm  , gndr_cd;`
  return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
}
/**************************************************************************************
* Controller     : get_UsrGndrMdl
* Parameters     : user, clnt_
* Description    : get details of all Gender (Master data management)
* Change History :
* 24/06/2022    -  SCRIPT GENERATED  - Initial Function
*
***************************************************************************************/
exports.get_UsrGndrMdl = (user, clnt_id) => {
      var QRY_TO_EXEC = `SELECT ROW_NUMBER() OVER ( ORDER BY    s.gndr_nm  , s.gndr_cd) sno
                            ,s.gndr_id,s.gndr_nm,s.gndr_cd
                            ,DATE_FORMAT(s.i_ts,'%d-%m-%Y %H:%i') as i_ts,DATE_FORMAT(s.u_ts,'%d-%m-%Y %H:%i') as u_ts
                            ,CASE WHEN us.lst_nm IS NULL THEN us.fst_nm
                                WHEN TRIM(us.lst_nm)='' THEN us.fst_nm
                                ELSE CONCAT(us.fst_nm,' ',us.lst_nm) END as crte_usr_nm
                            ,CASE WHEN us2.lst_nm IS NULL THEN us2.fst_nm
                                WHEN TRIM(us2.lst_nm)='' THEN us2.fst_nm
                                ELSE CONCAT(us2.fst_nm,' ',us2.lst_nm) END as updte_usr_nm
                        FROM usr_gndr_lst_t s
                                LEFT JOIN usr_lst_t us on us.usr_id=s.crte_usr_id 
                                LEFT JOIN usr_lst_t us2 on s.updte_usr_id=us2.usr_id
                        WHERE  s.a_in = 1
                                AND  coalesce(s.clnt_id,0)=${clnt_id || 0} 
                        ORDER BY    s.gndr_nm  , s.gndr_cd;`
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
}

/**************************************************************************************
* Controller     : insrt_UsrGndrMdl
* Parameters     : data,user, clnt_
* Description    : Add new  gender
* Change History : 
* 24/06/2022    -  SCRIPT GENERATED  - Initial Function
*
***************************************************************************************/
exports.insrt_UsrGndrMdl = function (data,req_user, clnt_id) {
    var QRY_TO_EXEC = `INSERT INTO usr_gndr_lst_t( gndr_nm, gndr_cd,clnt_id,crte_usr_id,a_in,i_ts) 
                       VALUES(${data.gndr_nm},${data.gndr_cd}
                       ,${clnt_id},${req_user.usr_id},1,CURRENT_TIMESTAMP())`;
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};

/**************************************************************************************
* Controller     : updte_UsrGndrMdl
* Parameters     : data,user, clnt_
* Description    : Update existing  gender
* Change History :
* 24/06/2022    -  SCRIPT GENERATED  - Initial Function
*
***************************************************************************************/
exports.updte_UsrGndrMdl = function (data, params ,req_user,clnt_id) {

    var QRY_TO_EXEC = `UPDATE usr_gndr_lst_t 
                        SET   gndr_nm      =   ${data.gndr_nm}
                              , gndr_cd      =   ${data.gndr_cd}
                              , u_ts    = CURRENT_TIMESTAMP() 
                              , updte_usr_id=${req_user.usr_id}
                        WHERE  gndr_id = ${params.gndr_id}   
                            AND  coalesce(clnt_id,0)=${clnt_id || 0}  
                           
                            AND a_in=1
                        LIMIT 1`;
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};

/**************************************************************************************
* Controller     : dlte_UsrGndrMdl
* Parameters     : req,res
* Description    : Delete existing  gender
* Change History :
* 24/06/2022    -  SCRIPT GENERATED  - Initial Function
*
***************************************************************************************/
exports.dlte_UsrGndrMdl = function (data, req_user,clnt_id) {

    var QRY_TO_EXEC =  `SELECT E.etry_tble_nm ,C.*
                        FROM cfg_db_etry_lst_t E
                            JOIN cfg_db_etry_clmn_lst_t C ON E.etry_id =C.entry_id
                        WHERE E.hndlr_tx ='db-data-types'
                        ORDER BY C.sqnce_id`;
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};


/**************************************************************************************
* Controller     : get_EntryDtlsMdl
* Parameters     : req,res
* Description    : Delete existing  gender
* Change History :
* 24/06/2022    -  SCRIPT GENERATED  - Initial Function
*
***************************************************************************************/
exports.get_EntryDtlsMdl = function (data, req_user,clnt_id) {

    var QRY_TO_EXEC =  `SELECT E.etry_tble_nm ,C.*
                        FROM cfg_db_etry_lst_t E
                            JOIN cfg_db_etry_clmn_lst_t C ON E.etry_id =C.entry_id
                        WHERE E.hndlr_tx ='db-data-types'
                        ORDER BY C.sqnce_id`;
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};
