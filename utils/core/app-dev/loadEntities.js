var genMasterApi  =  require(appRoot+'/server/api/core/app-dev/models/genEntryLoadMdl');
var jsonUtils       = require(appRoot + '/utils/json.utils');

exports.load_All_Entries = function () {
    var fnm = "load_All_Entries";
   console.log("In load_All_Entries")
   
    genMasterApi.get_AllEntryDtlsMdl()
        .then(function (results) {
            //console.log(results)
            if (results && results.length > 0) {  // When more than 0 records found
                var common_feilds = ['etry_id','etry_nm','etry_tble_nm','hndlr_tx','etry_type_nm','etry_type_hndlr_tx','scpe_hndlr_tx','scpe_nm','sltn_tble_nm','hst_tble_nm','prmry_ky_nm'
                    ,'hrchy_mstr_in','trk_vws_in','trk_chngs_in','trck_sn_in','trck_sn_in','enble_hks_in','sw_snu_in','sw_chge_usr_in','sw_dltd_in','rprt_fltr_in','mp_fnce_in','rprt_in','blk_imprt_in' ,'blk_exprt_in' ,'blk_updte_in' ,'blk_vldtr_in' ,'hrchy_bsd_dta_in'];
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
                                        var VLDTNS= exports.gen_vld_Dtls(groupres[i]);
                                       // console.log(VLDTNS)
                                       local_tables.details.entry_lst[groupres[i].hndlr_tx]['vldtns']=VLDTNS;
                                    }catch(e){
                                        console.error("cought error in load_All_Entries")
                                        console.error(e)
                                    }
                                   
                                }

                }catch(e){
                    console.log(e)
                }


                return ;
            } else{  // When No records in database
                return ;
            }
        }).catch(function (error) {
            return ;
        });
}

