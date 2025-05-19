
var df = require(appRoot + '/utils/dflower.utils');
var sqldb = require(appRoot + '/config/db.config');
var cntxtDtls = df.getModuleMetaData(__dirname, __filename);
var dbutil = require(appRoot + '/utils/db.utils');

audit_table_lst = [];


/*****************************************************************************
* Function      : getAdtTableLst_M
* Description   : 
* Arguments     : callback function
******************************************************************************/
exports.getAdtTableLst_M = function () {
    var QRY_TO_EXEC = `select * from tbl_lst_t where adt_in = 1; `;
    // dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls, null, function (err, results) {
    //     audit_table_lst = results;
    //     console.log(audit_table_lst.length)
    //     return;
    // });
};