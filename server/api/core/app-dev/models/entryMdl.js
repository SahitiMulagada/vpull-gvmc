var df = require(appRoot + '/utils/dflower.utils');
var sqldb = require(appRoot + '/config/db.config');
var cntxtDtls = df.getModuleMetaData(__dirname, __filename);
let attachmentUtils = require(appRoot + '/utils/attachment.utils');

var dbutil = require(appRoot + '/utils/db.utils');

/*****************************************************************************
* Function      : getappsLstMdl
* Description   : 
* Arguments     : callback function
******************************************************************************/
exports.getappsLstMdl = function (id,clnt_id) {
    var QRY_TO_EXEC = `SELECT * FROM app_lst_t where cmpnt_id=${id} and clnt_id=${clnt_id}  ORDER by app_id;`;
    // console.log(QRY_TO_EXEC);
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};

/*****************************************************************************
* Function      : getappctgryLstMdl
* Description   : 
* Arguments     : callback function
******************************************************************************/
exports.getappctgryLstMdl = function () {
    var QRY_TO_EXEC = `SELECT * FROM app_ctgry_lst_t  where a_in=1 ORDER BY app_ctgry_nm`;
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};


/*****************************************************************************
* Function      : getappDtlsMdl
* Description   : 
* Arguments     : callback function
******************************************************************************/
exports.getappDtlsMdl = function (url,clnt_id) {
    var QRY_TO_EXEC = `SELECT a.*,c.app_ctgry_nm FROM app_lst_t as a
    JOIN app_ctgry_lst_t as c on c.app_ctgry_id=a.app_ctgry_id where app_url_tx LIKE ${url} and clnt_id=${clnt_id} `;
    // console.log(QRY_TO_EXEC)
    return dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls);
};