/**************************************************************************************
* Controller     : gen_Select_sql
* Parameters     : 
* Description    : To Add Attachments
* Change History :
* 08/SEP/2024    - Sunil Mulagada - Initial Function
*
***************************************************************************************/
exports.gen_Select_sql = function (req,jsonData,key) {
    console.log("In gen_Select_sql")
    // Parse the JSON data (if it's a string)
    //const data = JSON.parse(jsonData).columns; // Uncomment if JSON is passed as a string
    const data = jsonData.columns; // If it's already a parsed object
    const tableName = jsonData.etry_tble_nm;
    const main_alias = "A"+jsonData.etry_id;
    let JOIN_TABLES ='';
    let WHERE_KEY='';
    if((jsonData.scpe_hndlr_tx === 'global') || (jsonData.scpe_hndlr_tx==='internal')){
       
            // co condition required
    }else if(jsonData.scpe_hndlr_tx === 'client-selectable'){
        JOIN_TABLES=`JOIN ${jsonData.sltn_tble_nm} ON ${jsonData.sltn_tble_nm}.enty_id=${jsonData.etry_id} AND ${jsonData.sltn_tble_nm}.a_in =1 AND ${jsonData.sltn_tble_nm}.enty_ky=${main_alias}.${jsonData.prmry_ky_nm}`
         WHERE_KEY=` AND ${main_alias}.clnt_id=${req.clnt_id}`
    }else if(jsonData.scpe_hndlr_tx ==='client-specific'){
            // clnt_id in where class
             WHERE_KEY=` AND ${main_alias}.clnt_id=${req.clnt_id}`
    }

    if(jsonData.hrchy_bsd_dta_in === 1){
        console.log("Heirarchy based data filteration")
    }

  

    const selectedColumns =[];
    
    if(jsonData['sw_snu_in']==1){ // -- If serial No need to be added
        selectedColumns.push("ROW_NUMBER() OVER ( ORDER BY "+main_alias+"."+jsonData.prmry_ky_nm+") as sno"); 
    }
    // Filter the columns where slct_clmn_in is 1
    data.forEach(column => {
        if ((column.slct_clmn_in === 1 || column.prmry_ky_in ===1)) {
            if(column.tble_clmn_nm.endsWith('_ts')){
                selectedColumns.push( `DATE_FORMAT(${main_alias}.${column.tble_clmn_nm},'%d-%m-%Y %H:%i') as ${column.tble_clmn_nm}`);
            }else if(column.tble_clmn_nm.endsWith('_dt')){
                selectedColumns.push( `DATE_FORMAT(${main_alias}.${column.tble_clmn_nm},'%d-%m-%Y') as ${column.tble_clmn_nm}`);
            }else
            selectedColumns.push(main_alias+"."+column.tble_clmn_nm)
        }

        if(!(column.rfrne_etry_nm === null)){
            let ref_cls = column.rfrne_lst_clmn_nm.split(",");
            ref_cls.forEach(refcol => {
                selectedColumns.push(" A"+column.rfrne_etry_id+"."+refcol);
            })

        // console.log(`${JOIN_TABLES} JOIN ${column.rfrne_etry_nm} as A${column.rfrne_etry_id} ON A${column.rfrne_etry_id}.${column.tble_clmn_nm}=${main_alias}.${column.rfrne_clmn_nm}`)
            JOIN_TABLES=`${JOIN_TABLES} JOIN ${column.rfrne_etry_nm} as A${column.rfrne_etry_id} ON A${column.rfrne_etry_id}.${column.tble_clmn_nm}=${main_alias}.${column.rfrne_clmn_nm}`
        }
        
        if(!(key===undefined || key=== null) && (column.prmry_ky_in ===1)){
            // console.log("******************")
            WHERE_KEY='AND '+main_alias+"."+column.tble_clmn_nm+'='+key
        }
    });
    
    if(jsonData['sw_chge_usr_in']==1){
        //selectedColumns.push("ROW_NUMBER() OVER ( ORDER BY "+main_alias+"."+jsonData.prmry_ky_nm+" as sno");
        selectedColumns.push(main_alias+".crte_usr_id,"+main_alias+".updte_usr_id,TRIM(concat(U1.fst_nm,' ',U1.lst_nm)) as crte_usr_nm,TRIM(concat(U2.fst_nm,' ',U2.lst_nm)) as updte_usr_nm"); 
        JOIN_TABLES=`${JOIN_TABLES} LEFT JOIN usr_lst_t U1 ON U1.usr_id=${main_alias}.crte_usr_id LEFT JOIN usr_lst_t U2 ON U2.usr_id=${main_alias}.updte_usr_id`;
    }
    // Create the SELECT statement
    const selectStatement = `SELECT ${selectedColumns.join(', ')},DATE_FORMAT(CURRENT_TIMESTAMP(),'%d-%m-%Y %H:%i') as s_ts FROM ${tableName} as ${main_alias} ${JOIN_TABLES}  WHERE ${main_alias}.a_in=1 ${WHERE_KEY};`;
    console.log("selectStatement :: "+selectStatement)
    return selectStatement;
}
/**************************************************************************************
* Controller     : gen_SelectDel_sql
* Parameters     : 
* Description    : To Add Attachments
* Change History :
* 08/SEP/2024    - Sunil Mulagada - Initial Function
*
***************************************************************************************/
exports.gen_SelectDel_sql = function (req,jsonData,key) {
    console.log("In gen_SelectDel_sql")
    // Parse the JSON data (if it's a string)
    //const data = JSON.parse(jsonData).columns; // Uncomment if JSON is passed as a string
    const data = jsonData.columns; // If it's already a parsed object
    const tableName = jsonData.etry_tble_nm;
    const main_alias = "A"+jsonData.etry_id;
    let JOIN_TABLES ='';

    if((jsonData.scpe_hndlr_tx === 'global') || (jsonData.scpe_hndlr_tx==='internal')){
            // co condition required
    }else if(jsonData.scpe_hndlr_tx === 'client-selectable'){
        JOIN_TABLES=`JOIN ${jsonData.sltn_tble_nm} ON ${jsonData.sltn_tble_nm}.enty_id=${jsonData.etry_id} AND ${jsonData.sltn_tble_nm}.a_in =1 AND ${jsonData.sltn_tble_nm}.enty_ky=${main_alias}.${jsonData.prmry_ky_nm}`
    }else if(jsonData.scpe_hndlr_tx ==='client-specific'){
            // clnt_id in where class
    }

    if(jsonData.hrchy_bsd_dta_in === 1){
        console.log("Heirarchy based data filteration")
    }

  

    const selectedColumns =[];
    let WHERE_KEY='';
    if(jsonData['sw_snu_in']==1){ // -- If serial No need to be added
        selectedColumns.push("ROW_NUMBER() OVER ( ORDER BY "+main_alias+"."+jsonData.prmry_ky_nm+") as sno"); 
    }
    // Filter the columns where slct_clmn_in is 1
    data.forEach(column => {
        if ((column.slct_clmn_in === 1 || column.prmry_ky_in ===1)) {
            if(column.tble_clmn_nm.endsWith('_ts')){
                selectedColumns.push( `DATE_FORMAT(${main_alias}.${column.tble_clmn_nm},'%d-%m-%Y %H:%i') as ${column.tble_clmn_nm}`);
            }else if(column.tble_clmn_nm.endsWith('_dt')){
                selectedColumns.push( `DATE_FORMAT(${main_alias}.${column.tble_clmn_nm},'%d-%m-%Y %H:%i') as ${column.tble_clmn_nm}`);
            }else
            selectedColumns.push(main_alias+"."+column.tble_clmn_nm)
        }else if(column.tble_clmn_nm=="d_ts"){
            selectedColumns.push( `DATE_FORMAT(${main_alias}.${column.tble_clmn_nm},'%d-%m-%Y') as ${column.tble_clmn_nm}`);
        }

        if(!(column.rfrne_etry_nm === null)){
            let ref_cls = column.rfrne_lst_clmn_nm.split(",");
            ref_cls.forEach(refcol => {
                selectedColumns.push(" A"+column.rfrne_etry_id+"."+refcol);
            })

        // console.log(`${JOIN_TABLES} JOIN ${column.rfrne_etry_nm} as A${column.rfrne_etry_id} ON A${column.rfrne_etry_id}.${column.tble_clmn_nm}=${main_alias}.${column.rfrne_clmn_nm}`)
            JOIN_TABLES=`${JOIN_TABLES} JOIN ${column.rfrne_etry_nm} as A${column.rfrne_etry_id} ON A${column.rfrne_etry_id}.${column.tble_clmn_nm}=${main_alias}.${column.rfrne_clmn_nm}`
        }
        
        if(!(key===undefined || key=== null) && (column.prmry_ky_in ===1)){
            // console.log("******************")
            WHERE_KEY='AND '+main_alias+"."+column.tble_clmn_nm+'='+key
        }
    });
    if(jsonData['sw_chge_usr_in']==1){
        //selectedColumns.push("ROW_NUMBER() OVER ( ORDER BY "+main_alias+"."+jsonData.prmry_ky_nm+" as sno");
        selectedColumns.push(main_alias+".crte_usr_id,"+main_alias+".updte_usr_id,TRIM(concat(U1.fst_nm,' ',U1.lst_nm)) as crte_usr_nm,TRIM(concat(U2.fst_nm,' ',U2.lst_nm)) as updte_usr_nm"); 
        JOIN_TABLES=`${JOIN_TABLES} LEFT JOIN usr_lst_t U1 ON U1.usr_id=${main_alias}.crte_usr_id LEFT JOIN usr_lst_t U2 ON U2.usr_id=${main_alias}.updte_usr_id`;
    }
    selectedColumns.push(main_alias+".dlte_usr_id,TRIM(concat(U3.fst_nm,' ',U3.lst_nm)) as dlte_usr_nm"); 
    // Create the SELECT statement
    const selectStatement = `SELECT ${selectedColumns.join(', ')},DATE_FORMAT(CURRENT_TIMESTAMP(),'%d-%m-%Y %H:%i') as s_ts FROM ${tableName} as ${main_alias} ${JOIN_TABLES}  LEFT JOIN usr_lst_t U3 ON U1.usr_id=${main_alias}.dlte_usr_id  WHERE ${main_alias}.a_in=0 ${WHERE_KEY};`;
    console.log(selectStatement)
    return selectStatement;
}
/**************************************************************************************
* Controller     : gen_List_sql
* Parameters     : 
* Description    : To Add Attachments
* Change History :
* 08/SEP/2024    - Sunil Mulagada - Initial Function
*
***************************************************************************************/
exports.gen_List_sql = function(req,jsonData) {
    console.log('gen_List_sql')
    // Parse the JSON data (if it's a string)
    // const data = JSON.parse(jsonData); // Uncomment if JSON is passed as a string
    const data = jsonData.columns; // If it's already a parsed object
    const tableName = jsonData.etry_tble_nm;
    const main_alias = "A"+jsonData.etry_id;
    let JOIN_TABLES ='';
    let WHERE_KEY='';
    let ORDER_BY=''
    var clnt_id = (req.user) ? req.user.clnt.clnt_id : 0;
   // var clnt_id = req.user.clnt.clnt_id;
    if((jsonData.scpe_hndlr_tx === 'global') || (jsonData.scpe_hndlr_tx==='internal')){
       
            // co condition required
    }else if(jsonData.scpe_hndlr_tx === 'client-selectable'){
        JOIN_TABLES=`JOIN ${jsonData.sltn_tble_nm} ON ${jsonData.sltn_tble_nm}.enty_id=${jsonData.etry_id} AND ${jsonData.sltn_tble_nm}.a_in =1 AND ${jsonData.sltn_tble_nm}.enty_ky=${main_alias}.${jsonData.prmry_ky_nm}`
         WHERE_KEY=` AND ${jsonData.sltn_tble_nm}.clnt_id=${clnt_id}`
    }else if(jsonData.scpe_hndlr_tx ==='client-specific'){
            // clnt_id in where class
             WHERE_KEY=` AND ${main_alias}.clnt_id=${clnt_id}`
    }

    if(jsonData.hrchy_bsd_dta_in === 1){
        console.log("Heirarchy based data filteration")
    }

    

    const selectedColumns =[];
    // Filter the columns where slct_clmn_in is 1
    data.forEach(column => {
        if ((column.lst_clmn_in === 1 || column.prmry_ky_in ===1)) {
            if(column.tble_clmn_nm.endsWith('_ts')){
                selectedColumns.push( `DATE_FORMAT(${column.tble_clmn_nm},'%d-%m-%Y %H:%i') as ${column.tble_clmn_nm}`);
            }else if(column.tble_clmn_nm.endsWith('_dt')){
                selectedColumns.push( `DATE_FORMAT(${column.tble_clmn_nm},'%d-%m-%Y') as ${column.tble_clmn_nm}`);
            }else
            selectedColumns.push(column.tble_clmn_nm)
            if(column.tble_clmn_nm == 'sqnce_id'){
                ORDER_BY=` ORDER BY ${main_alias}.sqnce_id`
            }
        }
    });
    // const selectedColumns = data
    //   .filter(column => (column.lst_clmn_in === 1 || column.prmry_ky_in ===1))
    //   .map(column => {column.tble_clmn_nm});
    
    // Create the SELECT statement
    //const selectStatement = `SELECT ROW_NUMBER() OVER ( ORDER BY  ${jsonData.prmry_ky_nm}) as sno,${selectedColumns.join(', ')} FROM ${tableName} ${WHERE_KEY} WHERE a_in=1;`;
    const selectStatement = `SELECT ${selectedColumns.join(', ')},DATE_FORMAT(CURRENT_TIMESTAMP(),'%d-%m-%Y %H:%i') as s_ts FROM ${tableName} as ${main_alias} ${JOIN_TABLES}  WHERE ${main_alias}.a_in=1 ${WHERE_KEY} ${ORDER_BY};`;
    console.log("LIST selectStatement :: "+selectStatement)
    return selectStatement;
  }

