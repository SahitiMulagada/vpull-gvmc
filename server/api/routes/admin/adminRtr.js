var adminRtr = require('express').Router();
// var OrgnCtrl = require('../../modules/admin/controllers/OrgnCtrl');
var SteCtrl = require('../../modules/admin/controllers/statesCtrl')
var DstrtCtrl = require('../../modules/admin/controllers/districtsCtrl')
var AdmMndlCtrl = require('../../modules/admin/controllers/AdmMndlCtrl');
var ULBCtrl = require('../../modules/admin/controllers/ULBsCtrl');
var WardsCtrl = require('../../modules/admin/controllers/wardsCtrl');
var AdmHbtnCtrl = require('../../modules/admin/controllers/AdmHbtnCtrl');
var sprtctgryCtrl = require('../../modules/admin/controllers/sprtctgryCtrl')
// var MicroCtrl = require('../../modules/admin/controllers/micropocketCtrl');
// var GatesTypeCtrl = require('../../modules/admin/controllers/gateTypesCtrl');
// var GatesCtrl = require('../../modules/admin/controllers/gatesCtrl');
// var HousesCtrl = require('../../modules/admin/controllers/housesCtrl');
// var HouseStsCtrl = require('../../modules/admin/controllers/houseStatusCtrl');
// var HouseCntctsCtrl = require('../../modules/admin/controllers/houseContactCtrl');
// var HouseTypeCtrl = require('../../modules/admin/controllers/houseTypeCtrl');
var StreetsCtrl = require('../../modules/admin/controllers/streetsCtrl');
var RdCtrl = require(appRoot + '/server/api/modules/admin/controllers/RdCtrl');
var RdTypeCtrl = require(appRoot + '/server/api/modules/admin/controllers/RdTypeCtrl');
var RdCtrl = require('../../modules/admin/controllers/RdCtrl');
var RdTrnsrCtrl = require('../../modules/admin/controllers/RdTrnsrCtrl');
var AdmGpCtrl = require('../../modules/admin/controllers/AdmGpCtrl');
// var clctnAreaCtrl = require('../../modules/collection_areas/controllers/clctnAreaCtrl');
//var clctnCtrl = require('../../modules/collection/controllers/clctnCtrl');
var adminCtrl = require('../../modules/admin/controllers/adminCtrl');
var checkUser = require('../../modules/auth/validators/accessCtrl');
var umCtrl = require('../../modules/um/controllers/UserManagementCtrl');
var PrflCtrl = require('../../modules/admin/controllers/profileCtrl');
var emplyeDtlsCtrl = require('../../modules/admin/controllers/emplyeDtlsCtrl');
var bankbranchCtrl = require('../../modules/admin/controllers/bankbranchCtrl');
var GndrLstCntrl = require('../../modules/admin/controllers/GndrLstCntrl');
var bankCtrl = require('../../modules/admin/controllers/bankCtrl');
var GenVndrStsCtrl = require('../../modules/admin/controllers/GenVndrStsCtrl');
var GenVndrClsCtrl = require('../../modules/admin/controllers/GenVndrClsCtrl');
var GenVndrCtgryCtrl = require('../../modules/admin/controllers/GenVndrCtgryCtrl');
var GenVndrPlntTypeCtrl = require('../../modules/admin/controllers/GenVndrPlntTypeCtrl');
var GenVndrPlntCtrl = require('../../modules/admin/controllers/GenVndrPlntCtrl');
var grantCtrl = require('../../modules/admin/controllers/grantCtrl');
var GrntCtgryCtrl = require('../../modules/admin/controllers/GrntCtgryCtrl');
var GrntCtgryAcntHdsCtrl = require('../../modules/admin/controllers/GrntCtgryAcntHdsCtrl');
var BldngFlrTypeCtrl = require('../../modules/admin/controllers/BldngFlrTypeCtrl');
var RdCdTypeCtrl = require('../../modules/admin/controllers/RdCdTypeCtrl');
var BldngSlbTypeCtrl = require('../../modules/admin/controllers/BldngSlbTypeCtrl');
var BrdgeTypeCtrl = require('../../modules/admin/controllers/BrdgeTypeCtrl');
var BrdgePrsTypeCtrl = require('../../modules/admin/controllers/BrdgePrsTypeCtrl');
var BrdgeFndtnTypeCtrl = require('../../modules/admin/controllers/BrdgeFndtnTypeCtrl');
var BldngTypeCtrl = require('../../modules/admin/controllers/BldngTypeCtrl');
var TndrAgrmtTypeCtrl = require('../../modules/admin/controllers/TndrAgrmtTypeCtrl');
var TndrTypeCtrl = require('../../modules/admin/controllers/TndrTypeCtrl');
var RdOwnrCtrl = require('../../modules/admin/controllers/RdOwnrCtrl');
var AdmDvsnCtrl = require('../../modules/admin/controllers/AdmDvsnCtrl');
var AdmSbDvsnCtrl = require('../../modules/admin/controllers/AdmSbDvsnCtrl');
var AdmRgnCtrl = require('../../modules/admin/controllers/AdmRgnCtrl');
var AdmAsmblyCtrl = require('../../modules/admin/controllers/AdmAsmblyCtrl');
var AdmPrlmntCtrl = require('../../modules/admin/controllers/AdmPrlmntCtrl');
var DcmtPrcsLstCtrl = require('../../modules/admin/controllers/DcmtPrcsLstCtrl');
var worklistCtrl = require('../../modules/admin/controllers/worklistCtrl');
var wrkStgsMpngCtrl = require('../../modules/admin/controllers/wrkStgsMpngCtrl');
var UsrRleCtrl = require('../../modules/admin/controllers/UsrRleCtrl');
var ErpAcntHdCtrl = require('../../modules/admin/controllers/ErpAcntHdCtrl');
var AccountGroupCtrl = require('../../modules/admin/controllers/AccountGroupCtrl');
var AccountSubHeadsCtrl = require('../../modules/admin/controllers/AccountSubHeadsCtrl');
var ErpAcntTypeCtrl = require('../../modules/admin/controllers/ErpAcntTypeCtrl');
var svmCtrl = require('../../modules/admin/controllers/sachivalayamCtrl');
var wrkfndCtrl = require('../../modules/admin/controllers/workfundCtrl');
var wrdctrl = require('../../modules/admin/controllers/adminWardCtrl');
var wrkCtgryCtrl = require('../../modules/admin/controllers/wrkcategoryCtrl');
var sbwrkCtgryCtrl = require('../../modules/admin/controllers/worksubcategoryCtrl');

var bnfcryCtrl = require('../../modules/admin/controllers/bnfcryCtrl');
var ContractorCtrl = require('../../modules/contractors/controllers/ContractorsCtrl');
var loanMstrCtrl = require('../../modules/loandisbursement/controllers/loanMstrCtrl');


/*** User Profile Related Routes ***/
adminRtr.put('/user/profile', checkUser.hasToken, PrflCtrl.updte_PrflDtlsCtrl);
adminRtr.post('/reset-password', checkUser.hasToken, PrflCtrl.change_passwordCtrl);
adminRtr.get('/work/milestone/stages/options/list/:wrk_ctgr_id', checkUser.hasToken, adminCtrl.getWrkStgOptnsLstCtrl);


//adminRtr.get('/states', adminCtrl.states_get);
//adminRtr.get('/cities', adminCtrl.cities_get);


// Routes for  : Gp lists (adm_gp_lst_t)
// --------------------------------------------------------------
//get details of all Gp lists
adminRtr.get('/wms/gp-lists', checkUser.hasToken, checkUser.vldSelect('adm_gp_lst_t'), AdmGpCtrl.get_AdmGpLstCtrl);
//get details of all Gp lists for master data management
adminRtr.get('/wms/gp-lists/master', checkUser.hasToken, checkUser.vldSelect('adm_gp_lst_t'), AdmGpCtrl.get_AdmGpCtrl);
//Add new  gp-list
adminRtr.post('/wms/gp-lists', checkUser.hasToken, checkUser.vldInsert('adm_gp_lst_t'), AdmGpCtrl.insrt_AdmGpCtrl);
//Update existing  gp-list
adminRtr.put('/wms/gp-lists/:id', checkUser.hasToken, checkUser.vldUpdate('adm_gp_lst_t'), AdmGpCtrl.updte_AdmGpCtrl);
//Delete existing  gp-list
adminRtr.delete('/wms/gp-lists/:id', checkUser.hasToken, checkUser.vldDelete('adm_gp_lst_t'), AdmGpCtrl.dlte_AdmGpCtrl);


adminRtr.get('/wms/gp-lists/:id', checkUser.hasToken, checkUser.vldSelect('adm_gp_lst_t'), AdmGpCtrl.get_GpLstCtrl);
adminRtr.get('/wms/habitations/:id', checkUser.hasToken, checkUser.vldSelect('adm_hbtn_lst_t '), AdmGpCtrl.get_hbtnLstCtrl);
adminRtr.get('/wms/svm/:id', checkUser.hasToken, checkUser.vldSelect('adm_hbtn_lst_t '), AdmGpCtrl.get_svmLstCtrl);
adminRtr.post('/wms/gp-list/mandals', checkUser.hasToken, checkUser.vldSelect('adm_hbtn_lst_t '), AdmGpCtrl.ongetGpListByManalsIdsCtrl);
adminRtr.get('/statewisedistricts/:id', checkUser.hasToken, checkUser.vldSelect('adm_gp_lst_t'), AdmGpCtrl.get_Admdist_ByStateCtrl);
/**** State ****/
adminRtr.get('/states', checkUser.hasToken, checkUser.vldSelect('adm_ste_lst_t'), SteCtrl.get_statesLstCtrl);
adminRtr.get('/states/master', checkUser.hasToken, checkUser.vldSelect('adm_ste_lst_t'), SteCtrl.get_statesCtrl);
adminRtr.put('/states/:id', checkUser.hasToken, checkUser.vldUpdate('adm_ste_lst_t'), SteCtrl.updte_statesCtrl);
adminRtr.post('/states', checkUser.hasToken, checkUser.vldInsert('adm_ste_lst_t'), SteCtrl.insrt_statesCtrl);
adminRtr.delete('/states/:id', checkUser.hasToken, checkUser.vldDelete('adm_ste_lst_t'), SteCtrl.dlte_statesCtrl);
//adminRtr.delete('/states/:id/disticts'   , checkUser.hasToken, checkUser.vldDelete('adm_ste_lst_t'), SteCtrl.dlte_statesCtrl);
/**** districts ****/
adminRtr.get('/districts', checkUser.hasToken, checkUser.vldSelect('adm_dstrt_lst_t'), DstrtCtrl.get_districtsLstCtrl);
adminRtr.get('/districts/master', checkUser.hasToken, checkUser.vldSelect('adm_dstrt_lst_t'), DstrtCtrl.get_districtsCtrl);
adminRtr.post('/districts', checkUser.hasToken, checkUser.vldInsert('adm_dstrt_lst_t'), DstrtCtrl.insrt_districtsCtrl);
adminRtr.put('/districts/:id', checkUser.hasToken, checkUser.vldUpdate('adm_dstrt_lst_t'), DstrtCtrl.updte_districtsCtrl);
adminRtr.delete('/districts/:id', checkUser.hasToken, checkUser.vldDelete('adm_dstrt_lst_t'), DstrtCtrl.dlte_districtsCtrl);
adminRtr.get('/districts/:stateid', checkUser.hasToken, checkUser.vldSelect('adm_dstrt_lst_t'), DstrtCtrl.getDistricsBySteIdCtrl);


// adminRtr.get('/getulbs/:dstrct_id', clctnAreaCtrl.get_ulbsbydstrctid);
adminRtr.get('/districts/:dstrct_id/ulbs', checkUser.hasToken, DstrtCtrl.get_ulbsBydstrctidCtrl);
// adminRtr.get('/ulbs/:ulb_id/districts', checkUser.hasToken, checkUser.vldSelect('adm_dstrt_lst_t'), DstrtCtrl.get_districtsByUlbId);
//get details of all Clusters
adminRtr.get('/wms/cluster-lists/:id', checkUser.hasToken, checkUser.vldSelect('adm_gp_lst_t'), AdmGpCtrl.get_AdmClstCtrl);
adminRtr.get('/wms/:clstr_id/gp-lists', checkUser.hasToken, checkUser.vldSelect('adm_gp_lst_t'), AdmGpCtrl.get_AdmClstGpsCtrl);

