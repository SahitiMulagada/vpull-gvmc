var genQFormsLoadMdl  =  require(appRoot+'/server/api/core/app-dev/models/genQFormsLoadMdl');

var jsonUtils       = require(appRoot + '/utils/json.utils');

exports.load_All_QForms = function () {
    var fnm = "load_All_QForms";
   console.log("In load_All_QForms --------------------")
   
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
                   var i_common_feilds = ['ip_grp_id','ip_grp_nm','grp_grd_ct','grp_css_tx'];
                   var i_arrFeilds = ['frm_clmn_ky','clmn_id' ,'clmn_nm','edble_in' ,'sqnce_id','ip_dflt_vle_tx','hnt_tx','udble_in','blk_upd_in','grd_ct','vldtr_id','vldtr_tx','vldtn_ptrn_tx','ip_type_nm','rqrd_in','mn_vlue_ct','mx_vlue_ct','mn_lngh_ct','mx_lngh_ct','plce_hldr_tx','lbl_tx','rfnce_hndlr_tx','rfnce_id','rfnce_nm','trgr_hndlr_tx','cs_cls_tx','stle_tx','vsble_cndtn_tx','rqrd_cndtn_tx','dsble_cndtn_tx','rst_cndtn_tx','lbl_cndtn_tx','hnt_cndtn_tx','dfld_vle_cndtn_tx','nw_frm_id'];
                   var i_arrName = 'fld_lst';
                   var i_groupBy = 'ip_grp_id';
                   var i_sortKey = 'sqnce_id';
                   groupres[i]['grp_lst'] = jsonUtils.groupJsonByKey(groupres[i]['grp_lst'], i_common_feilds, i_arrFeilds, i_arrName, i_groupBy, i_sortKey, 'asc');

                   local_tables.details['qfrms_lst'][groupres[i].frm_hndlr_tx]=groupres[i];
               
               }catch(e){
                   console.log(e)
               }
               
           }
           

 

           return ;
       } else{  // When No records in database
           return ;
       }
   }).catch(function (error) {
       return ;
   });


}

exports.generateSQLForHierarchy= function (prmry_etry_id,primary_key_value,hierarchy, clnt_hrchy_id) {
   // console.log("In generateSQLForHierarchy=============>")
   // console.log(hierarchy)
    // First, find the entry for the given clnt_hrchy_id
    const entry = hierarchy.find(e => e.clnt_hrchy_id === clnt_hrchy_id);

    if (!entry) {
        throw new Error(`No entry found for clnt_hrchy_id: ${clnt_hrchy_id}`);
    }

    let join_class = (primary_key_value === null) ? `JOIN ${entry.etry_tble_nm} H${entry.clnt_hrchy_id} ON ${prmry_etry_id}=H${entry.clnt_hrchy_id}.${entry.prmry_ky}` : `JOIN ${entry.etry_tble_nm} H${entry.clnt_hrchy_id} ON H${entry.clnt_hrchy_id}.${entry.prmry_ky}=${primary_key_value}`;
    let select_class = `H${entry.clnt_hrchy_id}.${entry.prmry_ky}`;
    let prmry_kk_nm = entry.prmry_ky.replace("_id","_nm")
         select_class += `, H${entry.clnt_hrchy_id}.${prmry_kk_nm}`;

    // Function to find an entry by entry_id (prnt_etry_id)
    function findEntryById(etry_id) {
        return hierarchy.find(e => e.etry_id === etry_id);
    }

    // Traverse the hierarchy to build the joins and select clauses
    let currentEntry = entry;
    
    while (currentEntry.prnt_etry_id !== null) {
        const parentEntry = findEntryById(currentEntry.prnt_etry_id);
        if (!parentEntry) {
            throw new Error(`Parent entry not found for prnt_etry_id: ${currentEntry.prnt_etry_id}`);
        }

        if (currentEntry.rltn_etry_tble_nm) {
            // If the current entry has a relationship table (many-to-many)
            join_class += ` JOIN ${currentEntry.rltn_etry_tble_nm} REL_H${currentEntry.clnt_hrchy_id}_${parentEntry.clnt_hrchy_id} ON H${currentEntry.clnt_hrchy_id}.${currentEntry.prmry_ky} = REL_H${currentEntry.clnt_hrchy_id}_${parentEntry.clnt_hrchy_id}.${currentEntry.prmry_ky}`;
            join_class += ` JOIN ${parentEntry.etry_tble_nm} H${parentEntry.clnt_hrchy_id} ON H${parentEntry.clnt_hrchy_id}.${parentEntry.prmry_ky} = REL_H${currentEntry.clnt_hrchy_id}_${parentEntry.clnt_hrchy_id}.${parentEntry.prmry_ky}`;
        } else {
            // Regular join without a relationship table
            join_class += ` JOIN ${parentEntry.etry_tble_nm} H${parentEntry.clnt_hrchy_id} ON H${currentEntry.clnt_hrchy_id}.${parentEntry.prmry_ky} = H${parentEntry.clnt_hrchy_id}.${parentEntry.prmry_ky}`;
        }
        
        // Append the primary key of the parent to the select_class
        select_class += `, H${parentEntry.clnt_hrchy_id}.${parentEntry.prmry_ky}`;
        let prmry_kk_nm = parentEntry.prmry_ky.replace("_id","_nm")
        select_class += `, H${parentEntry.clnt_hrchy_id}.${prmry_kk_nm}`;
        currentEntry = parentEntry; // Move up the hierarchy
    }

    return {
        join_class,
        select_class
    };


    // // First, find the entry for the given clnt_hrchy_id
    // const entry = hierarchy.find(e => e.clnt_hrchy_id === clnt_hrchy_id);

    // if (!entry) {
    //     throw new Error(`No entry found for clnt_hrchy_id: ${clnt_hrchy_id}`);
    // }

    // let join_class = `${entry.etry_tble_nm} H${entry.clnt_hrchy_id}`;
    // let select_class = `H${entry.clnt_hrchy_id}.${entry.prmry_ky}`;
    // let prmry_kk_nm = entry.prmry_ky.replace("_id","_nm")
    // select_class += `, H${entry.clnt_hrchy_id}.${prmry_kk_nm}`;
    // // Function to find an entry by entry_id (prnt_etry_id)
    // function findEntryById(etry_id) {
    //     return hierarchy.find(e => e.etry_id === etry_id);
    // }

    // // Traverse the hierarchy to build the joins and select clauses
    // let currentEntry = entry;
    
    // while (currentEntry.prnt_etry_id !== null) {
    //     const parentEntry = findEntryById(currentEntry.prnt_etry_id);
    //     if (!parentEntry) {
    //         throw new Error(`Parent entry not found for prnt_etry_id: ${currentEntry.prnt_etry_id}`);
    //     }

    //     // Append to the join_class and select_class
    //     join_class += ` JOIN ${parentEntry.etry_tble_nm} H${parentEntry.clnt_hrchy_id} ON H${currentEntry.clnt_hrchy_id}.${parentEntry.prmry_ky} = H${parentEntry.clnt_hrchy_id}.${parentEntry.prmry_ky}`;
    //     select_class += `, H${parentEntry.clnt_hrchy_id}.${parentEntry.prmry_ky}`;
    //     let prmry_kk_nm = parentEntry.prmry_ky.replace("_id","_nm")
    //     select_class += `, H${parentEntry.clnt_hrchy_id}.${prmry_kk_nm}`;
    //     currentEntry = parentEntry; // Move up the hierarchy
    // }

    // return {
    //     join_class,
    //     select_class
    // };
}