/**************************************************************************************
* Controller     : gen_Ins_sql
* Parameters     : 
* Description    : To Add Attachments
* Change History :
* 08/SEP/2024    - Sunil Mulagada - Initial Function
*
***************************************************************************************/
exports.gen_Ins_sql = function(req,jsonData, data) {
    const columns = [];
    const values = [];
    const metadata = jsonData.columns; // If it's already a parsed object
    const isQuoted = (str) => str.startsWith("'") && str.endsWith("'");
    // Get the table name from the first entry
    const tableName = jsonData.etry_tble_nm;

    // Iterate over the metadata to build columns and values
    metadata.forEach(item => {
        
        const column = item.tble_clmn_nm;
        //console.log(column)
        const value = data[column];  // Get the value from the data object
        
        // Only add to the query if the column exists in the data
        if (value !== undefined && value !== null && item.incmt_in==0) {
            columns.push(column);
            // Handle different data types (e.g., strings should be quoted)
            const safeValue = isQuoted(value) ? value : `'${value}'`;
            if (typeof value === 'string') {
                values.push(`${safeValue}`);
            } else {
                values.push(value);
            }
        }
    });

    // Generate the INSERT SQL query
    const columnsList = columns.join(", ");
    const valuesList = values.join(", ");
    
    const query = `INSERT INTO ${tableName} (${columnsList},i_ts) VALUES (${valuesList},CURRENT_TIMESTAMP());`;
    
    return query;
}
/**************************************************************************************
* Controller     : gen_Update_sql
* Parameters     : 
* Description    : To Add Attachments
* Change History :
* 08/SEP/2024    - Sunil Mulagada - Initial Function
*
***************************************************************************************/
exports.gen_Update_sql = function (req,jsonData, data,ky_val) {
    console.log('In gen_Update_sql')
    const setStatements = [];
    const whereConditions = [];
    const metadata = jsonData.columns; // If it's already a parsed object
    // const isQuoted = (str) => str.startsWith("'") && str.endsWith("'");
    const isQuoted = (str) => typeof str === 'string' && str.startsWith("'") && str.endsWith("'");

    // Get the table name from the first entry
    const tableName = jsonData.etry_tble_nm;

    // Iterate over the metadata to build the SET clauses and WHERE conditions
    console.log(metadata,"metadata")
    metadata.forEach(item => {
        const column = item.tble_clmn_nm;
        const value = data[column];  // Get the value from the data object
     //   console.log(column+" === > "+value)
        if(item.prmry_ky_in === 1){
            whereConditions.push(`${column} = ${ky_val}`);
        }
        // Only add to the query if the column exists in the data
        if (value !== undefined && value !== null) {
            // Handle primary key condition
            if (item.prmry_ky_in === 1) {
              //  console.log("Primary key -- "+column)
                // Add to WHERE clause (primary key column)
                const safeValue = isQuoted(value) ? value : `'${value}'`;
                if (typeof value === 'string') {
                    whereConditions.push(`${column} = ${safeValue}`);
                } else {
                    whereConditions.push(`${column} = ${value}`);
                }
            } else {
                const safeValue = isQuoted(value) ? value : `'${value}'`;
                // Add to SET clause (non-primary key column)
                if (typeof value === 'string') {
                    setStatements.push(`${column} = ${safeValue}`);
                } else {
                    setStatements.push(`${column} = ${value}`);
                }
            }
        }
    });

    // Check if there's at least one set statement and one primary key
    if (setStatements.length === 0) {
        throw new Error("No valid columns to update.");
    }
    if (whereConditions.length === 0) {
        throw new Error("No primary key found for WHERE clause.");
    }

    // Generate the UPDATE SQL query
    const setClause = setStatements.join(", ");
    const whereClause = whereConditions.join(" AND ");
    
    const query = `UPDATE ${tableName} SET ${setClause},u_ts = CURRENT_TIMESTAMP() WHERE ${whereClause} AND a_in=1;`;
    
    return query;
}
/**************************************************************************************
* Controller     : gen_Delete_sql
* Parameters     : 
* Description    : To Add Attachments
* Change History :
* 08/SEP/2024    - Sunil Mulagada - Initial Function
*
***************************************************************************************/
exports.gen_Del_sql = function (req,jsonData, ky_val) {
    console.log('In gen_Delete_sql')

    
    // Get the table name from the first entry
    const tableName = jsonData.etry_tble_nm;

    // Iterate over the metadata to build the SET clauses and WHERE conditions


    // Check if there's at least one set statement and one primary key

    if (jsonData.prmry_ky_nm.length === 0) {
        throw new Error("No primary key found for WHERE clause.");
    }


   // console.log("In generating delete statement");
    //console.log(req.user)
    const dlte_usr_dtl = (req.user === undefined) ? '' : `,dlte_usr_id=${req.user.usr_id}`
   // const whereClause = (req.clnt_id === undefined) ? '':' AND clnt_id='+req.clnt_id;

    const query = `UPDATE ${tableName} SET a_in = 0,d_ts = CURRENT_TIMESTAMP()${dlte_usr_dtl} WHERE ${jsonData.prmry_ky_nm}=${ky_val} AND a_in=1 ;`;
    
    return query;
}
/**************************************************************************************
* Controller     : gen_UnDel_sql
* Parameters     : 
* Description    : To Add Attachments
* Change History :
* 08/SEP/2024    - Sunil Mulagada - Initial Function
*
***************************************************************************************/
exports.gen_UnDel_sql = function (req,jsonData, ky_val) {
    console.log('In gen_UnDel_sql')

    
    // Get the table name from the first entry
    const tableName = jsonData.etry_tble_nm;

    // Iterate over the metadata to build the SET clauses and WHERE conditions


    // Check if there's at least one set statement and one primary key

    if (jsonData.prmry_ky_nm.length === 0) {
        throw new Error("No primary key found for WHERE clause.");
    }


    
    const updte_usr_id = (req.usr_id === undefined) ? '' : `,updte_usr_id=${req.usr_id}`
    const whereClause = (req.clnt_id === undefined) ? '':' AND clnt_id='+req.clnt_id;

    const query = `UPDATE ${tableName} SET a_in = 1,d_ts = NULL,u_ts=CURRENT_TIMESTAMP() ${updte_usr_id} WHERE ${jsonData.prmry_ky_nm}=${ky_val} AND a_in=1 ${whereClause};`;
    
    return query;
}
/**************************************************************************************
* Controller     : gen_Search_sql
* Parameters     : 
* Description    : To Add Attachments
* Change History :
* 08/SEP/2024    - Sunil Mulagada - Initial Function
*
***************************************************************************************/
exports.gen_Search_sql = function (req,jsonData, data,list_in) {
    //console.log("In -------->>>>>>>gen_Search_sql")
   
   // function generateSelectQuery(metadata, tableName, data) {
        const whereConditions = [];
        const tableName = jsonData.etry_tble_nm;
        const metadata = jsonData.columns; 
        const main_alias = "A"+jsonData.etry_id;

        // console.log("tableName::: "+tableName)
        // console.log("metadata.length :: "+metadata.length)
        // console.log("data")
        // console.log(data)
        const selectedColumns =[];
        let WHERE_KEY='';
        let JOIN_TABLES='';
        // Filter the columns where slct_clmn_in is 1
       metadata.forEach(column => {
        try{
           // console.log("metadata.forEach ******=========>");
           // console.log("list_in :: "+list_in+" -- column.lst_clmn_in::"+column.lst_clmn_in+" column.tble_clmn_nm ::"+column.tble_clmn_nm);
            if((list_in==false) || (column.lst_clmn_in === 1)){
                if ((column.slct_clmn_in === 1 || column.prmry_ky_in ===1)) {
                    if(column.tble_clmn_nm.endsWith('_ts')){
                        selectedColumns.push( `DATE_FORMAT(${main_alias}.${column.tble_clmn_nm},'%d-%m-%Y %H:%i') as ${column.tble_clmn_nm}`);
                    }else if(column.tble_clmn_nm.endsWith('_dt')){
                        selectedColumns.push( `DATE_FORMAT(${main_alias}.${column.tble_clmn_nm},'%d-%m-%Y') as ${column.tble_clmn_nm}`);
                    }else
                        selectedColumns.push(main_alias+"."+column.tble_clmn_nm)
                }
            }
            if(!(column.rfrne_etry_nm === null)){
                let ref_cls = column.rfrne_lst_clmn_nm.split(",");
                ref_cls.forEach(refcol => {
                    if ((column.slct_clmn_in === 1 || column.prmry_ky_in ===1) && ((list_in==false) || (column.lst_clmn_in === 1))) {
                       // console.log(" A"+column.rfrne_etry_id+"."+refcol)
                        selectedColumns.push(" A"+column.rfrne_etry_id+"."+refcol);
                    }
                    
                })
    
            // console.log(`${JOIN_TABLES} JOIN ${column.rfrne_etry_nm} as A${column.rfrne_etry_id} ON A${column.rfrne_etry_id}.${column.tble_clmn_nm}=${main_alias}.${column.rfrne_clmn_nm}`)
                JOIN_TABLES=`${JOIN_TABLES} JOIN ${column.rfrne_etry_nm} as A${column.rfrne_etry_id} ON A${column.rfrne_etry_id}.${column.tble_clmn_nm}=${main_alias}.${column.rfrne_clmn_nm}`
            }
            
            if(!(key===undefined || key=== null) && (column.prmry_ky_in ===1)){
                // console.log("******************")
                WHERE_KEY='AND '+main_alias+"."+column.tble_clmn_nm+'='+key
            }
    

        }catch(e){
            console.log(e)
        }

        });

        // Helper function to check if a string is already quoted
        const isQuoted = (str) => str.startsWith("'") && str.endsWith("'");
        const removeQuotes = (str) => isQuoted(str) ? str.slice(1, -1) : str;
        // Iterate over the metadata to build the WHERE conditions
        metadata.forEach(item => {
            const column = item.tble_clmn_nm;
           // console.log("Searching for column ::"+column +" with item.srch_clmn_in ::"+item.srch_clmn_in)
            const value = data[column];  // Get the value from the data object
           // console.log("data[column] :: "+value)
            // Searchable or reference columns with values
            if (value !== undefined && value !== null && (item.srch_clmn_in==1 || !(item.rfrne_etry_nm === null))) {
              //  console.log(item)
                // Determine if the column is a string based on its data type
                if (typeof value === 'string') {
                    // Check if the value is already enclosed in quotes, if not add them
                    let safeValue = isQuoted(value) ? value : `'${value}'`
                    // if more than max length truncating after max length
                    if(!(item.chr_mx_vle_ct === null) && safeValue.slice(1, -1).length>item.chr_mx_vle_ct){
                        safeValue=`'${safeValue.slice(1, -1).slice(0,item.chr_mx_vle_ct)}'`
                    }
                    // Use LIKE for strings with wildcard for partial matching
                    whereConditions.push(`${column} LIKE '%${safeValue.slice(1, -1)}%'`);  // Use slice to remove extra quotes in LIKE
                } else {
                    // Use equality for non-strings
                    if (typeof value === 'string') {
                        const safeValue = isQuoted(value) ? value : `'${value}'`;
                        whereConditions.push(`${main_alias}.${column} = ${safeValue}`);
                    } else {
                        whereConditions.push(`${main_alias}.${column} = ${value}`);
                    }
                }
            }
        });
    
        // If no valid WHERE conditions, return a SELECT without WHERE clause
        const whereClause = whereConditions.length > 0 ? "WHERE " + whereConditions.join(" AND ") +` AND ${main_alias}.a_in=1;`: "WHERE 1=2";
    
        // Generate the SELECT SQL query
        const query = `SELECT  ${selectedColumns.join(', ')},DATE_FORMAT(CURRENT_TIMESTAMP(),'%d-%m-%Y %H:%i') as s_ts  FROM ${tableName}  as ${main_alias} ${JOIN_TABLES} ${whereClause} `;
    
        return query;
    }
    
    
