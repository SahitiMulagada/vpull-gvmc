var df = require(appRoot + '/utils/dflower.utils');
var sqldb = require(appRoot + '/config/db.config');
var cntxtDtls = df.getModuleMetaData(__dirname, __filename);
var dbutil = require(appRoot + '/utils/db.utils');



/*****************************************************************************
* Function      : getLocalTablesMdl
* Description   : 
* Arguments     : callback function
******************************************************************************/
exports.getLocalTablesMdl = function (user) {
    console.log(" In getLocalTablesMdl",100,user)
   // console.log(user)
    var QRY_TO_EXEC = `SELECT tble_id,tble_nm,ttl_ct
                            ,sql_tx,T.hndlr_tx,T.db_id,D.hndlr_tx as db_hndlr_tx,dscn_tx
                            ,DATE_FORMAT(CURRENT_TIMESTAMP,'%d-%m-%Y %H:%i') as load_ts,T.dscn_tx
                    FROM cfg_db_lcl_tble_lst_t T 
                    JOIN cfg_db_lst_t D ON T.db_id=D.db_id`;
    
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};

/*****************************************************************************
* Function      : execSelectMdl
* Description   : 
* Arguments     : callback function
******************************************************************************/
exports.execSelectMdl = function (sql) {
    console.log(" execSelectMdl")
    console.log(sql)
    var QRY_TO_EXEC = sql;
    
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};
