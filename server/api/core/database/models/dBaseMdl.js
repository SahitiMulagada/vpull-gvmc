const { group } = require("console");

var sqldb = require(appRoot + '/config/db.config');
var dbutil = require(appRoot + '/utils/db.utils');
var df = require(appRoot + '/utils/dflower.utils');
var cntxtDtls = df.getModuleMetaData(__dirname, __filename);


/*****************************************************************************
* Function      : get_DbHostsMdl
* Description   : 
* Arguments     : callback function
* Change History :
* 06/12/2022   - Sunil Mulagada - Initial Function
*
******************************************************************************/
exports.get_DbHostsMdl = function (user, data) {
      var QRY_TO_EXEC = `SELECT db_type_id,db_type_nm
                         FROM cfg_db_type_lst_t 
                         WHERE a_in=1`;
      // console.log(QRY_TO_EXEC)
      return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};
/*****************************************************************************
* Function      : get_DbTypeMdl
* Description   : 
* Arguments     : callback function
* Change History :
* 06/12/2022   - Sunil Mulagada - Initial Function
*
******************************************************************************/
exports.get_DbTypeMdl = function (user, data) {
      var QRY_TO_EXEC = `SELECT db_type_id,db_type_nm
                         FROM cfg_db_type_lst_t 
                         WHERE a_in=1`;
      // console.log(QRY_TO_EXEC)
      return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};


/*****************************************************************************
* Function      : get_RdbmsTypeMdl
* Description   : 
* Arguments     : callback function
* Change History :
* 06/12/2022   - Sunil Mulagada - Initial Function
*
******************************************************************************/
exports.get_RdbmsTypeMdl = function (user, data) {
      var QRY_TO_EXEC = `SELECT dbms_id,dbms_nm
                         FROM cfg_db_dbms_lst_t 
                         WHERE a_in=1`;
      // var QRY_TO_EXEC = `UPDATE cfg_db_dbms_lst_t SET dbms_nm="MS SQL--",u_ts=current_timestamp() WHERE dbms_id=3 AND a_in=1`;
      // console.log(QRY_TO_EXEC)
      return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};


/*****************************************************************************
* Function      : get_DBCnctrLstMdl
* Description   : 
* Arguments     : callback function
* Change History :
* 06/12/2022   - Sunil Mulagada - Initial Function
*
******************************************************************************/
exports.get_DBCnctrLstMdl = function (user, data) {
      var QRY_TO_EXEC = `SELECT D.db_id,D.db_nm,D.db_type_id,DT.db_type_nm,D.hndlr_tx,D.dbms_id, P.pl_nm,D.db_nm ,H.hst_nm,H.ip1_tx ,prt_nu,P.hndlr_tx
                              ,usr_nm,P.pwd_tx as pwd_tx,mn_pl_ct,mx_pl_ct,pl_incmt_size_ct
                         FROM cfg_db_lst_t D
                         JOIN cfg_hst_lst_t H ON D.hst_id = H.hst_id
                              JOIN cfg_db_dbms_lst_t RT ON RT.dbms_id=D.dbms_id
                              JOIN cfg_db_type_lst_t DT ON DT.db_type_id=D.db_type_id
                              JOIN db_pl_lst_t P ON D.db_id=P.db_id
                         WHERE D.a_in=1 AND P.a_in=1 AND RT.a_in=1
                        ORDER BY P.sqnce_id`;
      // console.log(QRY_TO_EXEC)
      return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};

/*****************************************************************************
* Function      : get_DBSrceListMdl
* Description   : 
* Arguments     : callback function
* Change History :
* 06/12/2022   - Sunil Mulagada - Initial Function
*
******************************************************************************/
exports.get_DBSrceListMdl = function (user, data) {
      var QRY_TO_EXEC = `SELECT clm_srce_id,clm_srce_nm
                         FROM db_etry_clm_srce_lst_t 
                         WHERE  a_in=1
                         ORDER BY sqnce_id`;
      // console.log(QRY_TO_EXEC)
      return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};