/*********
 * 
 * 
 */


/**************************************************************************************
* Controller     : gen_Grid_Dtls
* Parameters     : 
* Description    : To Add Attachments
* Change History :
* 08/SEP/2024    - Sunil Mulagada - Initial Function
*
***************************************************************************************/
exports.gen_Grid_Dtls = function (jsonData, data) {
    console.log('In gen_Grid_Dtls')
    const setStatements = [];
    const whereConditions = [];
    const metadata = jsonData.columns; // If it's already a parsed object
    
    // Get the table name from the first entry
    const tableName = jsonData.etry_tble_nm;

    // Iterate over the metadata to build the SET clauses and WHERE conditions
    metadata.forEach(item => {
        const column = item.tble_clmn_nm;
        const value = data[column];  // Get the value from the data object
     //   console.log(column+" === > "+value)

        // Only add to the query if the column exists in the data
        if (value !== undefined && value !== null) {
            // Handle primary key condition
            if (item.prmry_ky_in === 1) {
              //  console.log("Primary key -- "+column)
                // Add to WHERE clause (primary key column)
                if (typeof value === 'string') {
                    whereConditions.push(`${column} = '${value}'`);
                } else {
                    whereConditions.push(`${column} = ${value}`);
                }
            } 
        }
    });

    // Check if there's at least one set statement and one primary key

    if (whereConditions.length === 0) {
        throw new Error("No primary key found for WHERE clause.");
    }

    // Generate the UPDATE SQL query
    const setClause = setStatements.join(", ");
    const whereClause = whereConditions.join(" AND ");
    const upd_usr_dtl = (req.usr_id === undefined) ? '' : `,upd_usr_dtl=${req.usr_id}`
    const query = `UPDATE ${tableName} SET a_in = 0,d_ts = CURRENT_TIMESTAMP()${upd_usr_dtl} WHERE ${whereClause} AND a_in=1;`;
    
    return query;
}