/****************************************************************
					DB Routes (Generated 22/11/2022)
*****************************************************************/

// Routes for  : Mandals (adm_mndl_lst_t)
// --------------------------------------------------------------
//get details of all Mandals/mandal for dropdowns
adminRtr.get('/mandals', checkUser.hasToken, checkUser.vldSelect('adm_mndl_lst_t'), AdmMndlCtrl.get_AdmMndlLstCtrl);
//get details of all Mandals/mandal for master data management
adminRtr.get('/mandals/master', checkUser.hasToken, checkUser.vldSelect('adm_mndl_lst_t'), AdmMndlCtrl.get_AdmMndlCtrl);
//Add new  /admin/mandals
adminRtr.post('/mandals', checkUser.hasToken, checkUser.vldInsert('adm_mndl_lst_t'), AdmMndlCtrl.insrt_AdmMndlCtrl);
//Update existing  /admin/mandals
adminRtr.put('/mandals/:id', checkUser.hasToken, checkUser.vldUpdate('adm_mndl_lst_t'), AdmMndlCtrl.updte_AdmMndlCtrl);
//Delete existing  /admin/mandals
adminRtr.delete('/mandals/:id', checkUser.hasToken, checkUser.vldDelete('adm_mndl_lst_t'), AdmMndlCtrl.dlte_AdmMndlCtrl);

//get list of  Mandals/mandal by State (Master data management)
adminRtr.get('state/:ste_id', checkUser.hasToken, checkUser.vldSelect('adm_mndl_lst_t'), AdmMndlCtrl.get_AdmMndl_ByAdmSteCtrl);

//get list of  Mandals/mandal by District (Master data management)
adminRtr.get('/mandals/:dstrt_id', checkUser.hasToken, checkUser.vldSelect('adm_mndl_lst_t'), AdmMndlCtrl.get_AdmMndl_ByAdmDstrtCtrl);
adminRtr.get('/districts/:ste_id', checkUser.hasToken, checkUser.vldSelect('adm_mndl_lst_t'), AdmMndlCtrl.get_Admdist_ByStateCtrl);
adminRtr.get('/districtwisemandals/:dstrt_id', checkUser.hasToken, checkUser.vldSelect('adm_mndl_lst_t'), AdmMndlCtrl.get_AdmMndl_ByAdmDstrtCtrl);
adminRtr.get('/districtsbystate/:ste_id', checkUser.hasToken, checkUser.vldSelect('adm_mndl_lst_t'), AdmMndlCtrl.get_Admdist_ByStateCtrl);

adminRtr.get('/get/funds', checkUser.hasToken, checkUser.vldSelect('adm_mndl_lst_t'), AdmMndlCtrl.getfundslstCtrl);


adminRtr.get('/mandals/get/gpLst/:id', checkUser.hasToken, checkUser.vldSelect('adm_mndl_lst_t'), AdmMndlCtrl.get_AdmMndl_ByAdmGpLstCtrl);
adminRtr.get('/mandals/get/svmLst/:id', checkUser.hasToken, checkUser.vldSelect('adm_mndl_lst_t'), AdmMndlCtrl.get_AdmMndl_ByAdmSvmLstCtrl);

adminRtr.post('/mandals/districts', checkUser.hasToken, checkUser.vldSelect('adm_mndl_lst_t'), AdmMndlCtrl.ongetMandalsByDistrictsIdsCtrl);

/* get mandals with district id */
// adminRtr.get('/mandals/:dstrct_id',checkUser.hasToken, checkUser.vldSelect('mndl_lst_t'), AdmMndlCtrl.get_MndlsCtrl)

/**** Streets ****/
adminRtr.get('/streets', checkUser.hasToken, checkUser.vldSelect('streets'), StreetsCtrl.get_streetsCtrl);
adminRtr.post('/streets', checkUser.hasToken, checkUser.vldInsert('streets'), StreetsCtrl.insrt_streetsCtrl);
adminRtr.put('/streets/:id', checkUser.hasToken, checkUser.vldUpdate('streets'), StreetsCtrl.updte_streetsCtrl);
adminRtr.delete('/streets/:id', checkUser.hasToken, checkUser.vldDelete('streets'), StreetsCtrl.dlte_streetsCtrl);

/**** ulbs ****/
adminRtr.get('/ulbs', checkUser.hasToken, checkUser.vldSelect('ulbs'), ULBCtrl.get_ulbsCtrl);
adminRtr.post('/ulbs', checkUser.hasToken, checkUser.vldInsert('ulbs'), ULBCtrl.insrt_ulbsCtrl);
adminRtr.put('/ulbs/:id', checkUser.hasToken, checkUser.vldUpdate('ulbs'), ULBCtrl.updte_ulbsCtrl);
adminRtr.delete('/ulbs/:id', checkUser.hasToken, checkUser.vldDelete('ulbs'), ULBCtrl.dlte_ulbsCtrl);


adminRtr.post('/ulbs/mandals', checkUser.hasToken, checkUser.vldInsert('ulbs'), AdmMndlCtrl.getMandlsOrUlbsByDistrictIdCtrl);



// grama panchayaties
// adminRtr.get('/gp/:mndl_id',checkUser.hasToken, checkUser.vldSelect('mndl_lst_t'), MndlCtrl.get_GramPnchtCtrl)


// habitations
// adminRtr.get('/habitations/:gp_id',checkUser.hasToken, checkUser.vldSelect('mndl_lst_t'), MndlCtrl.get_HbtnCtrl)


/**** wards ****/
adminRtr.get('/wards', checkUser.hasToken, checkUser.vldSelect('wards'), WardsCtrl.get_wardsCtrl);
adminRtr.post('/wards', checkUser.hasToken, checkUser.vldInsert('wards'), WardsCtrl.insrt_wardsCtrl);
adminRtr.put('/wards/:id', checkUser.hasToken, checkUser.vldUpdate('wards'), WardsCtrl.updte_wardsCtrl);
adminRtr.delete('/wards/:id', checkUser.hasToken, checkUser.vldDelete('wards'), WardsCtrl.dlte_wardsCtrl);

/** get ward by ulb_id **/
adminRtr.get('/wrd/:ulb_id', checkUser.hasToken, checkUser.vldInsert('wards'), WardsCtrl.getWardLstbyulbIDCtrl);

adminRtr.post('/wrd/ulb/details', checkUser.hasToken, checkUser.vldInsert('wards'), WardsCtrl.getWardLstbyUserMandlDetailsCtrl);





adminRtr.get('/wards/:id/micropockets', checkUser.hasToken, checkUser.vldSelect('micropockets'), WardsCtrl.get_micropocketsByWardCtrl);


adminRtr.get('/ulb/:id/wards', checkUser.hasToken, checkUser.vldSelect('wards'), ULBCtrl.get_wardsByUlbCtrl); // get wards by ulb id


// Routes for  : Roads (rd_lst_t)
// --------------------------------------------------------------
//get details of all Roads
adminRtr.get('/wms/roads', checkUser.hasToken, checkUser.vldSelect('rd_lst_t'), RdCtrl.get_RdLstCtrl);
//get details of all Roads for master data management
adminRtr.get('/wms/roads/master', checkUser.hasToken, checkUser.vldSelect('rd_lst_t'), RdCtrl.get_RdCtrl);
//Add new  Road
adminRtr.post('/wms/roads', checkUser.hasToken, checkUser.vldInsert('rd_lst_t'), RdCtrl.insrt_RdCtrl);
//Update existing  Road
adminRtr.put('/wms/roads/:id', checkUser.hasToken, checkUser.vldUpdate('rd_lst_t'), RdCtrl.updte_RdCtrl);
//Delete existing  Road
adminRtr.delete('/wms/roads/:id', checkUser.hasToken, checkUser.vldDelete('rd_lst_t'), RdCtrl.dlte_RdCtrl);

//get list of  Roads by Districts (Master data management)
adminRtr.get('/admin/districts,/:dstrt_id/wms/roads', checkUser.hasToken, checkUser.vldSelect('rd_lst_t'), RdCtrl.get_Rd_ByAdmDstrtCtrl);

//get list of  Roads by Mandals (Master data management)
adminRtr.get('/admin/mandals/:mndl_id/wms/roads', checkUser.hasToken, checkUser.vldSelect('rd_lst_t'), RdCtrl.get_Rd_ByAdmMndlCtrl);

//get list of  Roads by Road types (Master data management)
adminRtr.get('/wms/road-types/:rd_type_id/wms/roads', checkUser.hasToken, checkUser.vldSelect('rd_lst_t'), RdCtrl.get_Rd_ByRdTypeCtrl);


// Routes for  : Road types (rd_type_lst_t)
// --------------------------------------------------------------
//get details of all Road types
adminRtr.get('/wms/road-types', checkUser.hasToken, checkUser.vldSelect('rd_type_lst_t'), RdTypeCtrl.get_RdTypeLstCtrl);
//get details of all Road types for master data management
adminRtr.get('/wms/road-types/master', checkUser.hasToken, checkUser.vldSelect('rd_type_lst_t'), RdTypeCtrl.get_RdTypeCtrl);
//Add new  road types
adminRtr.post('/wms/road-types', checkUser.hasToken, checkUser.vldInsert('rd_type_lst_t'), RdTypeCtrl.insrt_RdTypeCtrl);
//Update existing  road types
adminRtr.put('/wms/road-types/:id', checkUser.hasToken, checkUser.vldUpdate('rd_type_lst_t'), RdTypeCtrl.updte_RdTypeCtrl);
//Delete existing  road types
adminRtr.delete('/wms/road-types/:id', checkUser.hasToken, checkUser.vldDelete('rd_type_lst_t'), RdTypeCtrl.dlte_RdTypeCtrl);


adminRtr.get("/audit/users", checkUser.hasToken, checkUser.vldSelect('auditUsers'), umCtrl.getUsrsAdt);
adminRtr.get("/user/audit/:dt", checkUser.hasToken, checkUser.vldSelect('auditUsers'), umCtrl.getUsrAdt);

// adminRtr.get("/getOrgnsLst", adminCtrl.getOrgnsLst); 

adminRtr.get('/users/dashboard/counts', checkUser.hasToken, checkUser.vldSelect('usr_lst_t'), adminCtrl.totUsrsCnt_get);
// adminRtr.get('/logged-in/user-detail', checkUser.hasToken, checkUser.vldSelect('auditUsers'), adminCtrl.lgdUsrDtls_get);
// adminRtr.get('/acl/user-access/:usrid', checkUser.hasToken, umCtrl.userUrlAccess_get);


adminRtr.get('/user/apps-list/:cmpid', checkUser.hasToken, checkUser.vldSelect('applications'), umCtrl.userappsLst_get);

/**** User Menus ****/
adminRtr.post('/user/wards', checkUser.hasToken, checkUser.vldSelect('userWards'), umCtrl.userwrds_get);

/**** Designations ****/
// adminRtr.get('/users/designations', checkUser.hasToken, umCtrl.UsrsWthDsgns_get);

/**** Heirarchy ****/
adminRtr.post('/heirarchy/level', checkUser.hasToken, checkUser.vldSelect('userWards'), umCtrl.updHirchy_post);

// Routes for  : Contractor Status (gen_vndr_sts_lst_t)
// --------------------------------------------------------------
//get details of all Contractor Status
adminRtr.get('/contractor/status', checkUser.hasToken, checkUser.vldSelect('gen_vndr_sts_lst_t'), GenVndrStsCtrl.get_GenVndrStsLstCtrl);
//get details of all Contractor Status for master data management
adminRtr.get('/contractor/status/master', checkUser.hasToken, checkUser.vldSelect('gen_vndr_sts_lst_t'), GenVndrStsCtrl.get_GenVndrStsCtrl);
//Add new  contractor status
adminRtr.post('/contractor/status', checkUser.hasToken, checkUser.vldInsert('gen_vndr_sts_lst_t'), GenVndrStsCtrl.insrt_GenVndrStsCtrl);
//Update existing  contractor status
adminRtr.put('/contractor/status/:id', checkUser.hasToken, checkUser.vldUpdate('gen_vndr_sts_lst_t'), GenVndrStsCtrl.updte_GenVndrStsCtrl);
//Delete existing  contractor status
adminRtr.delete('/contractor/status/:id', checkUser.hasToken, checkUser.vldDelete('gen_vndr_sts_lst_t'), GenVndrStsCtrl.dlte_GenVndrStsCtrl);

