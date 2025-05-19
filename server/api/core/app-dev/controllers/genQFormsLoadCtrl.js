var df              = require(appRoot + '/utils/dflower.utils');
var cntxtDtls       = df.getModuleMetaData(__dirname, __filename);
var jsonUtils       = require(appRoot + '/utils/json.utils');

var std             = require(appRoot + '/utils/standardMessages');
var ldEntitiesUtils      = require(appRoot + '/utils/core/app-dev/loadEntities')

var genQFormsLoadMdl    = require('../models/genQFormsLoadMdl');
var entity="QForms"


var stngs={"clnt_bsed":false,"tnt_basd":false}



/**************************************************************************************
* Controller     : get_QFormDtlsCtrl
* Parameters     : req,res
* Description    : get details of all Gender (Master data management)
* Change History :
* 24/06/2022    -  SCRIPT GENERATED  - Initial Function
*
***************************************************************************************/
exports.get_QFormDtlsCtrl = function (req, res) {
    var fnm = "get_ClientDtlsCtrl";
   console.log(` In ${fnm}`)
    
    const entry_hndlr=(req.params.hndlr_tx=== undefined ? 'none':req.params.hndlr_tx)
    genQFormsLoadMdl.get_OneClientsDtlsMdl(entry_hndlr)
        .then(function (results) {
            //console.log(results)

            if (results && results.length > 0) {  // When more than 0 records found
                var common_feilds = ['etry_id','etry_nm','etry_tble_nm','hndl_tx','etry_type_nm','etry_type_hndlr_tx','scpe_hndlr_tx','scpe_nm','sltn_tble_nm','hst_tble_nm','prmry_ky_nm'
                    ,'hrchy_mstr_in','trk_vws_in','trk_chngs_in','trck_sn_in','trck_sn_in','enble_hks_in','rprt_fltr_in','geo_fnce_in','rprt_in','blk_imprt_in' ,'blk_exprt_in' ,'blk_updte_in' ,'blk_vldtr_in' ,'hrchy_bsd_dta_in'];
                var arrFeilds = ['clmn_id','vldtr_hndlr_tx','clmn_nm','clmn_nm','lbl_nm','incmt_in','sqnce_id','dscn_tx','rqrd_in','ip_unq_in','unq_wthn_flds_tx','slct_clmn_in','lst_clmn_in'
                    ,'rfrne_etry_nm','rfnce_hndlr_tx','rfnce_id','rfrne_lst_clmn_nm'
                    ,'srch_clmn_in','srce_id','fld_type_id','vldtr_id','dtype_id','grd_in','ip_dflt_vle_tx','prmn_lvl_id','exprt_in','imprt_in','cpy_pat_fld_in','rfrne_etry_id','rfrne_clmn_in','chr_mn_vle_ct','chr_mx_vle_ct','nmbr_prcn_ct','nmbr_prcn_scle_ct','dte_prcn_tx','clm_type_tx','tp_fltr_in','prmry_ky_in','crte_indx_in'];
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
* Controller     : get_AllQformDtlsCtrl
* Parameters     : req,res
* Description    : get details of all Gender (Master data management)
* Change History :
* 24/06/2022    -  SCRIPT GENERATED  - Initial Function
*
***************************************************************************************/
exports.get_AllQformDtlsCtrl = function (req, res) {
    var fnm = "get_AllClientsDtlsCtrl";
   console.log(` In ${fnm}`)

   genQFormsLoadMdl.get_AllQFormsDtlsMdl()
        .then(function (results) {
            //console.log(results)
            if (results && results.length > 0) {  // When more than 0 records found
                var common_feilds = ['frm_hndlr_tx','frm_id','frm_nm','frm_hdr_nm','frm_hdr_sb_tx','alw_eml_in','enble_cpy_in','enble_svs_in','qf_grd_ct'];
                var arrFeilds = ['ip_grp_id','ip_grp_nm','grp_grd_ct','grp_css_tx','frm_clmn_ky','clmn_id' ,'clmn_nm','edble_in' ,'sqnce_id','ip_dflt_vle_tx','hnt_tx','udble_in','blk_upd_in','grd_ct','vldtr_tx','vldtn_ptrn_tx','ip_type_nm','rqrd_in','mn_vlue_ct','mx_vlue_ct','mn_lngh_ct','mx_lngh_ct','plce_hldr_tx','lbl_tx','rfnce_hndlr_tx','rfnce_id','rfnce_nm','trgr_hndlr_tx','cs_cls_tx','stle_tx','vsble_cndtn_tx','rqrd_cndtn_tx','dsble_cndtn_tx','rst_cndtn_tx','lbl_cndtn_tx','hnt_cndtn_tx','dfld_vle_cndtn_tx','nw_frm_id'];
                var arrName = 'grp_lst';
                var groupBy = 'frm_id';
                var sortKey = 'ip_grp_id,sqnce_id';
                var groupres = jsonUtils.groupJsonByKey(results, common_feilds, arrFeilds, arrName, groupBy, sortKey, 'asc');
                for(let i=0;i<groupres.length;i++){
                    try{
                        console.log(groupres[i])
                        var i_common_feilds = ['ip_grp_id','ip_grp_nm','grp_grd_ct','grp_css_tx'];
                        var i_arrFeilds = ['frm_clmn_ky','clmn_id' ,'clmn_nm','edble_in' ,'sqnce_id','ip_dflt_vle_tx','hnt_tx','udble_in','blk_upd_in','grd_ct','vldtr_id','vldtr_tx','vldtn_ptrn_tx','ip_type_nm','rqrd_in','mn_vlue_ct','mx_vlue_ct','mn_lngh_ct','mx_lngh_ct','plce_hldr_tx','lbl_tx','rfnce_hndlr_tx','rfnce_id','rfnce_nm','trgr_hndlr_tx','cs_cls_tx','stle_tx','vsble_cndtn_tx','rqrd_cndtn_tx','dsble_cndtn_tx','rst_cndtn_tx','lbl_cndtn_tx','hnt_cndtn_tx','dfld_vle_cndtn_tx','nw_frm_id'];
                        var i_arrName = 'fld_lst';
                        var i_groupBy = 'ip_grp_id';
                        var i_sortKey = 'sqnce_id';
                        groupres[i]['grp_lst'] = jsonUtils.groupJsonByKey(groupres[i]['grp_lst'], i_common_feilds, i_arrFeilds, i_arrName, i_groupBy, i_sortKey, 'asc');
                    
                    }catch(e){
                        console.log(e)
                    }
                    
                }
                // function removeDuplicateKeys(keyString) {
                //     if (!keyString) return keyString;
                //     // Step 1: Split the string by commas into an array
                //     let keysArray = keyString.split(',');
                //     //  Use a Set to remove duplicates
                //     let uniqueKeysArray = [...new Set(keysArray)];
                //     //  Join the unique array back into a string
                //     return uniqueKeysArray.join(',');
                // }
                // for(i=0;i<groupres.length;i++){
                //     try{
                //         groupres[i]['prmry_ky_lst']=''
                //         for(k=0;k<groupres[i]['hierarchy'].length;k++){
                //             groupres[i]['prmry_ky_lst']+=(k==0) ? groupres[i]['hierarchy'][k]['prmry_ky'] :','+groupres[i]['hierarchy'][k]['prmry_ky']
                //         }
                //         groupres[i]['prmry_ky_lst']=removeDuplicateKeys(groupres[i]['prmry_ky_lst'])
                //         local_tables.details.clnt_lst[groupres[i].clnt_id]=groupres[i];
                //     }
                //     catch(e){

                //     }
                // }


                return df.formatSucessRes(req, res, groupres, cntxtDtls, fnm, {});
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