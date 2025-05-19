var df              = require(appRoot + '/utils/dflower.utils');
var cntxtDtls       = df.getModuleMetaData(__dirname, __filename);
var jsonUtils       = require(appRoot + '/utils/json.utils');

var std             = require(appRoot + '/utils/standardMessages');
var ldEntitiesUtils      = require(appRoot + '/utils/core/app-dev/loadEntities')

var genMasterApi    = require('../models/genEntryLoadMdl');
var entity="Gender"
var entity_single="gender"

var stngs={"clnt_bsed":false,"tnt_basd":false}



/**************************************************************************************
* Controller     : get_EntryDtlsCtrl
* Parameters     : req,res
* Description    : get details of all Gender (Master data management)
* Change History :
* 24/06/2022    -  SCRIPT GENERATED  - Initial Function
*
***************************************************************************************/
exports.get_EntryDtlsCtrl = function (req, res) {
    var fnm = "get_EntryDtlsCtrl";
   console.log("In get_EntryDtlsCtrl");
   
    
    const entry_hndlr=(req.params.hndlr_tx=== undefined ? 'none':req.params.hndlr_tx)
    genMasterApi.get_EntryDtlsMdl(entry_hndlr)
        .then(function (results) {
            //console.log(results)

            if (results && results.length > 0) {  // When more than 0 records found
                var common_feilds = ['etry_id','etry_nm','etry_tble_nm','hndl_tx','etry_type_nm','etry_type_hndlr_tx','scpe_hndlr_tx','scpe_nm','sltn_tble_nm','hst_tble_nm','prmry_ky_nm'
                    ,'hrchy_mstr_in','trk_vws_in','trk_chngs_in','trck_sn_in','trck_sn_in','enble_hks_in','sw_snu_in','sw_chge_usr_in','sw_dltd_in','rprt_fltr_in','mp_fnce_in','rprt_in','blk_imprt_in' ,'blk_exprt_in' ,'blk_updte_in' ,'blk_vldtr_in' ,'hrchy_bsd_dta_in'];
                var arrFeilds = ['clmn_id','vldtr_hndlr_tx','clmn_nm','tble_clmn_nm','lbl_nm','incmt_in','sqnce_id','dscn_tx','rqrd_in','ip_unq_in','unq_wthn_flds_tx','slct_clmn_in','lst_clmn_in'
                    ,'rfrne_etry_nm','rfnce_hndlr_tx','rfrne_clmn_nm','rfrne_lst_clmn_nm'
                    ,'srch_clmn_in','srce_id','fld_type_id','vldtr_id','dtype_id','grd_in','ip_dflt_vle_tx','prmn_lvl_id','exprt_in','imprt_in','cpy_pat_fld_in','rfrne_etry_id','rfrne_clmn_id','rfrne_clmn_in','chr_mn_vle_ct','chr_mx_vle_ct','nmbr_prcn_ct','nmbr_prcn_scle_ct','dte_prcn_tx','clm_type_tx','tp_fltr_in','prmry_ky_in','crte_indx_in'];
                var arrName = 'columns';
                var groupBy = 'etry_id';
                var sortKey = 'sqnce_id';
                var groupres = jsonUtils.groupJsonByKey(results, common_feilds, arrFeilds, arrName, groupBy, sortKey, 'asc');
       
                try{
                                for(i=0;i<groupres.length;i++){
                                    try{
                                        local_tables.details.entry_lst[groupres[i].hndl_tx]=groupres[i];
                                        var VLDTNS= ldEntitiesUtils.gen_vld_Dtls(groupres[i]);
                                       // console.log(VLDTNS)
                                       local_tables.details.entry_lst[groupres[i].hndl_tx]['vldtns']=VLDTNS;
                                    }catch(e){
                                        console.log("cought error")
                                        console.log(e)
                                    }
                                   
                                }
                                // Generate SELECT
                                // console.log("Got results ... "+results.length);
                                // //console.log(groupres[0])
                                // console.log(groupres[0].etry_tble_nm)
                                // var SEL_SQL= ldEntitiesUtils.gen_Select_sql(groupres[0],null);
                                // var LST_SQL= ldEntitiesUtils.gen_List_sql(groupres[0]);
                                // console.log(SEL_SQL);
                                // console.log(LST_SQL)
                                // // Generate INSERT
                                // var INS_SQL= ldEntitiesUtils.gen_Ins_sql(groupres[0],{'dtype_nm':'test', 'dscn_tx':'test description'});
                                // console.log(INS_SQL)
                                // // Generate UPDATE
                                // var UPD_SQL= ldEntitiesUtils.gen_Update_sql(groupres[0],{'dtype_id':1,'dtype_nm':'test', 'dscn_tx':'test description'});
                                // console.log(UPD_SQL)
                                // // Generate DELETE
                                // var DEL_SQL= ldEntitiesUtils.gen_Del_sql(groupres[0],{'dtype_id':1,'dtype_nm':'test', 'dscn_tx':'test description'});
                                // console.log(DEL_SQL)

                                

                }catch(e){
                    console.log(e)
                }


                return df.formatSucessRes(req, res, local_tables.details.entry_lst, cntxtDtls, fnm, {});
            } else{  // When No records in database
                return df.formatSucessRes(req, res, results, cntxtDtls, fnm, {
                    "success_status": std.varSuccessMsg("NO_DATA_LIST", [{ "k": "OBJ", "v": entity }]).success_status
                    ,"success_msg": std.varSuccessMsg("NO_DATA_LIST", [{ "k": "OBJ", "v": entity }]).success_msg
                });
            }
        }).catch(function (error) {
            return df.formatErrorRes(res, error, cntxtDtls, fnm, {});
        });
}