/****************************************************************
					DB Routes (Generated 11/11/2022)
*****************************************************************/

// Routes for  : Contractor classes (gen_vndr_cls_lst_t)
// --------------------------------------------------------------
//get details of all Contractor classes
adminRtr.get('/contractor/contractor-class', checkUser.hasToken, checkUser.vldSelect('gen_vndr_cls_lst_t'), GenVndrClsCtrl.get_GenVndrClsLstCtrl);
//get details of all Contractor classes for master data management
adminRtr.get('/contractor/contractor-class/master', checkUser.hasToken, checkUser.vldSelect('gen_vndr_cls_lst_t'), GenVndrClsCtrl.get_GenVndrClsCtrl);
//Add new  contractor class
adminRtr.post('/contractor/contractor-class', checkUser.hasToken, checkUser.vldInsert('gen_vndr_cls_lst_t'), GenVndrClsCtrl.insrt_GenVndrClsCtrl);
//Update existing  contractor class
adminRtr.put('/contractor/contractor-class/:id', checkUser.hasToken, checkUser.vldUpdate('gen_vndr_cls_lst_t'), GenVndrClsCtrl.updte_GenVndrClsCtrl);
//Delete existing  contractor class
adminRtr.delete('/contractor/contractor-class/:id', checkUser.hasToken, checkUser.vldDelete('gen_vndr_cls_lst_t'), GenVndrClsCtrl.dlte_GenVndrClsCtrl);



// Routes for  : Vendor Categories (gen_vndr_ctgry_lst_t)
// --------------------------------------------------------------
//get details of all Vendor Categories
adminRtr.get('/contractors/categories', checkUser.hasToken, checkUser.vldSelect('gen_vndr_ctgry_lst_t'), GenVndrCtgryCtrl.get_GenVndrCtgryLstCtrl);
//get details of all Vendor Categories for master data management
adminRtr.get('/contractors/categories/master', checkUser.hasToken, checkUser.vldSelect('gen_vndr_ctgry_lst_t'), GenVndrCtgryCtrl.get_GenVndrCtgryCtrl);
//Add new  vendor categories
adminRtr.post('/contractors/categories', checkUser.hasToken, checkUser.vldInsert('gen_vndr_ctgry_lst_t'), GenVndrCtgryCtrl.insrt_GenVndrCtgryCtrl);
//Update existing  vendor categories
adminRtr.put('/contractors/categories/:id', checkUser.hasToken, checkUser.vldUpdate('gen_vndr_ctgry_lst_t'), GenVndrCtgryCtrl.updte_GenVndrCtgryCtrl);
//Delete existing  vendor categories
adminRtr.delete('/contractors/categories/:id', checkUser.hasToken, checkUser.vldDelete('gen_vndr_ctgry_lst_t'), GenVndrCtgryCtrl.dlte_GenVndrCtgryCtrl);

// work management category dashboard
adminRtr.get('/category_dashboard/counts/:usr_id', checkUser.hasToken, emplyeDtlsCtrl.getHomeDashbrdCuntsCtrl);
/** Banks **/
adminRtr.get('/banks', checkUser.hasToken, checkUser.vldSelect('banks'), bankCtrl.getbnkCtrl);
adminRtr.post('/bank', checkUser.hasToken, checkUser.vldInsert('banks'), bankCtrl.addbnkCtrl);
adminRtr.put('/bank/:id', checkUser.hasToken, checkUser.vldUpdate('banks'), bankCtrl.updatebankCtrl);
adminRtr.delete('/banks/:id', checkUser.hasToken, checkUser.vldDelete('banks'), bankCtrl.deleteBankCtrl);

/** BankBranches **/
adminRtr.get('/banks/branch', checkUser.hasToken, checkUser.vldSelect('bank_branches'), bankbranchCtrl.getBnkBrnchLstCtrl);
adminRtr.post('/banks/branches', checkUser.hasToken, checkUser.vldInsert('bank_branches'), bankbranchCtrl.insrtBnkBrnchCtrl);
adminRtr.put('/bank/branches/:id', checkUser.hasToken, checkUser.vldUpdate('bank_branches'), bankbranchCtrl.updteBnkBrnchCtrl);
adminRtr.delete('/bank/branch/:id', checkUser.hasToken, checkUser.vldDelete('bank_branches'), bankbranchCtrl.dlteBnkBrnchCtrl);
adminRtr.get('/banks/districts', checkUser.hasToken, checkUser.vldSelect('bank_branches'), bankbranchCtrl.getBnkBrnchDstrtCtrl);


/** Gender List **/
adminRtr.get('/getgndrlst', checkUser.hasToken, checkUser.vldSelect('gender_list'), GndrLstCntrl.getGndrLst);
adminRtr.post('/gender/addgndr', checkUser.hasToken, checkUser.vldInsert('gender_list'), GndrLstCntrl.insrtGndrLstCntrl);
adminRtr.put('/gender/upgndr/:id', checkUser.hasToken, checkUser.vldUpdate('gender_list'), GndrLstCntrl.updteGndrCntrl);
adminRtr.delete('/gender/delgndr/:id', checkUser.hasToken, checkUser.vldDelete('gender_list'), GndrLstCntrl.dlteGndrCntrl);


// Routes for  : Contractor plant types (gen_vndr_plnt_type_lst_t)
// --------------------------------------------------------------
//get details of all Contractor plant types
adminRtr.get('/general/plant-types', checkUser.hasToken, checkUser.vldSelect('gen_vndr_plnt_type_lst_t'), GenVndrPlntTypeCtrl.get_GenVndrPlntTypeLstCtrl);
//get details of all Contractor plant types for master data management
adminRtr.get('/general/plant-types/master', checkUser.hasToken, checkUser.vldSelect('gen_vndr_plnt_type_lst_t'), GenVndrPlntTypeCtrl.get_GenVndrPlntTypeCtrl);
//Add new  contractor plant-types
adminRtr.post('/general/plant-types', checkUser.hasToken, checkUser.vldInsert('gen_vndr_plnt_type_lst_t'), GenVndrPlntTypeCtrl.insrt_GenVndrPlntTypeCtrl);
//Update existing  contractor plant-types
adminRtr.put('/general/plant-types/:id', checkUser.hasToken, checkUser.vldUpdate('gen_vndr_plnt_type_lst_t'), GenVndrPlntTypeCtrl.updte_GenVndrPlntTypeCtrl);
//Delete existing  contractor plant-types
adminRtr.delete('/general/plant-types/:id', checkUser.hasToken, checkUser.vldDelete('gen_vndr_plnt_type_lst_t'), GenVndrPlntTypeCtrl.dlte_GenVndrPlntTypeCtrl);

// Routes for  : Vendor Plants (gen_vndr_plnt_lst_t)
// --------------------------------------------------------------
//get details of all Vendor Plants
adminRtr.get('/contractors/plants', checkUser.hasToken, checkUser.vldSelect('gen_vndr_plnt_lst_t'), GenVndrPlntCtrl.get_GenVndrPlntLstCtrl);
//get details of all Vendor Plants for master data management
adminRtr.get('/contractors/plants/master', checkUser.hasToken, checkUser.vldSelect('gen_vndr_plnt_lst_t'), GenVndrPlntCtrl.get_GenVndrPlntCtrl);
//Add new  vendor plants
adminRtr.post('/contractors/plants', checkUser.hasToken, checkUser.vldInsert('gen_vndr_plnt_lst_t'), GenVndrPlntCtrl.insrt_GenVndrPlntCtrl);
//Update existing  vendor plants
adminRtr.put('/contractors/plants/:id', checkUser.hasToken, checkUser.vldUpdate('gen_vndr_plnt_lst_t'), GenVndrPlntCtrl.updte_GenVndrPlntCtrl);
//Delete existing  vendor plants
adminRtr.delete('/contractors/plants/:id', checkUser.hasToken, checkUser.vldDelete('gen_vndr_plnt_lst_t'), GenVndrPlntCtrl.dlte_GenVndrPlntCtrl);


adminRtr.get('/vendor/ids', checkUser.hasToken, GenVndrPlntCtrl.get_VndrIdsCtrl);
adminRtr.get('/vendor/plant-types', checkUser.hasToken, GenVndrPlntTypeCtrl.get_VndrPlntTypeCtrl);
adminRtr.get('/wms/road-owner/ids', checkUser.hasToken, checkUser.vldSelect('rd_ownr_lst_t'), RdCtrl.get_RdOwnrIdsCtrl);

adminRtr.post('/new/proposer', checkUser.hasToken, checkUser.vldSelect('wrk_prpsl_rprsd_by_lst_t'), RdTrnsrCtrl.insrt_PrpsrCtrl);

adminRtr.get('/road/ids', checkUser.hasToken, checkUser.vldSelect('rd_lst_t'), RdCtrl.get_RdIdsCtrl);
adminRtr.get('/road-transfer/proposers', checkUser.hasToken, checkUser.vldSelect('wrk_prpsl_rprsd_by_lst_t'), RdCtrl.get_RdTrnsfrPrprsCtrl);
adminRtr.get('/year/ids', checkUser.hasToken, checkUser.vldSelect('gen_fncl_yr_lst_t'), RdTrnsrCtrl.get_FnYrLstCtrl);
adminRtr.post('/road-transfers/proposal', checkUser.hasToken, checkUser.vldSelect('rd_trnsr_lst_t'), RdTrnsrCtrl.insrt_RdTrnsfrCtrl);
adminRtr.get('/road-transfers/cards-data', checkUser.hasToken, checkUser.vldSelect('rd_trnsr_lst_t'), RdTrnsrCtrl.get_RdTrnsrStgsCtrl);
adminRtr.get('/road-transfers/data', checkUser.hasToken, checkUser.vldSelect('rd_trnsr_lst_t'), RdTrnsrCtrl.get_RdTrnsrDtaCtrl);
adminRtr.put('/road-transfers/:id', checkUser.hasToken, checkUser.vldSelect('rd_trnsr_lst_t'), RdTrnsrCtrl.update_RdTrnsfrCtrl);
adminRtr.delete('/road-transfers/:id', checkUser.hasToken, checkUser.vldSelect('rd_trnsr_lst_t'), RdTrnsrCtrl.dlte_RdTransrCtrl);
// adminRtr.post('/road-transfers/go-details', checkUser.hasToken,checkUser.vldSelect('rd_trnsr_lst_t'),RdTrnsrCtrl.updt1_RdTrnsfrCtrl);
// adminRtr.post('/road-transfers/handover-details', checkUser.hasToken,checkUser.vldSelect('rd_trnsr_lst_t'),RdTrnsrCtrl.updt2_RdTrnsfrCtrl);

// /**** Mandals ****/
// adminRtr.get('/mandals'         , checkUser.hasToken, checkUser.vldSelect('mndl_lst_t'), MndlCtrl.get_MndlCtrl);
// adminRtr.post('/mandals'        , checkUser.hasToken, checkUser.vldInsert('mndl_lst_t'), MndlCtrl.insrt_MndlCtrl);
// adminRtr.put('/mandals/:id'     , checkUser.hasToken, checkUser.vldUpdate('mndl_lst_t'), MndlCtrl.updte_MndlCtrl);
// adminRtr.delete('/mandals/:id'  , checkUser.hasToken, checkUser.vldDelete('mndl_lst_t'), MndlCtrl.dlte_MndlCtrl);

// adminRtr.get('/mandals/:dstrct_id',checkUser.hasToken, checkUser.vldSelect('mndl_lst_t'), MndlCtrl.get_MndlsCtrl);
// adminRtr.get('/gp/:mndl_id',checkUser.hasToken, checkUser.vldSelect('mndl_lst_t'), MndlCtrl.get_GramPnchtCtrl);
// adminRtr.get('/habitations/:gp_id',checkUser.hasToken, checkUser.vldSelect('mndl_lst_t'), MndlCtrl.get_HbtnCtrl);

