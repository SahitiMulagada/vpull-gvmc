var log         = require(appRoot+'/utils/logmessages');
var std         = require(appRoot+'/utils/standardMessages');var df = require(appRoot + '/utils/dflower.utils');  var jsonUtils = require(appRoot + '/utils/json.utils');
var sqldb = require(appRoot + '/config/db.config');
var cntxtDtls = df.getModuleMetaData(__dirname, __filename);
var dbutil = require(appRoot + '/utils/db.utils');
// Model Inclusions
var evntMdl = require('../server/api/modules/admin/models/eventMdl');

/**************************************************************************************
* Controller     : event handler
* Parameters     : 
* Description    : 
* Change History :
* 28/05/2018    - Srujana M - Initial Function
*
***************************************************************************************/
exports.storeEventData = function (mdle,actn,usr,insrtid) {
   var evntData = {
       'evnt_mdle_id': mdle,
       'evnt_actn_id': actn,
       'usr_id': usr,
       'mdle_ky': insrtid
   }
   evntMdl.evntStreMdl(evntData);
}