var df              = require(appRoot + '/utils/dflower.utils');
var cntxtDtls       = df.getModuleMetaData(__dirname, __filename);
var jsonUtils       = require(appRoot + '/utils/json.utils');

var std             = require(appRoot + '/utils/standardMessages');
var ldEntitiesUtils      = require(appRoot + '/utils/core/app-dev/loadEntities')

var genPermsLoadMdl    = require('../models/genPermsLoadMdl');
var entity="QForms"


var stngs={"clnt_bsed":false,"tnt_basd":false}



/**************************************************************************************
* Controller     : get_PremsDtlsCtrl
* Parameters     : req,res
* Description    : get details of all Gender (Master data management)
* Change History :
* 24/06/2022    -  SCRIPT GENERATED  - Initial Function
*
***************************************************************************************/
exports.get_PremsDtlsCtrl = function (req, res) {
    var fnm = "get_PremsDtlsCtrl";
   console.log(` In ${fnm}`)
    
    const entry_hndlr=(req.params.hndlr_tx=== undefined ? 'none':req.params.hndlr_tx)
    genPermsLoadMdl.get_OneClientsDtlsMdl(entry_hndlr)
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
* Controller     : get_AllPermsDtlsCtrl
* Parameters     : req,res
* Description    : get details of all Gender (Master data management)
* Change History :
* 24/06/2022    -  SCRIPT GENERATED  - Initial Function
*
***************************************************************************************/
exports.get_AllPermsDtlsCtrl = function (req, res) {
    var fnm = "get_AllPermsDtlsCtrl";
   console.log(` In ${fnm}`)

   genPermsLoadMdl.get_AllPermsDtlsMdl()
        .then(function (results) {
            //console.log(results)
            if (results && results.length > 0) {  // When more than 0 records found
               
                local_tables.details['perms_lst']=transformPermData(results);
                return df.formatSucessRes(req, res, local_tables.details['perms_lst'], cntxtDtls, fnm, {});
            } else{  // When No records in database
                return df.formatSucessRes(req, res, {}, cntxtDtls, fnm, {
                    "success_status": std.varSuccessMsg("NO_DATA_LIST", [{ "k": "OBJ", "v": entity }]).success_status
                    ,"success_msg": std.varSuccessMsg("NO_DATA_LIST", [{ "k": "OBJ", "v": entity }]).success_msg
                });
            }
        }).catch(function (error) {
            return df.formatErrorRes(res, error, cntxtDtls, fnm, {});
        });
}


function transformPermData(jsn_data) {
    const result = {};

    jsn_data.forEach(item => {
        const { clnt_id, hndlr_tx, etry_id,etry_nm, rle_id, prmn_bt, prmn_lvl_id } = item;

        // Initialize the client object if it doesn't exist
        if (!result[clnt_id]) {
            result[clnt_id] = {};
        }

        // Initialize the handler object if it doesn't exist
        if (!result[clnt_id][hndlr_tx]) {
            result[clnt_id][hndlr_tx] = { etry_id ,etry_nm};
        }

        // Add the permission entry as "<rle_id>_<prmn_lvl_id>": "<prmn_bt>"
        result[clnt_id][hndlr_tx][`${rle_id}_${prmn_lvl_id}`] = prmn_bt;
    });

    return result;
}