/****************************************************************
					DB Routes (Generated 16/11/2022)
*****************************************************************/

// Routes for  : Grant lists (grnt_lst_t)
// --------------------------------------------------------------
//get details of all Grant lists
adminRtr.get('/grants/grants-lists', checkUser.hasToken, checkUser.vldSelect('grnt_lst_t'), grantCtrl.get_GrntLstCtrl);
adminRtr.get('/grants/grantsnames', checkUser.hasToken, checkUser.vldSelect('grnt_lst_t'), grantCtrl.get_GrntnamesCtrl);

//get details of all Grant lists for master data management
adminRtr.get('/grants/grants-lists/master', checkUser.hasToken, checkUser.vldSelect('grnt_lst_t'), grantCtrl.get_GrntCtrl);
//Add new  grant lists
adminRtr.post('/grants/grants-lists', checkUser.hasToken, checkUser.vldInsert('grnt_lst_t'), grantCtrl.insrt_GrntCtrl);
//Update existing  grant lists
adminRtr.put('/grants/grants-lists/:id', checkUser.hasToken, checkUser.vldUpdate('grnt_lst_t'), grantCtrl.updte_GrntCtrl);
//Delete existing  grant lists
adminRtr.delete('/grants/grants-lists/:id', checkUser.hasToken, checkUser.vldDelete('grnt_lst_t'), grantCtrl.dlte_GrntCtrl);

adminRtr.get('/master/grant/levels', checkUser.hasToken, checkUser.vldSelect('grnt_lst_t'), grantCtrl.get_GrntLvlCtrl);
//get details of all Grant lists for master data management


/****************************************************************
					DB Routes (Generated 17/11/2022)
*****************************************************************/

// Routes for  : Grant categories (grnt_ctgry_lst_t)
// --------------------------------------------------------------
//get details of all Grant categories
adminRtr.get('/master/grant/categories', checkUser.hasToken, checkUser.vldSelect('grnt_ctgry_lst_t'), GrntCtgryCtrl.get_GrntCtgryLstCtrl);
//get details of all Grant categories for master data management
adminRtr.get('/master/grant/categories/master', checkUser.hasToken, checkUser.vldSelect('grnt_ctgry_lst_t'), GrntCtgryCtrl.get_GrntCtgryCtrl);
//Add new  grant-categories
adminRtr.post('/master/grant/categories', checkUser.hasToken, checkUser.vldInsert('grnt_ctgry_lst_t'), GrntCtgryCtrl.insrt_GrntCtgryCtrl);
//Update existing  grant-categories
adminRtr.put('/master/grant/categories/:id', checkUser.hasToken, checkUser.vldUpdate('grnt_ctgry_lst_t'), GrntCtgryCtrl.updte_GrntCtgryCtrl);
//Delete existing  grant-categories
adminRtr.delete('/master/grant/categories/:id', checkUser.hasToken, checkUser.vldDelete('grnt_ctgry_lst_t'), GrntCtgryCtrl.dlte_GrntCtgryCtrl);


/****************************************************************
					DB Routes (Generated 17/11/2022)
*****************************************************************/

// Routes for  : Grant account heads (grnt_ctgry_acnt_hds_lst_t)
// --------------------------------------------------------------
//get details of all Grant account heads
adminRtr.get('/master/grant/accoun', checkUser.hasToken, checkUser.vldSelect('grnt_ctgry_acnt_hds_lst_t'), GrntCtgryAcntHdsCtrl.get_GrntCtgryAcntHdsLstCtrl);
//get details of all Grant account heads for master data management
adminRtr.get('/master/grant/accoun/master', checkUser.hasToken, checkUser.vldSelect('grnt_ctgry_acnt_hds_lst_t'), GrntCtgryAcntHdsCtrl.get_GrntCtgryAcntHdsCtrl);
//Add new  grant-account-heads
adminRtr.post('/master/grant/accoun', checkUser.hasToken, checkUser.vldInsert('grnt_ctgry_acnt_hds_lst_t'), GrntCtgryAcntHdsCtrl.insrt_GrntCtgryAcntHdsCtrl);
//Update existing  grant-account-heads
adminRtr.put('/master/grant/accoun/:id', checkUser.hasToken, checkUser.vldUpdate('grnt_ctgry_acnt_hds_lst_t'), GrntCtgryAcntHdsCtrl.updte_GrntCtgryAcntHdsCtrl);
//Delete existing  grant-account-heads
adminRtr.delete('/master/grant/accoun/:id', checkUser.hasToken, checkUser.vldDelete('grnt_ctgry_acnt_hds_lst_t'), GrntCtgryAcntHdsCtrl.dlte_GrntCtgryAcntHdsCtrl);



// Routes for  : Building floor types (bldng_flr_type_lst_t)
// --------------------------------------------------------------
//get details of all Building floor types
adminRtr.get('/wms/floor-types', checkUser.hasToken, checkUser.vldSelect('bldng_flr_type_lst_t'), BldngFlrTypeCtrl.get_BldngFlrTypeLstCtrl);
//get details of all Building floor types for master data management
adminRtr.get('/wms/floor-types/master', checkUser.hasToken, checkUser.vldSelect('bldng_flr_type_lst_t'), BldngFlrTypeCtrl.get_BldngFlrTypeCtrl);
//Add new  building floor types
adminRtr.post('/wms/floor-types', checkUser.hasToken, checkUser.vldInsert('bldng_flr_type_lst_t'), BldngFlrTypeCtrl.insrt_BldngFlrTypeCtrl);
//Update existing  building floor types
adminRtr.put('/wms/floor-types/:id', checkUser.hasToken, checkUser.vldUpdate('bldng_flr_type_lst_t'), BldngFlrTypeCtrl.updte_BldngFlrTypeCtrl);
//Delete existing  building floor types
adminRtr.delete('/wms/floor-types/:id', checkUser.hasToken, checkUser.vldDelete('bldng_flr_type_lst_t'), BldngFlrTypeCtrl.dlte_BldngFlrTypeCtrl);
/****************************************************************
					DB Routes (Generated 18/11/2022)
*****************************************************************/

// Routes for  : Connecting Drain types (rd_cd_type_lst_t)
// --------------------------------------------------------------
//get details of all Connecting Drain types
adminRtr.get('/wms/cd-types', checkUser.hasToken, checkUser.vldSelect('rd_cd_type_lst_t'), RdCdTypeCtrl.get_RdCdTypeLstCtrl);
//get details of all Connecting Drain types for master data management
adminRtr.get('/wms/cd-types/master', checkUser.hasToken, checkUser.vldSelect('rd_cd_type_lst_t'), RdCdTypeCtrl.get_RdCdTypeCtrl);
//Add new  connecting-drains
adminRtr.post('/wms/cd-types', checkUser.hasToken, checkUser.vldInsert('rd_cd_type_lst_t'), RdCdTypeCtrl.insrt_RdCdTypeCtrl);
//Update existing  connecting-drains
adminRtr.put('/wms/cd-types/:id', checkUser.hasToken, checkUser.vldUpdate('rd_cd_type_lst_t'), RdCdTypeCtrl.updte_RdCdTypeCtrl);
//Delete existing  connecting-drains
adminRtr.delete('/wms/cd-types/:id', checkUser.hasToken, checkUser.vldDelete('rd_cd_type_lst_t'), RdCdTypeCtrl.dlte_RdCdTypeCtrl);

/****************************************************************
					DB Routes (Generated 18/11/2022)
*****************************************************************/

// Routes for  : Building slab types (bldng_slb_type_lst_t )
// --------------------------------------------------------------
//get details of all Building slab types
adminRtr.get('/wms/slab-types', checkUser.hasToken, checkUser.vldSelect('bldng_slb_type_lst_t '), BldngSlbTypeCtrl.get_BldngSlbTypeLstCtrl);
//get details of all Building slab types for master data management
adminRtr.get('/wms/slab-types/master', checkUser.hasToken, checkUser.vldSelect('bldng_slb_type_lst_t '), BldngSlbTypeCtrl.get_BldngSlbTypeCtrl);
//Add new  Building slab  types
adminRtr.post('/wms/slab-types', checkUser.hasToken, checkUser.vldInsert('bldng_slb_type_lst_t '), BldngSlbTypeCtrl.insrt_BldngSlbTypeCtrl);
//Update existing  Building slab  types
adminRtr.put('/wms/slab-types/:id', checkUser.hasToken, checkUser.vldUpdate('bldng_slb_type_lst_t '), BldngSlbTypeCtrl.updte_BldngSlbTypeCtrl);
//Delete existing  Building slab  types
adminRtr.delete('/wms/slab-types/:id', checkUser.hasToken, checkUser.vldDelete('bldng_slb_type_lst_t '), BldngSlbTypeCtrl.dlte_BldngSlbTypeCtrl);

/****************************************************************
					DB Routes (Generated 18/11/2022)
*****************************************************************/

// Routes for  : Bridge types (brdge_type_lst_t)
// --------------------------------------------------------------
//get details of all Bridge types
adminRtr.get('/wms/bridge-types', checkUser.hasToken, checkUser.vldSelect('brdge_type_lst_t'), BrdgeTypeCtrl.get_BrdgeTypeLstCtrl);
//get details of all Bridge types for master data management
adminRtr.get('/wms/bridge-types/master', checkUser.hasToken, checkUser.vldSelect('brdge_type_lst_t'), BrdgeTypeCtrl.get_BrdgeTypeCtrl);
//Add new  bridge types
adminRtr.post('/wms/bridge-types', checkUser.hasToken, checkUser.vldInsert('brdge_type_lst_t'), BrdgeTypeCtrl.insrt_BrdgeTypeCtrl);
//Update existing  bridge types
adminRtr.put('/wms/bridge-types/:id', checkUser.hasToken, checkUser.vldUpdate('brdge_type_lst_t'), BrdgeTypeCtrl.updte_BrdgeTypeCtrl);
//Delete existing  bridge types
adminRtr.delete('/wms/bridge-types/:id', checkUser.hasToken, checkUser.vldDelete('brdge_type_lst_t'), BrdgeTypeCtrl.dlte_BrdgeTypeCtrl);
/****************************************************************
					DB Routes (Generated 18/11/2022)
*****************************************************************/

// Routes for  : Pier types (brdge_prs_type_lst_t )
// --------------------------------------------------------------
//get details of all Pier types
adminRtr.get('/wms/pier-types', checkUser.hasToken, checkUser.vldSelect('brdge_prs_type_lst_t '), BrdgePrsTypeCtrl.get_BrdgePrsTypeLstCtrl);
//get details of all Pier types for master data management
adminRtr.get('/wms/pier-types/master', checkUser.hasToken, checkUser.vldSelect('brdge_prs_type_lst_t '), BrdgePrsTypeCtrl.get_BrdgePrsTypeCtrl);
//Add new  pier types
adminRtr.post('/wms/pier-types', checkUser.hasToken, checkUser.vldInsert('brdge_prs_type_lst_t '), BrdgePrsTypeCtrl.insrt_BrdgePrsTypeCtrl);
//Update existing  pier types
adminRtr.put('/wms/pier-types/:id', checkUser.hasToken, checkUser.vldUpdate('brdge_prs_type_lst_t '), BrdgePrsTypeCtrl.updte_BrdgePrsTypeCtrl);
//Delete existing  pier types
adminRtr.delete('/wms/pier-types/:id', checkUser.hasToken, checkUser.vldDelete('brdge_prs_type_lst_t '), BrdgePrsTypeCtrl.dlte_BrdgePrsTypeCtrl);
/****************************************************************
					DB Routes (Generated 18/11/2022)
*****************************************************************/

