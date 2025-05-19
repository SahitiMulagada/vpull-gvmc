var genClientLoadMdl  =  require(appRoot+'/server/api/core/app-dev/models/genClientLoadMdl');
var jsonUtils       = require(appRoot + '/utils/json.utils');

exports.load_All_Permissions = function () {
    var fnm = "load_All_Permissions";
   console.log("In load_All_Permissions --------------------")
   
   genClientLoadMdl.get_AllClientsDtlsMdl()
        .then(function (results) {
            
            if (results && results.length > 0) {  // When more than 0 records found
                var common_feilds = ['clnt_id','clnt_nm','clnt_dsply_nm','clnt_scndy_dsply_nm'];
                var arrFeilds = ['clnt_hrchy_id','sqnce_id','clnt_hrchy_id','etry_id','etry_tble_nm','etry_nm','hndl_tx','prmry_ky','prnt_etry_nm','prnt_hndlr_tx','prnt_etry_id','rltn_etry_id','rltn_etry_tble_nm'];
                var arrName = 'hierarchy';
                var groupBy = 'clnt_id';
                var sortKey = 'clnt_id,sqnce_id';
                var groupres = jsonUtils.groupJsonByKey(results, common_feilds, arrFeilds, arrName, groupBy, sortKey, 'asc');
              
               
                for(i=0;i<groupres.length;i++){
                    try{
                        groupres[i]['prmry_ky_lst']=''
                        for(k=0;k<groupres[i]['hierarchy'].length;k++){
                            groupres[i]['prmry_ky_lst']+=groupres[i]['hierarchy']['prmry_ky']
                        }
                        local_tables.details.clnt_lst[groupres[i].clnt_id]=groupres[i];
                    }
                    catch(e){

                    }
                }
              //  console.log("Before calling generateSQLForHierarchy=============>")
             //  console.log(exports.generateSQLForHierarchy("a123.mndl_id",null,local_tables.details.clnt_lst['1000019'].hierarchy,13));
             //  console.log(exports.generateSQLForHierarchy(null,12345,local_tables.details.clnt_lst['1000019'].hierarchy,13));
                return ;
            } else{  // When No records in database
                return ;
            }
        }).catch(function (error) {
            return;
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
