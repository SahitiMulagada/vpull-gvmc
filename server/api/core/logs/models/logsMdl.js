const { group } = require("console");

var sqldb = require(appRoot + '/config/db.config');
var dbutil = require(appRoot + '/utils/db.utils');
var df = require(appRoot + '/utils/dflower.utils');
var cntxtDtls = df.getModuleMetaData(__dirname, __filename);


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
                         FROM db_type_lst_t 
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
                         FROM db_dbms_lst_t 
                         WHERE a_in=1`;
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
      var QRY_TO_EXEC = `SELECT db_id,db_nm,D.db_type_id,DT.db_type_nm,D.hndlr_tx,D.dbms_id, RT.dbms_nm,hst_nm,prt_nu
                        ,usr_nm,'xxx' as pwd_tx,mn_pl_ct,mx_pl_ct,pl_incmt_size_ct
                         FROM db_lst_t D
                              JOIN db_dbms_lst_t RT ON RT.dbms_id=D.dbms_id
                              JOIN db_type_lst_t DT ON DT.db_type_id=D.db_type_id
                         WHERE D.a_in=1
                        ORDER BY sqnce_id`;
      // console.log(QRY_TO_EXEC)
      return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};