// Routes for  : Bridge Foundation types (brdge_fndtn_type_lst_t)
// --------------------------------------------------------------
//get details of all Bridge Foundation types
adminRtr.get('/wms/foundation-types', checkUser.hasToken, checkUser.vldSelect('brdge_fndtn_type_lst_t'), BrdgeFndtnTypeCtrl.get_BrdgeFndtnTypeLstCtrl);
//get details of all Bridge Foundation types for master data management
adminRtr.get('/wms/foundation-types/master', checkUser.hasToken, checkUser.vldSelect('brdge_fndtn_type_lst_t'), BrdgeFndtnTypeCtrl.get_BrdgeFndtnTypeCtrl);
//Add new  foundations
adminRtr.post('/wms/foundation-types', checkUser.hasToken, checkUser.vldInsert('brdge_fndtn_type_lst_t'), BrdgeFndtnTypeCtrl.insrt_BrdgeFndtnTypeCtrl);
//Update existing  foundations
adminRtr.put('/wms/foundation-types/:id', checkUser.hasToken, checkUser.vldUpdate('brdge_fndtn_type_lst_t'), BrdgeFndtnTypeCtrl.updte_BrdgeFndtnTypeCtrl);
//Delete existing  foundations
adminRtr.delete('/wms/foundation-types/:id', checkUser.hasToken, checkUser.vldDelete('brdge_fndtn_type_lst_t'), BrdgeFndtnTypeCtrl.dlte_BrdgeFndtnTypeCtrl);

/****************************************************************
					DB Routes (Generated 18/11/2022)
*****************************************************************/

// Routes for  : Building types (bldng_type_lst_t)
// --------------------------------------------------------------
//get details of all Building types
adminRtr.get('/wms/building-types', checkUser.hasToken, checkUser.vldSelect('bldng_type_lst_t'), BldngTypeCtrl.get_BldngTypeLstCtrl);
//get details of all Building types for master data management
adminRtr.get('/wms/building-types/master', checkUser.hasToken, checkUser.vldSelect('bldng_type_lst_t'), BldngTypeCtrl.get_BldngTypeCtrl);
//Add new  building types
adminRtr.post('/wms/building-types', checkUser.hasToken, checkUser.vldInsert('bldng_type_lst_t'), BldngTypeCtrl.insrt_BldngTypeCtrl);
//Update existing  building types
adminRtr.put('/wms/building-types/:id', checkUser.hasToken, checkUser.vldUpdate('bldng_type_lst_t'), BldngTypeCtrl.updte_BldngTypeCtrl);
//Delete existing  building types
adminRtr.delete('/wms/building-types/:id', checkUser.hasToken, checkUser.vldDelete('bldng_type_lst_t'), BldngTypeCtrl.dlte_BldngTypeCtrl);

/****************************************************************
					DB Routes (Generated 19/11/2022)
*****************************************************************/

// Routes for  : Agreement Types (tndr_agrmt_type_lst_t )
// --------------------------------------------------------------
//get details of all Agreement Types
adminRtr.get('/wms/agreement-types', checkUser.hasToken, checkUser.vldSelect('tndr_agrmt_type_lst_t '), TndrAgrmtTypeCtrl.get_TndrAgrmtTypeLstCtrl);
//get details of all Agreement Types for master data management
adminRtr.get('/wms/agreement-types/master', checkUser.hasToken, checkUser.vldSelect('tndr_agrmt_type_lst_t '), TndrAgrmtTypeCtrl.get_TndrAgrmtTypeCtrl);
//Add new  /ms/aggrements/types
adminRtr.post('/wms/agreement-types', checkUser.hasToken, checkUser.vldInsert('tndr_agrmt_type_lst_t '), TndrAgrmtTypeCtrl.insrt_TndrAgrmtTypeCtrl);
//Update existing  /ms/aggrements/types
adminRtr.put('/wms/agreement-types/:id', checkUser.hasToken, checkUser.vldUpdate('tndr_agrmt_type_lst_t '), TndrAgrmtTypeCtrl.updte_TndrAgrmtTypeCtrl);
//Delete existing  /ms/aggrements/types
adminRtr.delete('/wms/agreement-types/:id', checkUser.hasToken, checkUser.vldDelete('tndr_agrmt_type_lst_t '), TndrAgrmtTypeCtrl.dlte_TndrAgrmtTypeCtrl);

/****************************************************************
					DB Routes (Generated 19/11/2022)
*****************************************************************/

// Routes for  : Tender types (tndr_type_lst_t)
// --------------------------------------------------------------
//get details of all Tender types
adminRtr.get('/wms/tender/types', checkUser.hasToken, checkUser.vldSelect('tndr_type_lst_t'), TndrTypeCtrl.get_TndrTypeLstCtrl);
//get details of all Tender types for master data management
adminRtr.get('/wms/tender/types/master', checkUser.hasToken, checkUser.vldSelect('tndr_type_lst_t'), TndrTypeCtrl.get_TndrTypeCtrl);
//Add new  tender-types
adminRtr.post('/wms/tender/types', checkUser.hasToken, checkUser.vldInsert('tndr_type_lst_t'), TndrTypeCtrl.insrt_TndrTypeCtrl);
//Update existing  tender-types
adminRtr.put('/wms/tender/types/:id', checkUser.hasToken, checkUser.vldUpdate('tndr_type_lst_t'), TndrTypeCtrl.updte_TndrTypeCtrl);
//Delete existing  tender-types
adminRtr.delete('/wms/tender/types/:id', checkUser.hasToken, checkUser.vldDelete('tndr_type_lst_t'), TndrTypeCtrl.dlte_TndrTypeCtrl);




/****************************************************************
					DB Routes (Generated 22/11/2022)
*****************************************************************/

// Routes for  : Road owners (rd_ownr_lst_t)
// --------------------------------------------------------------
//get details of all Road owners
adminRtr.get('/wms/road-owners', checkUser.hasToken, checkUser.vldSelect('rd_ownr_lst_t'), RdOwnrCtrl.get_RdOwnrLstCtrl);
//get details of all Road owners for master data management
adminRtr.get('/wms/road-owners/master', checkUser.hasToken, checkUser.vldSelect('rd_ownr_lst_t'), RdOwnrCtrl.get_RdOwnrCtrl);
//Add new  road owners
adminRtr.post('/wms/road-owners', checkUser.hasToken, checkUser.vldInsert('rd_ownr_lst_t'), RdOwnrCtrl.insrt_RdOwnrCtrl);
//Update existing  road owners
adminRtr.put('/wms/road-owners/:id', checkUser.hasToken, checkUser.vldUpdate('rd_ownr_lst_t'), RdOwnrCtrl.updte_RdOwnrCtrl);
//Delete existing  road owners
adminRtr.delete('/wms/road-owners/:id', checkUser.hasToken, checkUser.vldDelete('rd_ownr_lst_t'), RdOwnrCtrl.dlte_RdOwnrCtrl);

/****************************************************************
					DB Routes (Generated 23/11/2022)
*****************************************************************/

// Routes for  : Habitation lists (adm_hbtn_lst_t)
// --------------------------------------------------------------
//get details of all Habitation lists
adminRtr.get('/wms/habitation-lists', checkUser.hasToken, checkUser.vldSelect('adm_hbtn_lst_t'), AdmHbtnCtrl.get_AdmHbtnLstCtrl);
//get details of all Habitation lists for master data management
adminRtr.get('/wms/habitation-lists/master', checkUser.hasToken, checkUser.vldSelect('adm_hbtn_lst_t'), AdmHbtnCtrl.get_AdmHbtnCtrl);
//Add new  habitation-list
adminRtr.post('/wms/habitation-lists', checkUser.hasToken, checkUser.vldInsert('adm_hbtn_lst_t'), AdmHbtnCtrl.insrt_AdmHbtnCtrl);
//Update existing  habitation-list
adminRtr.put('/wms/habitation-lists/:id', checkUser.hasToken, checkUser.vldUpdate('adm_hbtn_lst_t'), AdmHbtnCtrl.updte_AdmHbtnCtrl);
//Delete existing  habitation-list
adminRtr.delete('/wms/habitation-lists/:id', checkUser.hasToken, checkUser.vldDelete('adm_hbtn_lst_t'), AdmHbtnCtrl.dlte_AdmHbtnCtrl);


adminRtr.post('/grants/proposal/registration', checkUser.hasToken, checkUser.vldInsert('wrk_prpsl_lst_t'), grantCtrl.insrt_GrntPrpslCtrl);
adminRtr.put('/grants/proposal/registration', checkUser.hasToken, checkUser.vldInsert('wrk_prpsl_lst_t'), grantCtrl.update_GrntPrpslCtrl);
adminRtr.delete('/grants/proposal/:id', checkUser.hasToken, checkUser.vldInsert('wrk_prpsl_lst_t'), grantCtrl.dlte_GrntPrpslCtrl);
adminRtr.get('/proposals', checkUser.hasToken, checkUser.vldSelect('wrk_prpsl_lst_t'), grantCtrl.getproposalsCtrl);

adminRtr.post('/grants/proposal-list', checkUser.hasToken, checkUser.vldSelect('wrk_prpsl_lst_t'), grantCtrl.get_GrntPrpslLstCtrl);
// adminRtr.post('/grants/proposal-list', checkUser.hasToken, checkUser.vldSelect('wrk_prpsl_lst_t'), grantCtrl.get_GrntPrpslLstbyIDCtrl);

/****************************************************************
					DB Routes (Generated 24/11/2022)
*****************************************************************/

// Routes for  : Divisions (adm_dvsn_lst_t
// --------------------------------------------------------------
//get details of all Divisions
adminRtr.get('/wms/division-list', checkUser.hasToken, checkUser.vldSelect('adm_dvsn_lst_t'), AdmDvsnCtrl.get_AdmDvsnLstCtrl);
//get details of all Divisions for master data management
adminRtr.get('/wms/division-list/master', checkUser.hasToken, checkUser.vldSelect('adm_dvsn_lst_t'), AdmDvsnCtrl.get_AdmDvsnCtrl);
//Add new  division
adminRtr.post('/wms/division-list', checkUser.hasToken, checkUser.vldInsert('adm_dvsn_lst_t'), AdmDvsnCtrl.insrt_AdmDvsnCtrl);
//Update existing  division
adminRtr.put('/wms/division-list/:id', checkUser.hasToken, checkUser.vldUpdate('adm_dvsn_lst_t'), AdmDvsnCtrl.updte_AdmDvsnCtrl);
//Delete existing  division
adminRtr.delete('/wms/division-list/:id', checkUser.hasToken, checkUser.vldDelete('adm_dvsn_lst_t'), AdmDvsnCtrl.dlte_AdmDvsnCtrl);



/****************************************************************
					DB Routes (Generated 24/11/2022)
*****************************************************************/

// Routes for  : Sub-divisions (adm_sb_dvsn_lst_t)
// --------------------------------------------------------------
//get details of all Sub-divisions
adminRtr.get('/wms/sub-division', checkUser.hasToken, checkUser.vldSelect('adm_sb_dvsn_lst_t'), AdmSbDvsnCtrl.get_AdmSbDvsnLstCtrl);
//get details of all Sub-divisions for master data management
adminRtr.get('/wms/sub-division/master', checkUser.hasToken, checkUser.vldSelect('adm_sb_dvsn_lst_t'), AdmSbDvsnCtrl.get_AdmSbDvsnCtrl);
//Add new  sub-division
adminRtr.post('/wms/sub-division', checkUser.hasToken, checkUser.vldInsert('adm_sb_dvsn_lst_t'), AdmSbDvsnCtrl.insrt_AdmSbDvsnCtrl);
//Update existing  sub-division
adminRtr.put('/wms/sub-division/:id', checkUser.hasToken, checkUser.vldUpdate('adm_sb_dvsn_lst_t'), AdmSbDvsnCtrl.updte_AdmSbDvsnCtrl);
//Delete existing  sub-division
adminRtr.delete('/wms/sub-division/:id', checkUser.hasToken, checkUser.vldDelete('adm_sb_dvsn_lst_t'), AdmSbDvsnCtrl.dlte_AdmSbDvsnCtrl);
/****************************************************************
					DB Routes (Generated 24/11/2022)
*****************************************************************/

