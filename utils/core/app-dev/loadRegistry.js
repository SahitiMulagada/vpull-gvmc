var genClientLoadMdl = require(appRoot + '/server/api/core/app-dev/models/genClientLoadMdl');
var ldClientsUtils = require(appRoot + '/utils/core/app-dev/loadClients');
var ldEntitiesUtils = require(appRoot + '/utils/core/app-dev/loadEntities');

var ldGridsUtils = require(appRoot + '/utils/core/app-dev/loadGrids');
var ldPermsUtils = require(appRoot + '/utils/core/app-dev/loadPerms');
var ldQFormsUtils = require(appRoot + '/utils/core/app-dev/loadQForms');
var ldScreensUtils = require(appRoot + '/utils/core/app-dev/loadScreens');
exports.load_Registry = function () {
    var fnm = "load_Registry";
    return new Promise((resolve, reject) => {
        console.log("In load_Registry")
        let pms1 = ldClientsUtils.load_All_Clients();
        let pms2 = ldEntitiesUtils.load_All_Entries();
        let pms3 = ldPermsUtils.load_All_Permissions();
        let pms4 = ldGridsUtils.load_All_Grids();
        let pms5 = ldQFormsUtils.load_All_QForms();
        let pms6 = ldScreensUtils.load_All_Screens();

        Promise.all([pms1]).then((prm_all_res) => {
            resolve("****************** Registery loaded ******************** ");   
        }).catch((prm_all_err)=>{
            reject();
        })
    })


}