/**************************************************************************************
* Controller     : gen_Screen_Dtls
* Parameters     : 
* Description    : To Add Attachments
* Change History :
* 08/SEP/2024    - Sunil Mulagada - Initial Function
*
***************************************************************************************/
function gen_Screen_Dtls(jsonData, data) {
    console.log('In gen_Screen_Dtls')
    const setStatements = [];
    const whereConditions = [];
    const metadata = jsonData.columns; // If it's already a parsed object
    
    // Get the table name from the first entry
    const tableName = jsonData.etry_tble_nm;

    // Iterate over the metadata to build the SET clauses and WHERE conditions
    metadata.forEach(item => {
        const column = item.tble_clmn_nm;
        const value = data[column];  // Get the value from the data object
     //   console.log(column+" === > "+value)

        // Only add to the query if the column exists in the data
        if (value !== undefined && value !== null) {
            // Handle primary key condition
            if (item.prmry_ky_in === 1) {
              //  console.log("Primary key -- "+column)
                // Add to WHERE clause (primary key column)
                if (typeof value === 'string') {
                    whereConditions.push(`${column} = '${value}'`);
                } else {
                    whereConditions.push(`${column} = ${value}`);
                }
            } 
        }
    });

    // Check if there's at least one set statement and one primary key

    if (whereConditions.length === 0) {
        throw new Error("No primary key found for WHERE clause.");
    }

    // Generate the UPDATE SQL query
    const setClause = setStatements.join(", ");
    let whereClause = whereConditions.join(" AND ");
    const upd_usr_dtl = (req.usr_id === undefined) ? '' : `,dlte_usr_id=${req.usr_id}`
    whereClause = (req.clnt_id === undefined) ? whereClause : whereClause+' AND clnt_id='+req.clnt_id;
    const query = `UPDATE ${tableName} SET a_in = 0,d_ts = CURRENT_TIMESTAMP()${upd_usr_dtl} WHERE ${whereClause} AND a_in=1;`;
    
    return query;
}
exports.gen_Screen_Dtls = gen_Screen_Dtls;