// Routes for  : Regions (adm_rgn_lst_t)
// --------------------------------------------------------------
//get details of all Regions
adminRtr.get('/wms/region', checkUser.hasToken, checkUser.vldSelect('adm_rgn_lst_t'), AdmRgnCtrl.get_AdmRgnLstCtrl);
//get details of all Regions for master data management
adminRtr.get('/wms/region/master', checkUser.hasToken, checkUser.vldSelect('adm_rgn_lst_t'), AdmRgnCtrl.get_AdmRgnCtrl);
//Add new  regions
adminRtr.post('/wms/region', checkUser.hasToken, checkUser.vldInsert('adm_rgn_lst_t'), AdmRgnCtrl.insrt_AdmRgnCtrl);
//Update existing  regions
adminRtr.put('/wms/region/:id', checkUser.hasToken, checkUser.vldUpdate('adm_rgn_lst_t'), AdmRgnCtrl.updte_AdmRgnCtrl);
//Delete existing  regions
adminRtr.delete('/wms/region/:id', checkUser.hasToken, checkUser.vldDelete('adm_rgn_lst_t'), AdmRgnCtrl.dlte_AdmRgnCtrl);


/****************************************************************
					DB Routes (Generated 25/11/2022)
*****************************************************************/

// Routes for  : Assembly-lists (adm_asmbly_lst_t)
// --------------------------------------------------------------
//get details of all Assembly-lists
adminRtr.get('/wms/assembly', checkUser.hasToken, checkUser.vldSelect('adm_asmbly_lst_t'), AdmAsmblyCtrl.get_AdmAsmblyLstCtrl);
//get details of all Assembly-lists for master data management
adminRtr.get('/wms/assembly/master', checkUser.hasToken, checkUser.vldSelect('adm_asmbly_lst_t'), AdmAsmblyCtrl.get_AdmAsmblyCtrl);
//Add new  assembly-list
adminRtr.post('/wms/assembly', checkUser.hasToken, checkUser.vldInsert('adm_asmbly_lst_t'), AdmAsmblyCtrl.insrt_AdmAsmblyCtrl);
//Update existing  assembly-list
adminRtr.put('/wms/assembly/:id', checkUser.hasToken, checkUser.vldUpdate('adm_asmbly_lst_t'), AdmAsmblyCtrl.updte_AdmAsmblyCtrl);
//Delete existing  assembly-list
adminRtr.delete('/wms/assembly/:id', checkUser.hasToken, checkUser.vldDelete('adm_asmbly_lst_t'), AdmAsmblyCtrl.dlte_AdmAsmblyCtrl);

/****************************************************************
				   DB Routes (Generated 25/11/2022)
*****************************************************************/

// Routes for  : Parliament-lists (adm_prlmnt_lst_t)
// --------------------------------------------------------------
//get details of all Parliament-lists
adminRtr.get('/wms/parliament', checkUser.hasToken, checkUser.vldSelect('adm_prlmnt_lst_t'), AdmPrlmntCtrl.get_AdmPrlmntLstCtrl);
//get details of all Parliament-lists for master data management
adminRtr.get('/wms/parliament/master', checkUser.hasToken, checkUser.vldSelect('adm_prlmnt_lst_t'), AdmPrlmntCtrl.get_AdmPrlmntCtrl);
//Add new  parliament-list
adminRtr.post('/wms/parliament', checkUser.hasToken, checkUser.vldInsert('adm_prlmnt_lst_t'), AdmPrlmntCtrl.insrt_AdmPrlmntCtrl);
//Update existing  parliament-list
adminRtr.put('/wms/parliament/:id', checkUser.hasToken, checkUser.vldUpdate('adm_prlmnt_lst_t'), AdmPrlmntCtrl.updte_AdmPrlmntCtrl);
//Delete existing  parliament-list
adminRtr.delete('/wms/parliament/:id', checkUser.hasToken, checkUser.vldDelete('adm_prlmnt_lst_t'), AdmPrlmntCtrl.dlte_AdmPrlmntCtrl);


//Documentation process

adminRtr.get('/wms/prcslst', checkUser.hasToken, checkUser.vldSelect('dcmnt_type_lst_t'), DcmtPrcsLstCtrl.getPrcsLst);
adminRtr.get('/wms/:id/dcmntlst', checkUser.hasToken, checkUser.vldSelect('dcmnt_type_lst_t'), DcmtPrcsLstCtrl.getDcmntLst);
adminRtr.get('/wms/prcs/:id/dcmnts', checkUser.hasToken, checkUser.vldSelect('dcmnt_type_lst_t'), DcmtPrcsLstCtrl.get_dcmmtsByPrcsCtrl);
adminRtr.post('/wms/prcsdcmnts', checkUser.hasToken, checkUser.vldInsert('dcmnt_type_lst_t'), DcmtPrcsLstCtrl.insrt_DcmntPrcsCtrl);
adminRtr.post('/new/document', checkUser.hasToken, checkUser.vldInsert('dcmnt_type_lst_t'), DcmtPrcsLstCtrl.insrt_DcmntCtrl);
adminRtr.post('/wms/prcsdcmnts/:id', checkUser.hasToken, checkUser.vldUpdate('dcmnt_type_lst_t'), DcmtPrcsLstCtrl.updte_DcmntPrcsCtrl);
adminRtr.delete('/prcs/dcmnts-lists/:id', checkUser.hasToken, checkUser.vldDelete('dcmnt_type_lst_t'), DcmtPrcsLstCtrl.deletePrcsDcmntCtrl);

adminRtr.get('/wms/pdf-view/:tmple_id', checkUser.hasToken, DcmtPrcsLstCtrl.getpdfViewCtrl);
adminRtr.get('/wms/processTemplte/:id', checkUser.hasToken, DcmtPrcsLstCtrl.getprocessTemplteCtrl);





adminRtr.get('/prjdept', checkUser.hasToken, checkUser.vldSelect('prjct_dprts_lst_t'), AdmDvsnCtrl.get_PrjdeptCtrl);
adminRtr.post('/prjdept', checkUser.hasToken, checkUser.vldInsert('prjct_dprts_lst_t'), AdmDvsnCtrl.insrt_PrjdeptCtrl);
adminRtr.put('/prjdept/:id', checkUser.hasToken, checkUser.vldUpdate('prjct_dprts_lst_t'), AdmDvsnCtrl.updte_PrjdeptCtrl);
adminRtr.delete('/prjdept/:id', checkUser.hasToken, checkUser.vldDelete('prjct_dprts_lst_t'), AdmDvsnCtrl.dlte_PrjdeptCtrl);

adminRtr.get('/vendors', checkUser.hasToken, checkUser.vldSelect('prjct_dprts_lst_t'), AdmDvsnCtrl.getVndrlstCtrl);
// adminRtr.put('/prjdept/:id', checkUser.hasToken, checkUser.vldUpdate('prjct_dprts_lst_t'), AdmDvsnCtrl.updte_PrjdeptCtrl);

// Rythu seva kendram

adminRtr.get('/rythuseva', checkUser.hasToken, checkUser.vldSelect('prjct_dprts_lst_t'), AdmDvsnCtrl.get_rythusevaCtrl);
// adminRtr.post('/rythuseva', checkUser.hasToken, checkUser.vldInsert('prjct_dprts_lst_t'), AdmDvsnCtrl.insrt_rythusevaCtrl);
// adminRtr.put('/rythuseva/:id', checkUser.hasToken, checkUser.vldUpdate('prjct_dprts_lst_t'), AdmDvsnCtrl.updte_rythusevaCtrl);
// adminRtr.delete('/rythuseva/:id', checkUser.hasToken, checkUser.vldDelete('prjct_dprts_lst_t'), AdmDvsnCtrl.dlte_rythusevaCtrl);



//work-list table routes
adminRtr.post('/wms/work-list', checkUser.hasToken, checkUser.vldInsert('wrk_lst_t'), worklistCtrl.get_worklistCtrl);
adminRtr.post('/wms/work-list/stages/progress', checkUser.hasToken, checkUser.vldInsert('wrk_lst_t'), worklistCtrl.get_worklistStageProgressCtrl);








//Agreement data
adminRtr.get('/agreement/data', checkUser.hasToken, checkUser.vldSelect('rd_trnsr_lst_t'), TndrAgrmtTypeCtrl.get_agreementDataCtrl);
//work list
adminRtr.get('/agreement/ids', checkUser.hasToken, checkUser.vldSelect('wrk_lst_t'), TndrAgrmtTypeCtrl.get_AgreementIdsCtrl);
//Agreement type
adminRtr.get('/agrmnt/ids', checkUser.hasToken, checkUser.vldSelect('tndr_agrmt_type_lst_t'), TndrAgrmtTypeCtrl.get_AgrmntTypeLstCtrl);
//contractor list
adminRtr.get('/cnctrs/ids', checkUser.hasToken, checkUser.vldSelect('tndr_agrmt_type_lst_t'), TndrAgrmtTypeCtrl.get_ContractorLstCtrl);



//add tender agreement
adminRtr.post('/tender/agreements', checkUser.hasToken, TndrAgrmtTypeCtrl.insrt_TndrAgrmntCtrl);

//work-list table routes
adminRtr.post('/wms/work-list', checkUser.hasToken, checkUser.vldInsert('wrk_lst_t'), worklistCtrl.get_worklistCtrl);
// adminRtr.get('/wms/mandals/:id',checkUser.hasToken,checkUser.vldSelect('wrk_lst_t') ,worklistCtrl.getDistMndlsLstCtrl);
// adminRtr.get('/wms/:id/grmPanch',checkUser.hasToken,checkUser.vldSelect('wrk_lst_t') ,worklistCtrl.getMndlGpsLstCtrl);
// adminRtr.get('/wms/:id/habitation',checkUser.hasToken,checkUser.vldSelect('wrk_lst_t') ,worklistCtrl.getGpHabitsLstCtrl);
//work Nature
adminRtr.get('/work/nature', checkUser.hasToken, worklistCtrl.get_workNatureLstCtrl);

//work Status
adminRtr.get('/work/status', checkUser.hasToken, worklistCtrl.get_workStatusLstCtrl);

//sub work type 
adminRtr.get('/subwork/types/:wrk_type_id', checkUser.hasToken, worklistCtrl.get_subworkTypeLstCtrl);
//sub work type
adminRtr.get('/finance/yr', checkUser.hasToken, worklistCtrl.get_financeLstCtrl);
//work type
adminRtr.get('/work/types', checkUser.hasToken, worklistCtrl.get_workTypeLstCtrl);
//Get wrk departments list 
adminRtr.get('/wms/Dparts', checkUser.hasToken, checkUser.vldSelect('wrk_lst_t'), worklistCtrl.getDepartLstCtrl);
//Get wards list 
adminRtr.get('/wms/wards', checkUser.hasToken, checkUser.vldSelect('wrk_lst_t'), worklistCtrl.getWardLstCtrl);
//Insert wrk
adminRtr.post('/wrks/insert', checkUser.hasToken, checkUser.vldInsert('wrk_lst_t'), worklistCtrl.insert_worksCtrl);
//update wrk
adminRtr.put('/wrk/:id', checkUser.hasToken, worklistCtrl.updte_WrkLstCtrl);
//update finalize date
adminRtr.put('/finalize/:wrk_id/:agrmt_id', checkUser.hasToken, TndrAgrmtTypeCtrl.updte_finalizeCtrl);
//work card list
adminRtr.get('/work/card', checkUser.hasToken, TndrAgrmtTypeCtrl.get_wrkCardLstCtrl);

adminRtr.get('/work-stages-mapping/data/:w_id/:sub_id/:n_id/:wrk_awrd_mthd_id', checkUser.hasToken, wrkStgsMpngCtrl.get_wrkStgsMapngDtaCtrl);

adminRtr.get('/work-stages-mapping/actions/:id', checkUser.hasToken, wrkStgsMpngCtrl.get_wrkStgsMapngActnsCtrl);
adminRtr.put('/work-stages-mapping/indicator-status', checkUser.hasToken, wrkStgsMpngCtrl.updteIndctrCtrl);
adminRtr.post('/work-stages-mapping/add', checkUser.hasToken, wrkStgsMpngCtrl.assgnActnsCtrl);