/**************************************************************************************
* Controller     : get_AllEntryDtlsCtrl
* Parameters     : req,res
* Description    : get details of all Gender (Master data management)
* Change History :
* 24/06/2022    -  SCRIPT GENERATED  - Initial Function
*
***************************************************************************************/
exports.get_AllEntryDtlsCtrl = function (req, res) {
    var fnm = "get_AllEntryDtlsCtrl";
   console.log("In get_AllEntryDtlsCtrl")

    genMasterApi.get_AllEntryDtlsMdl()
        .then(function (results) {
            //console.log(results)
            if (results && results.length > 0) {  // When more than 0 records found
                var common_feilds = ['etry_id','etry_nm','etry_tble_nm','hndlr_tx','etry_type_nm','etry_type_hndlr_tx','scpe_hndlr_tx','scpe_nm','sltn_tble_nm','hst_tble_nm','prmry_ky_nm'
                    ,'hrchy_mstr_in','trk_vws_in','trk_chngs_in','trck_sn_in','trck_sn_in','enble_hks_in','sw_snu_in','sw_chge_usr_in','sw_dltd_in','rprt_fltr_in','geo_fnce_in','rprt_in','blk_imprt_in' ,'blk_exprt_in' ,'blk_updte_in' ,'blk_vldtr_in' ,'hrchy_bsd_dta_in'];
                var arrFeilds = ['clmn_id','vldtr_hndlr_tx','clmn_nm','tble_clmn_nm','lbl_nm','incmt_in','sqnce_id','dscn_tx','rqrd_in','ip_unq_in'
                    ,'rfrne_etry_id','rfrne_clmn_id','rfrne_etry_nm','rfnce_hndlr_tx','rfrne_clmn_nm','rfrne_lst_clmn_nm'
                    ,'unq_wthn_flds_tx','slct_clmn_in','lst_clmn_in','srch_clmn_in','srce_id','fld_type_id','vldtr_id','dtype_id','grd_in','ip_dflt_vle_tx','prmn_lvl_id','exprt_in','imprt_in','cpy_pat_fld_in','rfrnce_entry_id','rfnce_clmn_id','rfnce_clmn_in','chr_mn_vle_ct','chr_mx_vle_ct','nmbr_prcn_ct','nmbr_prcn_scle_ct','dte_prcn_tx','clm_type_tx','tp_fltr_in','prmry_ky_in','crte_indx_in'];
                var arrName = 'columns';
                var groupBy = 'etry_id';
                var sortKey = 'etry_id,sqnce_id';
                var groupres = jsonUtils.groupJsonByKey(results, common_feilds, arrFeilds, arrName, groupBy, sortKey, 'asc');
       
                try{
                                for(i=0;i<groupres.length;i++){
                                    try{
                                        local_tables.details.entry_lst[groupres[i].hndlr_tx]=groupres[i];
                                        var VLDTNS= ldEntitiesUtils.gen_vld_Dtls(groupres[i]);
                                       // console.log(VLDTNS)
                                       local_tables.details.entry_lst[groupres[i].hndlr_tx]['vldtns']=VLDTNS;
                                    }catch(e){
                                        console.error("cought error in get_AllEntryDtlsCtrl")
                                        console.error(e)
                                    }
                                   
                                }
                                

                                

                }catch(e){
                    console.log(e)
                }


                return df.formatSucessRes(req, res, local_tables.details.entry_lst, cntxtDtls, fnm, {});
            } else{  // When No records in database
                return df.formatSucessRes(req, res, results, cntxtDtls, fnm, {
                    "success_status": std.varSuccessMsg("NO_DATA_LIST", [{ "k": "OBJ", "v": entity }]).success_status
                    ,"success_msg": std.varSuccessMsg("NO_DATA_LIST", [{ "k": "OBJ", "v": entity }]).success_msg
                });
            }
        }).catch(function (error) {
            return df.formatErrorRes(res, error, cntxtDtls, fnm, {});
        });
}