/**************************************************************************************
* Controller     : gen_Permission_Dtls
* Parameters     : 
* Description    : To Add Attachments
* Change History :
* 08/SEP/2024    - Sunil Mulagada - Initial Function
*
***************************************************************************************/
function gen_Permission_Dtls(jsonData, data) {
    console.log('In gen_Permission_Dtls')
    const setStatements = [];
    const whereConditions = [];
    const metadata = jsonData.columns; // If it's already a parsed object
    
    // Get the table name from the first entry
    const tableName = jsonData.etry_tble_nm;

    // Iterate over the metadata to build the SET clauses and WHERE conditions
    metadata.forEach(item => {
        const column = item.tble_clmn_nm;
        const value = data[column];  // Get the value from the data object
     //   console.log(column+" === > "+value)

        // Only add to the query if the column exists in the data
        if (value !== undefined && value !== null) {
            // Handle primary key condition
            if (item.prmry_ky_in === 1) {
              //  console.log("Primary key -- "+column)
                // Add to WHERE clause (primary key column)
                if (typeof value === 'string') {
                    whereConditions.push(`${column} = '${value}'`);
                } else {
                    whereConditions.push(`${column} = ${value}`);
                }
            } 
        }
    });

    // Check if there's at least one set statement and one primary key

    if (whereConditions.length === 0) {
        throw new Error("No primary key found for WHERE clause.");
    }

    // Generate the UPDATE SQL query
    const setClause = setStatements.join(", ");
    const whereClause = whereConditions.join(" AND ");
    
    const query = `UPDATE ${tableName} SET a_in = 0,d_ts = CURRENT_TIMESTAMP() WHERE ${whereClause} AND a_in=1;`;
    
    return query;
}
exports.gen_Permission_Dtls = gen_Permission_Dtls;