adminRtr.get('/wms/userroles', checkUser.hasToken, checkUser.vldSelect('usr_rle_lst_t'), UsrRleCtrl.get_UsrRleLstCtrl);
//get details of all User roles for master data management
adminRtr.get('/wms/userroles/master', checkUser.hasToken, checkUser.vldSelect('usr_rle_lst_t'), UsrRleCtrl.get_UsrRleCtrl);
//Add new  user roles\/wms/user-roles
adminRtr.post('/wms/userroles', checkUser.hasToken, checkUser.vldInsert('usr_rle_lst_t'), UsrRleCtrl.insrt_UsrRleCtrl);
//Update existing  user roles\/wms/user-roles
adminRtr.put('/wms/userroles/:id', checkUser.hasToken, checkUser.vldUpdate('usr_rle_lst_t'), UsrRleCtrl.updte_UsrRleCtrl);
//Delete existing  user roles\/wms/user-roles
adminRtr.delete('/wms/userroles/:id', checkUser.hasToken, checkUser.vldDelete('usr_rle_lst_t'), UsrRleCtrl.dlte_UsrRleCtrl);




/*---------------manage profiles--------------*/

adminRtr.get('/wms/userroles/menu/:id', checkUser.hasToken, checkUser.vldSelect('usr_rle_lst_t'), UsrRleCtrl.get_PrfleCtrl);
//get details to menu profiles
adminRtr.get('/wms/userroles/userprofilemanage/:id', checkUser.hasToken, checkUser.vldSelect('usr_rle_lst_t'), UsrRleCtrl.get_MngPrfleCtrl);
//get details to manage profiles
adminRtr.post('/wms/userroles/userprofilemanage', checkUser.hasToken, checkUser.vldInsert('usr_rle_lst_t'), UsrRleCtrl.insrt_MngPrfleCtrl);
//update userroles
adminRtr.post('/wms/userroles/dtls', checkUser.hasToken, checkUser.vldInsert('usr_rle_lst_t'), UsrRleCtrl.insrt_dtlsCtrl);
//post data of menu profiles
adminRtr.get('/wms/userroles/userprofile/manage', checkUser.hasToken, checkUser.vldSelect('usr_rle_lst_t'), UsrRleCtrl.get_MngCtrl);
//get details of component name
adminRtr.get('/wms/userroles/menu/:id', checkUser.hasToken, checkUser.vldSelect('usr_rle_lst_t'), UsrRleCtrl.get_PrfleCtrl);
//get details to menu profiles
adminRtr.get('/wms/userroles/userprofile/parent', checkUser.hasToken, checkUser.vldSelect('usr_rle_lst_t'), UsrRleCtrl.get_PrntCtrl);
//get details of parent menu
adminRtr.get('/wms/userroles/child/menu', checkUser.hasToken, checkUser.vldSelect('usr_rle_lst_t'), UsrRleCtrl.get_ChldCtrl);
//get details of child menu
adminRtr.get('/wms/mnu_lst', checkUser.hasToken, checkUser.vldSelect('usr_rle_lst_t'), UsrRleCtrl.get_menuLstCtrl);
//get details of 
adminRtr.get('/wms/userroles/setup/:id', checkUser.hasToken, checkUser.vldSelect('usr_rle_lst_t'), UsrRleCtrl.get_stpLstCtrl);
//get details of setup profiles
adminRtr.get('/wms/userroles/stpmenu/:id', checkUser.hasToken, checkUser.vldSelect('usr_rle_lst_t'), UsrRleCtrl.get_stpMnuCtrl);
//get details of shwmnu setup profiles
adminRtr.get('/wms/userroles/userprofile/stpprnt', checkUser.hasToken, checkUser.vldSelect('usr_rle_lst_t'), UsrRleCtrl.get_stpPrntCtrl);
//get details of stp parent items
adminRtr.get('/wms/userroles/userprofile/stpchld', checkUser.hasToken, checkUser.vldSelect('usr_rle_lst_t'), UsrRleCtrl.get_stpchlCtrl);
//get details of stp chld items
adminRtr.post('/wms/stp/dtls', checkUser.hasToken, checkUser.vldInsert('usr_rle_lst_t'), UsrRleCtrl.insrt_stpdtlsCtrl);
//post data of setup profiles
adminRtr.get('/wms/rpt/prfle/:id', checkUser.hasToken, checkUser.vldSelect('usr_rle_lst_t'), UsrRleCtrl.get_rptprflCtrl);
//get details of  report profiles
adminRtr.get('/wms/userroles/rptmenu/:id', checkUser.hasToken, checkUser.vldSelect('usr_rle_lst_t'), UsrRleCtrl.get_rptmnsLstCtrl);
//get details of show report profiles
adminRtr.get('/wms/userroles/userprofile/rptprnt', checkUser.hasToken, checkUser.vldSelect('usr_rle_lst_t'), UsrRleCtrl.get_rptprntmnuCtrl);
// get details of report parent menu
adminRtr.get('/wms/userroles/userprofile/rptchld', checkUser.hasToken, checkUser.vldSelect('usr_rle_lst_t'), UsrRleCtrl.get_rptchldmnuCtrl);
//get details of report child menu
adminRtr.post('/wms/rpt/dtls', checkUser.hasToken, checkUser.vldSelect('usr_rle_lst_t'), UsrRleCtrl.insrt_rptdtlsCtrl);
//post details of report menu
// Routes for  : Account heads (erp_acnt_hd_lst_t)
// ---------------------------------------------------------
adminRtr.get('/wms/Accountheads', checkUser.hasToken, checkUser.vldSelect('erp_acnt_hd_lst_t'), ErpAcntHdCtrl.get_ErpAcntHdLstCtrl);
adminRtr.get('/wms/Accountheads/master', checkUser.hasToken, checkUser.vldSelect('erp_acnt_hd_lst_t'), ErpAcntHdCtrl.get_ErpAcntHdCtrl);

adminRtr.post('/wms/Accountheads', checkUser.hasToken, checkUser.vldInsert('erp_acnt_hd_lst_t'), ErpAcntHdCtrl.insrt_ErpAcntHdCtrl);

adminRtr.put('/wms/Accountheads/:id', checkUser.hasToken, checkUser.vldUpdate('erp_acnt_hd_lst_t'), ErpAcntHdCtrl.updte_ErpAcntHdCtrl);

adminRtr.delete('/wms/Accountheads/:id', checkUser.hasToken, checkUser.vldDelete('erp_acnt_hd_lst_t'), ErpAcntHdCtrl.dlte_ErpAcntHdCtrl);


/****************************************************************
					DB Routes (Generated 11/01/2023)
*****************************************************************/

// Routes for  : ERP account heads (erp_acnt_grp_lst_t)
// --------------------------------------------------------------
//get details of all ERP account heads
adminRtr.get('/wms/account/group', checkUser.hasToken, checkUser.vldSelect('erp_acnt_grp_lst_t'), AccountGroupCtrl.get_ErpAcntGrpLstCtrl);
//get details of all ERP account heads for master data management
adminRtr.get('/wms/account/group/master', checkUser.hasToken, checkUser.vldSelect('erp_acnt_grp_lst_t'), AccountGroupCtrl.get_ErpAcntGrpCtrl);
//Add new  ERP account heads
adminRtr.post('/wms/account/group/', checkUser.hasToken, checkUser.vldInsert('erp_acnt_grp_lst_t'), AccountGroupCtrl.insrt_ErpAcntGrpCtrl);
//Update existing  ERP account heads
adminRtr.put('/wms/account/group/:id', checkUser.hasToken, checkUser.vldUpdate('erp_acnt_grp_lst_t'), AccountGroupCtrl.updte_ErpAcntGrpCtrl);
//Delete existing  ERP account heads
adminRtr.delete('/wms/account/group/:id', checkUser.hasToken, checkUser.vldDelete('erp_acnt_grp_lst_t'), AccountGroupCtrl.dlte_ErpAcntGrpCtrl);






/****************************************************************
					DB Routes (Generated 11/01/2023)
*****************************************************************/

// Routes for  : ERP account heads (erp_acnt_sbhd_lst_t)
// --------------------------------------------------------------
//get details of all ERP account heads
adminRtr.get('/wms/account/subheads', checkUser.hasToken, checkUser.vldSelect('erp_acnt_sbhd_lst_t'), AccountSubHeadsCtrl.get_ErpAcntSbhdLstCtrl);
//get details of all ERP account heads for master data management
adminRtr.get('/wms/account/subheads/master', checkUser.hasToken, checkUser.vldSelect('erp_acnt_sbhd_lst_t'), AccountSubHeadsCtrl.get_ErpAcntSbhdCtrl);
//Add new  ERP account heads
adminRtr.post('/wms/account/subheads', checkUser.hasToken, checkUser.vldInsert('erp_acnt_sbhd_lst_t'), AccountSubHeadsCtrl.insrt_ErpAcntSbhdCtrl);
//Update existing  ERP account heads
adminRtr.put('/wms/account/subheads/:id', checkUser.hasToken, checkUser.vldUpdate('erp_acnt_sbhd_lst_t'), AccountSubHeadsCtrl.updte_ErpAcntSbhdCtrl);
//Delete existing  ERP account heads
adminRtr.delete('/wms/account/subheads/:id', checkUser.hasToken, checkUser.vldDelete('erp_acnt_sbhd_lst_t'), AccountSubHeadsCtrl.dlte_ErpAcntSbhdCtrl);
//get details of all ERP account heads by group
adminRtr.get('/wms/account/head/:id', checkUser.hasToken, checkUser.vldSelect('erp_acnt_sbhd_lst_t'), AccountSubHeadsCtrl.get_ErpAcntHdByGrpCtrl);
adminRtr.get('/wms/account/group/:id', checkUser.hasToken, checkUser.vldSelect('erp_acnt_sbhd_lst_t'), AccountSubHeadsCtrl.get_ErpAcntGrpByTypeCtrl);

/****************************************************************
					DB Routes (Generated 11/01/2023)
*****************************************************************/

// Routes for  : Account Types (erp_acnt_type_lst_t)
// --------------------------------------------------------------
//get details of all Account Types
adminRtr.get('/wms/Accounttype', checkUser.hasToken, checkUser.vldSelect('erp_acnt_type_lst_t'), ErpAcntTypeCtrl.get_ErpAcntTypeLstCtrl);
//get details of all Account Types for master data management
adminRtr.get('/wms/Accounttype/master', checkUser.hasToken, checkUser.vldSelect('erp_acnt_type_lst_t'), ErpAcntTypeCtrl.get_ErpAcntTypeCtrl);
//Add new  Account Type
adminRtr.post('/wms/Accounttype', checkUser.hasToken, checkUser.vldInsert('erp_acnt_type_lst_t'), ErpAcntTypeCtrl.insrt_ErpAcntTypeCtrl);
//Update existing  Account Type
adminRtr.put('/wms/Accounttype/:id', checkUser.hasToken, checkUser.vldUpdate('erp_acnt_type_lst_t'), ErpAcntTypeCtrl.updte_ErpAcntTypeCtrl);
//Delete existing  Account Type
adminRtr.delete('/wms/Accounttype/:id', checkUser.hasToken, checkUser.vldDelete('erp_acnt_type_lst_t'), ErpAcntTypeCtrl.dlte_ErpAcntTypeCtrl);

adminRtr.post('/add/menu', checkUser.hasToken, adminCtrl.insertmenuitmCtrl);


/****************************************************
Routes for  : Support Category
*****************************************************/


adminRtr.get('/sprtctgry/category-lists/master', checkUser.hasToken, checkUser.vldSelect('grnt_lst_t'), sprtctgryCtrl.get_SprtCtrl);

adminRtr.get('/grants/grants-lists', checkUser.hasToken, checkUser.vldSelect('grnt_lst_t'), grantCtrl.get_GrntLstCtrl);

adminRtr.post('/sprtctgry/sprtctgry-lists', checkUser.hasToken, checkUser.vldInsert('grnt_lst_t'), sprtctgryCtrl.insrt_GrntCtrl);

adminRtr.put('/sprtctgry/sprtctgry-lists/:id', checkUser.hasToken, checkUser.vldUpdate('grnt_lst_t'), sprtctgryCtrl.updte_GrntCtrl);

adminRtr.delete('/sprtctgry/sprtctgry-lists/:id', checkUser.hasToken, checkUser.vldDelete('grnt_lst_t'), sprtctgryCtrl.dlte_GrntCtrl);