/**************************************************************************************
* Controller     : gen_vld_Dtls
* Parameters     : 
* Description    : To Add Attachments
* Change History :
* 08/SEP/2024    - Sunil Mulagada - Initial Function
*
***************************************************************************************/
function gen_vld_Dtls(jsonData) {
   // console.log('In gen_vld_Dtls');
    let vldtns = {"ins":[],"del":[],'src':[],'unq':[]};
try{
    const metadata = jsonData.columns; // If it's already a parsed object
     
    // Iterate over the metadata to build the SET clauses and WHERE conditions
    metadata.forEach(item => {
        try{
            if(item.prmry_ky_in === 1){
                local_tables.details.etry_kys[jsonData.etry_tble_nm]={"ky":item.tble_clmn_nm,"etry_id":jsonData.etry_id};

                vldtns.del.push({ "field": 'hndlr_tx', "type": 'description', "required": true, "name": 'URL',"mx_ln":120,"mn_ln":0});
                vldtns.del.push({ "field": 'id', "type": item.vldtr_hndlr_tx, "required": (item.rqrd_in==1) ?true:false, "name": item.lbl_nm });
               // vldtns.upd.push({ "field": item.tble_clmn_nm, "type": item.vldtr_hndlr_tx, "required": (item.rqrd_in==1) ?true:false, "name": item.lbl_nm });
            }else 
            if(item.srce_id === 1){
                    if(item.ip_unq_in === 1){
                        vldtns.unq.push({ "flds": item.tble_clmn_nm,  "nm": item.lbl_nm } );
                    }
                    vldtns.ins.push({ "field": item.tble_clmn_nm, "type": item.vldtr_hndlr_tx, "required": (item.rqrd_in==1) ?true:false, "name": item.lbl_nm ,"mx_ct":item.chr_mx_vle_ct,"mn_ct":item.chr_mn_vle_ct});
                    vldtns.src.push({ "field": item.tble_clmn_nm, "type": item.vldtr_hndlr_tx, "required": false, "name": item.lbl_nm ,"mx_ct":item.chr_mx_vle_ct,"mn_ct":item.chr_mn_vle_ct});
                 //   vldtns.upd.push({ "field": item.tble_clmn_nm, "type": item.vldtr_hndlr_tx, "required": (item.rqrd_in==1) ?true:false, "name": item.lbl_nm });
                
            }
            // console.log(item.tble_clmn_nm.endsWith('_ts'))
            //-- date
            if(item.tble_clmn_nm.endsWith('_ts')){
                vldtns.src.push({ "field": "sf_"+item.tble_clmn_nm, "type": item.vldtr_hndlr_tx, "required": false, "name": item.lbl_nm ,"mx_ct":item.chr_mx_vle_ct,"mn_ct":item.chr_mn_vle_ct});
                vldtns.src.push({ "field": "ef_"+item.tble_clmn_nm, "type": item.vldtr_hndlr_tx, "required": false, "name": item.lbl_nm ,"mx_ct":item.chr_mx_vle_ct,"mn_ct":item.chr_mn_vle_ct});
            }else if(item.tble_clmn_nm.endsWith('_dt')){
                vldtns.src.push({ "field": "sf_"+item.tble_clmn_nm, "type": item.vldtr_hndlr_tx, "required": false, "name": item.lbl_nm ,"mx_ct":item.chr_mx_vle_ct,"mn_ct":item.chr_mn_vle_ct});
                vldtns.src.push({ "field": "ef_"+item.tble_clmn_nm, "type": item.vldtr_hndlr_tx, "required": false, "name": item.lbl_nm ,"mx_ct":item.chr_mx_vle_ct,"mn_ct":item.chr_mn_vle_ct});
            }
        }catch(e){
            console.log(e)
        }
   


    });
    }catch(e){
        console.error(e)
    }
    
    

    
    return vldtns;
}
exports.gen_vld_Dtls = gen_vld_Dtls;