// adminRtr.get('/master/grant/levels', checkUser.hasToken, checkUser.vldSelect('grnt_lst_t'), grantCtrl.get_GrntLvlCtrl);




adminRtr.get('/employee/:gp_id', checkUser.hasToken, emplyeDtlsCtrl.getEmployeeDetailsCtrl);
adminRtr.get('/master/employee', checkUser.hasToken, emplyeDtlsCtrl.getEmployeeMasterCtrl);
adminRtr.post('/add/employee', checkUser.hasToken, emplyeDtlsCtrl.onInsertEmployeeCtrl);
adminRtr.post('/update/employee', checkUser.hasToken, emplyeDtlsCtrl.onUpdateEmplyeeCtrl);

adminRtr.post('/inactive/employee', checkUser.hasToken, emplyeDtlsCtrl.inActiveEmployeeCtrl);


adminRtr.post('/employee/details/designation/department', checkUser.hasToken, emplyeDtlsCtrl.onGetEmplyeeDetailsByDesignationDepartmentCtrl);



adminRtr.get('/getentylst', checkUser.hasToken, AdmMndlCtrl.getEntylstCtrl);

adminRtr.get('/getclntslst', checkUser.hasToken, AdmMndlCtrl.getClntslstCtrl);


adminRtr.post('/getdraglst', checkUser.hasToken, AdmMndlCtrl.getdraglstlstCtrl);


adminRtr.get('/getclntdrglst', checkUser.hasToken, AdmMndlCtrl.getclntdrglstCtrl);
adminRtr.post('/addentity', checkUser.hasToken, AdmMndlCtrl.insrt_EntityCtrl);




adminRtr.post('/update_profileDtls', checkUser.hasToken, adminCtrl.update_profileDtlsCtrl);
adminRtr.get('/gtprfledtls', checkUser.hasToken, adminCtrl.get_profileDtlsCtrl);
adminRtr.post('/upload/excelfile', checkUser.hasToken, adminCtrl.uploadexcelCtrl);

adminRtr.get('/drpdndistricts', checkUser.hasToken, adminCtrl.get_drpdndistctlstCtrl);
adminRtr.get('/allexcelfiles', checkUser.hasToken, adminCtrl.getExclTblCtrl);
adminRtr.post('/table/data', checkUser.hasToken, adminCtrl.getgridtableCtrl);
adminRtr.put('/excltab/change/:id', checkUser.hasToken, adminCtrl.gridtableupdtCtrl); //updating table from grid
adminRtr.put('/excltab/remove/:id', checkUser.hasToken, adminCtrl.gridtabledeletCtrl); //delete record from table
adminRtr.post('/append/excelfile', checkUser.hasToken, adminCtrl.appndOvrwrtExclCtrl);
adminRtr.post('/excltab/add/config', checkUser.hasToken, adminCtrl.addconfigExclCtrl); //define analytics to apply on coldef

adminRtr.get('/mstrfiles', checkUser.hasToken, checkUser.vldSelect('prjct_dprts_lst_t'), AdmDvsnCtrl.get_mstrfilesCtrl);
adminRtr.get('/pdffiles', checkUser.hasToken, checkUser.vldSelect('prjct_dprts_lst_t'), AdmDvsnCtrl.get_pdffilesCtrl);
adminRtr.get('/generatepdf', AdmDvsnCtrl.get_pdfCtrl);


adminRtr.get('/work/categories', checkUser.hasToken, AdmMndlCtrl.getWrkCtgrsCtrl);
adminRtr.post('/work/categoriesbyID', checkUser.hasToken, AdmMndlCtrl.getWrkCtgrsbyIDCtrl);



adminRtr.get('/milestones/work/subcategories', checkUser.hasToken, AdmMndlCtrl.getMlstnsWrkCtgrsCtrl);


adminRtr.get('/milestones/work/getstgs/grplst', checkUser.hasToken, AdmMndlCtrl.getStgsGrpLstCtrl);
adminRtr.post('/milestones/work/insrtMlstnDtls', checkUser.hasToken, AdmMndlCtrl.insrtMlstnDtlsCtrl);
adminRtr.put('/milestones/work/updatemlstndtls', checkUser.hasToken, AdmMndlCtrl.updateMlstnDtlsCtrl);


adminRtr.get('/subcategories/based/milestones/list/:sb_wrk_typ_id', checkUser.hasToken, AdmMndlCtrl.getSbCtgryMlstnsCtrl);


adminRtr.get('/getUrl/help', checkUser.hasToken, AdmMndlCtrl.get_UrlHelpCtrl);
adminRtr.post('/addHelp', checkUser.hasToken, AdmMndlCtrl.addHelpCtrl);
adminRtr.put('/editHelp', checkUser.hasToken, AdmMndlCtrl.updtHelpCtrl);
adminRtr.delete('/deletehelp/:id', checkUser.hasToken, AdmMndlCtrl.deleteHelpCtrl);
adminRtr.post('/help_documents', checkUser.hasToken, AdmMndlCtrl.get_helpDocCtrl);
adminRtr.post('/get/pgeDtls/helpdocs', checkUser.hasToken, AdmMndlCtrl.get_pageDtshelpdocsCtrl);

adminRtr.post('/grants/proposal/registration/app', checkUser.hasToken, checkUser.vldInsert('wrk_prpsl_lst_t'), grantCtrl.insrt_GrntappPrpslCtrl);
adminRtr.get('/work/propsls', checkUser.hasToken, checkUser.vldSelect('wrk_prpsl_lst_t'), grantCtrl.getproposalsappCtrl)
adminRtr.post('/wrks/insert/app', checkUser.hasToken, checkUser.vldInsert('wrk_lst_t'), worklistCtrl.insert_worksappCtrl);
adminRtr.get('/subcategories/based/milestones/list/app/:sb_wrk_typ_id/:wrk_id', checkUser.hasToken, AdmMndlCtrl.getSbCtgryMlstnsappCtrl);
adminRtr.post('/grants/proposal/registration/app/updt', checkUser.hasToken, checkUser.vldInsert('wrk_prpsl_lst_t'), grantCtrl.updt_GrntappPrpslCtrl);
adminRtr.get('/wms/svm-lists/:mndl_id', checkUser.hasToken, checkUser.vldSelect('adm_mndl_lst_t'), AdmMndlCtrl.get_Admasm_ByAdmMndlCtrl);

adminRtr.get('/filetypes', checkUser.hasToken, grantCtrl.getfiletypesCtrl)
adminRtr.get('/mainstages', checkUser.hasToken, grantCtrl.getmainstagesCtrl)

///sachivalayam
adminRtr.get('/sachivalayam', checkUser.hasToken, checkUser.vldSelect('bank_branches'), svmCtrl.getsvmLstCtrl);
adminRtr.post('/svm/master', checkUser.hasToken, checkUser.vldInsert('bank_branches'), svmCtrl.insrtSvmCtrl);
adminRtr.put('/sachivalayam/update/:id', checkUser.hasToken, checkUser.vldUpdate('bank_branches'), svmCtrl.updteSvmCtrl);
adminRtr.delete('/sachivalayam/delete/:id', checkUser.hasToken, checkUser.vldDelete('bank_branches'), svmCtrl.dlteBnkBrnchCtrl);


//work funds
adminRtr.get('/getfunds', checkUser.hasToken, checkUser.vldSelect('bank_branches'), wrkfndCtrl.getwrkfndLstCtrl);
adminRtr.post('/fund/master', checkUser.hasToken, checkUser.vldInsert('bank_branches'), wrkfndCtrl.insrtwrkfndLstCtrl);
adminRtr.put('/fund/update/:id', checkUser.hasToken, checkUser.vldUpdate('bank_branches'), wrkfndCtrl.updtewrkfndLstCtrl);
adminRtr.delete('/fund/delete/:id', checkUser.hasToken, checkUser.vldDelete('bank_branches'), wrkfndCtrl.dltewrkfndLstCtrl);

//wards
adminRtr.get('/adminwards', checkUser.hasToken, checkUser.vldSelect('bank_branches'), wrdctrl.getwrdLstCtrl);
adminRtr.post('/ward/master', checkUser.hasToken, checkUser.vldInsert('bank_branches'), wrdctrl.insrtwrkfndLstCtrl);
adminRtr.put('/ward/update/:id', checkUser.hasToken, checkUser.vldUpdate('bank_branches'), wrdctrl.updtewrkfndLstCtrl);
adminRtr.delete('/ward/delete/:id', checkUser.hasToken, checkUser.vldDelete('bank_branches'), wrdctrl.dltewrkfndLstCtrl);

//grievance 
adminRtr.get('/grievance_dprtdtls', checkUser.hasToken, checkUser.vldSelect('bank_branches'), wrdctrl.getgrvncdprtdtlsCtrl);
adminRtr.post('/grievance/sbmt/dprt_name', checkUser.hasToken, checkUser.vldSelect('bank_branches'), wrdctrl.insrtgrievance_dprtnmCtrl);
adminRtr.put('/grievance/updt/dprt_name', checkUser.hasToken, checkUser.vldSelect('bank_branches'), wrdctrl.updtgrievance_dprtnmCtrl);
adminRtr.put('/grievance/dlt/dprt_name', checkUser.hasToken, checkUser.vldSelect('bank_branches'), wrdctrl.dltgrievance_dprtnmCtrl);
adminRtr.get('/grievance_categories', checkUser.hasToken, checkUser.vldSelect('bank_branches'), wrdctrl.getgrvncctgrsCtrl);
adminRtr.get('/grievance/getInactiveDprt', checkUser.hasToken, checkUser.vldSelect('bank_branches'), wrdctrl.getInactiveDprtCtrl);


//work category
adminRtr.get('/wrkcategory', checkUser.hasToken, checkUser.vldSelect('bank_branches'), wrkCtgryCtrl.getwrkCtgryCtrl);
adminRtr.post('/wrktype/master', checkUser.hasToken, checkUser.vldInsert('bank_branches'), wrkCtgryCtrl.insrtwrkCtgryCtrl);
adminRtr.put('/wrktype/update/:id', checkUser.hasToken, checkUser.vldUpdate('bank_branches'), wrkCtgryCtrl.updtewrkCtgryLstCtrl);
adminRtr.delete('/wrktype/delete/:id', checkUser.hasToken, checkUser.vldDelete('bank_branches'), wrkCtgryCtrl.dltewrkCtgryCtrl);


//work-subcategory
adminRtr.get('/subcategory', checkUser.hasToken, checkUser.vldSelect('bank_branches'), sbwrkCtgryCtrl.getsbwrkCtgryCtrl);
adminRtr.post('/wrksubtype/master', checkUser.hasToken, checkUser.vldInsert('bank_branches'), sbwrkCtgryCtrl.insrtsubwrkCtgryCtrl);
adminRtr.put('/wrksubtype/update/:id', checkUser.hasToken, checkUser.vldUpdate('bank_branches'), sbwrkCtgryCtrl.updtesbwrkCtgryCtrl);
adminRtr.delete('/wrksubtype/delete/:id', checkUser.hasToken, checkUser.vldDelete('bank_branches'), sbwrkCtgryCtrl.dltesbwrkCtrl);

adminRtr.get('/wms/division-list/:id', checkUser.hasToken, checkUser.vldSelect('adm_dvsn_lst_t'), AdmDvsnCtrl.get_AdmDisDvsnLstCtrl);
adminRtr.get('/cnstys/:dstrt_id', checkUser.hasToken, AdmMndlCtrl.get_Admcntsy_ByAdmDstrtCtrl);
adminRtr.get('/send/user/credentails/:usr_id', checkUser.hasToken, bnfcryCtrl.sndBnfcryCrdtlsCtrl);
adminRtr.get('/send/vndr/regbnkdtls/:vndr_id', checkUser.hasToken, ContractorCtrl.sndBnfcryCrdtlsCtrll);
adminRtr.post('/vendor/bnkdtls/confirmation', checkUser.hasToken, loanMstrCtrl.vndrbnkdtlscnfrmationCtrl);

adminRtr.get('/get/udas/mandals', checkUser.hasToken, AdmMndlCtrl.getudasCtrl);


adminRtr.get('/getwrkstges', checkUser.hasToken, AdmMndlCtrl.getwrkstgsCtrll);
module.exports = adminRtr;