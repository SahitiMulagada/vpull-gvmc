// Standard Inclusions
var log = require(appRoot + '/utils/logmessages');
var std = require(appRoot + '/utils/standardMessages');
var sqldb = require(appRoot + '/config/db.config');
var df = require(appRoot + '/utils/dflower.utils');
var cntxtDtls = df.getModuleMetaData(__dirname, __filename);

/**************************************************************************************
* Controller     : getModuleMetaData
* Parameters     : None
* Description    : Get Module Related Metadata and generates the  File Code
* Change History :
* 11/29/2016    - Sunil Mulagada - Initial Function
* 12/30/2016    - Sunil Mulagada - Added A condition if callback is not send. Then it returns a Promise
***************************************************************************************/
execQuery = function (ConPool, Qry, cntxtDtls, callback) {


      // console.log(Qry, 'Hemaaaaaaaaaaaaaaaaaaaaaaaaaaaaa')



      if (callback && typeof callback == "function") {


            ConPool.getConnection(function (err, connection) {    // get connection from Connection Pool 
                  if (err) { log.db.conError(cntxtDtls, Qry, err.code, err.fatal); callback(err, null); return err; }
                  // Execute the query
                  connection.query(Qry, function (err, rows) {
                        connection.release();                  // Release connection back to Pool  
                        if (err) { console.error("Connection error"); log.db.qryError(cntxtDtls, Qry, err.code, err.sqlMessage); callback(true, null); return; } // Handle Query Errors          
                        callback(false, rows);                 // Send the results back  
                        return;
                  });
            });
      } else {


            return new Promise(function (resolve, reject) {
                  if (containsDDL(Qry)) {

                        log.db.qryError(cntxtDtls, Qry, 'DDL_FOUND', 'DDL Statement found');
                        reject({ "err_status": std.message.DB_QUERY_ISSUE.code, "err_message": std.message.DB_QUERY_ISSUE.message });
                  } else {


                        // console.log(containsDDL(Qry))
                        // console.log('sunithaaaaaaaaaaaaaaaaa')
                        const qry_str = removeExtraSpacesExceptWithinQuotes(Qry);
                        // Extract information from the SQL query
                        const operation = getOperationFromSQL(qry_str); // Determine the type of operation (insert, update, delete)
                        const tables = extractTablesFromSQL(qry_str); // Extract the tables involved in the query

                        const logEntry = {
                              user: 1,
                              timestamp: new Date(),
                              operation: operation,
                              tables: tables,
                              sqlQuery: qry_str
                        };
                        // console.log(logEntry)
                        if (0 && operation == 'UPDATE') {
                              console.log("Update Statement");
                              let update_changes;

                              getDataBeforeAndAfterUpdate(ConPool, Qry, (error, data) => {
                                    if (error && (data['err_status'] == 609)) { // -- Table not registered
                                          // console.log("\n\n\n =====> Table not defined in registry");
                                          ConPool.getConnection(function (err, connection) {    // get connection from Connection Pool 
                                                if (err) {
                                                      log.db.conError(cntxtDtls, Qry, err.code, err.fatal);
                                                      reject({ "err_status": std.message.DB_CONNECTION_ISSUE.code, "err_message": std.message.DB_CONNECTION_ISSUE.message });
                                                } else {
                                                      // Execute the query
                                                      connection.query(Qry, function (err, rows) {
                                                            connection.release();                  // Release connection back to Pool  
                                                            // console.log(err.sqlMessage)
                                                            if (err) {
                                                                  log.db.qryError(cntxtDtls, Qry, err.code, err.sqlMessage);
                                                                  reject({ "err_status": std.message.DB_QUERY_ISSUE.code, "err_message": std.message.DB_QUERY_ISSUE.message });
                                                            } // Handle Query Errors 
                                                            else {
                                                                  resolve(rows);                 // Send the results back  
                                                            }
                                                      }); // End of Qry Execuiton
                                                }

                                          }); // End of get Connection
                                    } else if (error) {
                                          reject({ "err_status": data['err_status'], "err_message": data['err_message'] });
                                    } else {  // If table is registered 
                                          update_changes = data;
                                          //  console.log("+++++++++++++update_changes++++++++++++++++++++++++=")
                                          //  console.log(update_changes)
                                          function isEmptyObject(arg) {
                                                return typeof arg === 'object' && Object.keys(arg).length === 0;
                                          }

                                          if (isEmptyObject(update_changes)) {
                                                // console.log("No updates +++++++++++>>>>>>>>")
                                                reject({ "err_status": std.message.NOCHANGE_UPDATE.code, "err_message": std.message.NOCHANGE_UPDATE.message });
                                          } else {
                                                ConPool.getConnection(function (err, connection) {    // get connection from Connection Pool 
                                                      if (err) {
                                                            log.db.conError(cntxtDtls, Qry, err.code, err.fatal);
                                                            reject({ "err_status": std.message.DB_CONNECTION_ISSUE.code, "err_message": std.message.DB_CONNECTION_ISSUE.message });
                                                      } else {
                                                            // Execute the query
                                                            connection.query(Qry, function (err, rows) {
                                                                  connection.release();                  // Release connection back to Pool  
                                                                  // console.log(err.sqlMessage)
                                                                  if (err) {
                                                                        log.db.qryError(cntxtDtls, Qry, err.code, err.sqlMessage);
                                                                        reject({ "err_status": std.message.DB_QUERY_ISSUE.code, "err_message": std.message.DB_QUERY_ISSUE.message });
                                                                  } // Handle Query Errors 
                                                                  else {
                                                                        resolve(rows);                 // Send the results back  
                                                                  }
                                                            }); // End of Qry Execuiton
                                                      }

                                                }); // End of get Connection
                                          }
                                    }
                              });

                        } else
                              ConPool.getConnection(function (err, connection) {    // get connection from Connection Pool 
                                    if (err) {
                                          log.db.conError(cntxtDtls, Qry, err.code, err.fatal);
                                          reject({ "err_status": std.message.DB_CONNECTION_ISSUE.code, "err_message": std.message.DB_CONNECTION_ISSUE.message });
                                    } else {
                                          // Execute the query
                                          connection.query(Qry, function (err, rows) {
                                                connection.release();                  // Release connection back to Pool  
                                                // console.log(err.sqlMessage)
                                                if (err) {
                                                      log.db.qryError(cntxtDtls, Qry, err.code, err.sqlMessage);
                                                      reject({ "err_status": std.message.DB_QUERY_ISSUE.code, "err_message": std.message.DB_QUERY_ISSUE.message });
                                                } // Handle Query Errors 
                                                else {
                                                      resolve(rows);                 // Send the results back  
                                                }
                                          }); // End of Qry Execuiton
                                    }

                              }); // End of get Connection

                  }


            }); // End of Promise
      } // End of Else

};
exports.execQuery = execQuery;

containsDDL = function (sqlQuery) {
      const ddlKeywords = ['CREATE', 'DROP', 'ALTER'];
      const regex = new RegExp('\\b(' + ddlKeywords.join('|') + ')\\b', 'ig');

      // Remove strings from the SQL query
      const cleanSqlQuery = sqlQuery.replace(/'(?:[^'\\]|\\.)*'/g, '');

      // Check if any DDL keywords are present after removing strings
      return regex.test(cleanSqlQuery);
}
exports.containsDDL = containsDDL;
/**************************************************************************************
* Controller     : getNxtKey
* Parameters     : req,res()
* Description    : get notes
* Change History :
* 18/02/2020    -  Sunil Mulagada  - Initial Function
*
***************************************************************************************/
/*****************************************************************************
* Function : genWorkNumberMdl
* Description :
* Arguments : callback function
* 21/11/202    -  Sunil Mulagada  - Initial Function
******************************************************************************/
var genWorkNumberMdl = function (data, callback) {
      let QRY_TO_EXEC = '';
      let splt_cd = data['nu_gen_cd_tx'].split("$");
      let svm_clmn_cnd = '';
      let wrk_nu = 'W';
      let ml_svm_cd = '';
      let ml_wrd_cd = '';
      let mltpl_wrds_in = 0;
      let mltpl_svm_in = 0;
      if (data['mltpl_wrds_in'] == 1) {
            mltpl_wrds_in = 1;
            ml_wrd_cd = 'MW';
      }
      if (data['mltpl_svm_in'] == 1) {
            mltpl_svm_in = 1;
            ml_svm_cd = 'MS';
      }
      splt_cd.filter((k) => {
            if (k) {
                  if (k == 'svm_id') {
                        svm_clmn_cnd = ` (CASE WHEN ${mltpl_svm_in} = 1 THEN '${ml_svm_cd}' WHEN (s.svm_cd % 100) < 10 THEN CONCAT('0', (s.svm_cd % 100)) ELSE (s.svm_cd % 100) END)  as svm_cd,  `;
                  }
            }
      })

    

      QRY_TO_EXEC = `SELECT ${svm_clmn_cnd}
                  (CASE WHEN ${mltpl_wrds_in} = 1 THEN '${ml_wrd_cd}' WHEN (w.wrd_nu % 100) < 10 THEN CONCAT('0', (w.wrd_nu % 100)) ELSE (w.wrd_nu % 100) END)  as wrd_nu, 
                  y.yr_id, f.fnd_cd, n.wrk_ntre_cd, 
                  (CASE 
                  WHEN (COUNT(DISTINCT wr.wrk_id) + 1) < 10 THEN CONCAT('00', (COUNT(DISTINCT wr.wrk_id) + 1)) 
                  WHEN (COUNT(DISTINCT wr.wrk_id) + 1) < 99 THEN CONCAT('0', (COUNT(DISTINCT wr.wrk_id) + 1))
                  ELSE (COUNT(DISTINCT wr.wrk_id) + 1) END)  as wrk_sqnc
                  FROM adm_wrd_lst_t w 
                  LEFT JOIN adm_svm_lst_t s on s.svm_id = ${data.svm_id} 
                  LEFT JOIN wrk_lst_t wr on (CASE WHEN ${data.svm_id} IS NOT NULL THEN wr.svm_id ELSE wr.wrd_id END) = coalesce(${data.svm_id}, ${data.wrd_id}) 
                  LEFT JOIN gen_mnth_lst_t y on y.yr_id = ${data.yr_id}
                  LEFT JOIN wrk_fnd_lst_t f on f.wrk_fnd_id = ${data.fnd_id || null}
                  LEFT JOIN wrk_ntre_lst_t n on n.wrk_ntre_id = ${data.wrk_ntre_id || null} 
                  WHERE w.wrd_id = ${data.wrd_id} LIMIT 1`

      execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls, function (err, results) {
            if (results && results.length) {
                  results.filter((r) => {
                        if (r['svm_cd']) {
                              wrk_nu += `${r['svm_cd']}`;
                        }
                        if (r['wrd_nu']) {
                              wrk_nu += `${r['wrd_nu']}`;
                        }
                        if (r['yr_id']) {
                              wrk_nu += `${r['yr_id']}`;
                        }
                        if (r['fnd_cd']) {
                              wrk_nu += `${r['fnd_cd']}`;
                        }
                        else {
                              wrk_nu += `/--/`;
                        }
                        if (r['wrk_ntre_cd']) {
                              wrk_nu += `${r['wrk_ntre_cd']}`;
                        }
                        else {
                              wrk_nu += `--/`;
                        }
                        if (r['wrk_sqnc']) {
                              wrk_nu += `${r['wrk_sqnc']}`;
                        }

                  })
            }
            callback(err, { wrk_nu: wrk_nu.toUpperCase() });
            return;
      });
}


exports.getNxtKey = function (hndlr_tx, clnt_id, data) {
      return new Promise((resolve, reject) => {
            // console.log(len)
            getNxtKeyMdl(hndlr_tx, clnt_id, { user_id: null })
                  .then(function (results) {
                        console.log("RRRRRRRRRRRRRRRRRR ", results)
                        if (results && results.length) {

                              if (results[0][0]['nu_gen_cd_tx'] && data) {
                                    data['nu_gen_cd_tx'] = results[0][0]['nu_gen_cd_tx'];
                                    genWorkNumberMdl(data, (nu_err, nu_res) => {
                                          console.log("WORKKKKKKKKKKKKKKK ", nu_res)
                                          resolve(nu_res['wrk_nu'])
                                    })
                              }
                              else {
                                    resolve(JSON.parse(JSON.stringify(results[0][0].ky_id)));
                              }

                        }
                        else {
                              reject("key not found");
                        }

                  }).catch(function (error) {
                        console.log(" ERROR ", error)
                        reject(error);
                  });
      })
}




/*****************************************************************************
* Function      : extractTablesFromSQL
* Description   :
* Arguments     : callback function
* Change History :
* 18/02/2020    -  Sunil Mulagada  - Initial Function
* 
******************************************************************************/
extractTablesFromSQL = function (sql) {
      const tableNames = new Set();

      // Regular expressions to match table names in different types of SQL statements
      const tableRegex = /(?:FROM|JOIN|UPDATE|INTO)\s+([^\s]+)/ig; // For DML statements
      const grantRegex = /GRANT\s+.*\s+ON\s+([^\s]+)/ig; // For GRANT statements
      const revokeRegex = /REVOKE\s+.*\s+ON\s+([^\s]+)/ig; // For REVOKE statements

      // Extract table names from the SQL code
      let match;
      while ((match = tableRegex.exec(sql)) !== null) {
            tableNames.add(match[1]);
      }

      while ((match = grantRegex.exec(sql)) !== null) {
            tableNames.add(match[1]);
      }

      while ((match = revokeRegex.exec(sql)) !== null) {
            tableNames.add(match[1]);
      }

      return Array.from(tableNames);
}
exports.extractTablesFromSQL = extractTablesFromSQL;
/*****************************************************************************
* Function      : getOperationFromSQL
* Description   : 
* Arguments     : callback function
* Change History :
* 18/02/2020    -  Sunil Mulagada  - Initial Function
* 
******************************************************************************/
getOperationFromSQL = function (sqlQuery) {
      // Convert the SQL query to lowercase for case-insensitive comparison
      const lowercaseQuery = sqlQuery.toLowerCase();
      console.log(lowercaseQuery)
      // Check for keywords indicating the type of operation
      if (lowercaseQuery.includes('insert into')) {
            return 'INSERT';
      } else if (lowercaseQuery.includes('update')) {
            return 'UPDATE';
      } else if (lowercaseQuery.includes('delete from')) {
            // Check for additional conditions after 'DELETE FROM'
            const deleteFromIndex = lowercaseQuery.indexOf('delete from');
            const afterDeleteFrom = lowercaseQuery.substring(deleteFromIndex + 'delete from'.length);
            if (afterDeleteFrom.includes('where')) {
                  return 'DELETE WITH CONDITION';
            } else if (afterDeleteFrom.includes('join') || afterDeleteFrom.includes('select')) {
                  return 'DELETE WITH JOIN/SELECT';
            } else {
                  return 'FULL DELETE';
            }
      } else if (lowercaseQuery.includes('create ') || lowercaseQuery.includes('alter ') || lowercaseQuery.includes('drop ')) {
            return 'DDL';
      } else if (lowercaseQuery.includes('grant ') || lowercaseQuery.includes('revoke ')) {
            return 'DCL';
      } else if (lowercaseQuery.includes('truncate ')) {
            return 'TRUNCATE';
      } else if (lowercaseQuery.includes('select ')) {
            return 'SELECT';
      } else {
            // Default to 'unknown' if operation cannot be determined
            return 'unknown';
      }
}
exports.getOperationFromSQL = getOperationFromSQL;
exports.generateChangeLog = function (beforeChanges, afterChanges, targetTableDetails) {
      // Ignored columns
      const ignoredColumns = ["clnt_id", "u_ts", "i_ts", "d_ts", "insrt_usr_id", "crte_usr_id", "updte_usr_id"];

      // Extract the entry ID and primary key from the targetTableDetails
      const { etry_id: id, prmry_ky_lst: primaryKey } = targetTableDetails;

      // Initialize the result array
      let result = [];

      // Iterate through each item in the beforeChanges array
      for (let beforeChange of beforeChanges) {
            let primaryValue = beforeChange[primaryKey]; // Get the value of the primary key for this row

            let changesArray = [];
            let operation = "U"; // Default operation is "U" (update)

            // Loop through the fields in afterChanges and compare with the corresponding field in beforeChanges
            for (let key in afterChanges) {
                  if (ignoredColumns.includes(key)) {
                        continue; // Skip ignored columns
                  }

                  let beforeValue = beforeChange[key];
                  let afterValue = afterChanges[key].replace(/'/g, ""); // Remove single quotes from after values

                  // If the values are different, add the change to changesArray
                  if (beforeValue !== afterValue) {
                        changesArray.push([key, beforeValue, afterValue]);
                  }
            }

            // Check if the 'a_in' field is being changed
            if (!ignoredColumns.includes("a_in") && beforeChange.a_in !== undefined) {
                  if (beforeChange.a_in === 0 && afterChanges.a_in === 1) {
                        operation = "D"; // Set operation to "D" if a_in changes from 0 to 1
                  } else if (beforeChange.a_in === 1 && afterChanges.a_in === 0) {
                        operation = "R"; // Set operation to "R" if a_in changes from 1 to 0
                  }
            }

            // Add the row to the result if there are any changes
            if (changesArray.length > 0) {
                  result.push({
                        id: id,         // Set id from the target table details
                        ky: primaryKey, // Set primary key
                        v: primaryValue, // Primary key value
                        o: operation,   // Operation type
                        c: changesArray // The changes array
                  });
            }
      }

      return result;
}

/*****************************************************************************
* Function      : getDataBeforeAndAfterUpdate
* Description   : 
* Arguments     : callback function
* Change History :
* 18/02/2020    -  Sunil Mulagada  - Initial Function
* 
******************************************************************************/
// Import your SQL library here
// Example: const sqlLibrary = require('your-sql-library');
getDataBeforeAndAfterUpdate = async function (ConPool, updateQuery, callback) {
      // Parse the update query to get the set values and where conditions
      const updateQueryParts = updateQuery.toUpperCase().split(' WHERE ');
      //console.log(`updateQueryParts :: ${updateQueryParts[0]}`)
      const setValuesStr = updateQueryParts[0].toUpperCase().replace('UPDATE', '').replace('SET', '').trim();
      const whereConditionsStr = (updateQueryParts.length > 1) ? updateQueryParts[1].trim() : '';
      // Extract the table name from the update query
      const tableName = updateQueryParts[0].toUpperCase().match(/UPDATE\s+([\w]+)/i)[1];




      // Extract the set values from the update query
      const setValues = {};
      setValuesStr.split(',').forEach((setValueStr) => {
            const [fieldName, value] = setValueStr.trim().split('=');
            //const fieldNameTrimmed = fieldName.trim().split(' ')[1]; // Exclude table name from field name
            setValues[fieldName.trim().replace(tableName, "").trim()] = value.trim();
      });


      // Execute a select query to fetch the data before update
      const selectQuery = `SELECT * FROM ${tableName} WHERE ${whereConditionsStr}`;
      // console.log("Select ------------>>>")
      // console.log(selectQuery)
      // console.log("whereConditionsStr")
      // console.log(`${whereConditionsStr}`)
      // const dataBeforeUpdate = await sqlLibrary.executeQuery(selectQuery);
      let dataBeforeUpdate = [{}]

      let reg_table = local_tables.details.etry_kys[tableName];
      if (reg_table === undefined) {
            console.log("-------UN_REG_TABLE");
            callback(true, { "err_status": std.message.UN_REG_TABLE.code, "err_message": std.message.UN_REG_TABLE.message });
      } else
            ConPool.getConnection(function (err, connection) {    // get connection from Connection Pool 
                  if (err) {
                        log.db.conError(cntxtDtls, selectQuery, err.code, err.fatal);
                        callback(true, { "err_status": std.message.DB_CONNECTION_ISSUE.code, "err_message": std.message.DB_CONNECTION_ISSUE.message })
                        // reject({ "err_status": std.message.DB_CONNECTION_ISSUE.code, "err_message": std.message.DB_CONNECTION_ISSUE.message });
                  } else {
                        // Execute the query
                        connection.query(selectQuery, function (err, rows) {
                              connection.release();                  // Release connection back to Pool  
                              // console.log(rows)
                              if (err) {
                                    log.db.qryError(cntxtDtls, selectQuery, err.code, err.sqlMessage);
                                    callback(true, { "err_status": std.message.DB_QUERY_ISSUE.code, "err_message": std.message.DB_QUERY_ISSUE.message })
                                    // return ({ "err_status": std.message.DB_QUERY_ISSUE.code, "err_message": std.message.DB_QUERY_ISSUE.message });
                              } // Handle Query Errors 
                              else {

                                    dataBeforeUpdate = rows;                 // Send the results back  
                                    // console.log("Data before update ------------>>>")
                                    console.log(dataBeforeUpdate);
                                    // console.log("data after changes");
                                    // console.log(setValues);
                                    // let test12 = 
                                    // console.log("Updates ========+++++++++")
                                    // console.log(test12);
                                    // console.log("local_tables.details.etry_kys[tableName]" )
                                    // console.log("tableName ::"+tableName)
                                    // console.log(local_tables.details.etry_kys[tableName])
                                    let ky_val = local_tables.details.etry_kys[tableName]['ky'];
                                    let etry_id = local_tables.details.etry_kys[tableName]['etry_id'];
                                    // console.log("dataBeforeUpdate[ky_val] ::"+dataBeforeUpdate[ky_val])
                                    // console.log("etry_id ::"+etry_id)
                                    console.log("ky_val ::" + ky_val)
                                    if (ky_val === undefined) {
                                          callback(true, null)
                                    }
                                    else
                                          callback(false, exports.generateChangeLog(rows, setValues, { 'etry_id': etry_id, 'prmry_ky_lst': ky_val }))
                                    // return exports.generateChangeLog(rows,setValues,{'etry_id':123,'prmry_ky_lst':'gndr_id'});

                              }
                        }); // End of Qry Execuiton
                  }

            }); // End of get Connection



      //  console.log(dataBeforeUpdate)



}

exports.getDataBeforeAndAfterUpdate = getDataBeforeAndAfterUpdate;
/*****************************************************************************
* Function      : getNxtKeyMdl
* Description   : Execute query to get Next key value generated
* Arguments     : callback function
* Change History :
* 18/02/2020    -  Sunil Mulagada  - Initial Function
* 
******************************************************************************/
var getNxtKeyMdl = (ky_hndlr_tx, clnt_id, user, callback) => {
      let clnt_cnd = '';
      if (clnt_id) {
            clnt_cnd = ` AND clnt_id = ${clnt_id} `;
      }
      var QRY_TO_EXEC = [`SELECT ky_id, nu_gen_cd_tx from ky_sqnce_dtl_t WHERE  ky_hndlr_tx= '${ky_hndlr_tx}' ${clnt_cnd} FOR UPDATE`
            , `UPDATE ky_sqnce_dtl_t SET ky_id=ky_id+1 WHERE  ky_hndlr_tx= '${ky_hndlr_tx}' ${clnt_cnd} `];
      console.log(QRY_TO_EXEC, "getNxtKeyMdl")
      if (callback && typeof callback == "function")
            execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls, function (err, results) {
                  callback(err, results);
                  return;
            });
      else
            return execTrnsctnQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls, user);
}

/**************************************************************************************
* Controller     : executeEachTransQuery
* Parameters     : req,res()
* Description    : Execute each query for a transaction
* Change History :
* 18/02/2020    -  Sunil Mulagada  - Initial Function
*
***************************************************************************************/
function executeEachTransQuery(connection, query, qry_rslts, ConPool, cntxtDtls, userDtls, callback) {
      if (!query) { return callback(false, qry_rslts); }
      // Execute the query
      connection.query(query, function (err, rows) {
            if (err) callback(err, null);
            if (rows) qry_rslts.push(rows);
            callback(false, qry_rslts);
      });
}

function executeEachQuery(query, qry_rslts, ConPool, cntxtDtls, userDtls, callback) {
      let audit = false;
      if (!query) { return callback(false, qry_rslts); }

      // var qryEle = sqlParser.sql2ast(query);
      // console.log(qryEle);

      // if(typeof audit_sqltable_lst !== 'undefined')
      // if (audit_sqltable_lst && audit_sqltable_lst.length) {
      //       for (var i = 0; i < audit_sqltable_lst.length; i++) {
      //             for (var j = 0; j < qryEle.TABLES.length; j++) {
      //                   if (audit_sqltable_lst[i].tbl_nm == qryEle.TABLES[j].name) {
      //                         audit = audit_sqltable_lst[i];
      //                   }
      //             }
      //       }
      // }
      // console.log('Audit ::: ', audit ? true : false);
      if (audit) {
            execAdtQry(qryEle, query, audit, ConPool, cntxtDtls, userDtls, (err, results) => {
                  if (err) callback(err, null);
                  if (results) qry_rslts.push(results);
                  callback(false, qry_rslts);
            })
      } else {
            conn_execSQL(query, ConPool, cntxtDtls, function (err, results) {
                  if (err) callback(err, null);
                  if (results) qry_rslts.push(results);
                  callback(false, qry_rslts);
            });
      }
}

function execAdtQry(qryEle, query, audit, ConPool, cntxtDtls, userDtls, callback) {
      // console.log('In AdtQry_fn');
      var qry_typ = qryEle.TYPE;
      var tbl_nm = qryEle.TABLES[0].name + ' ' + qryEle.TABLES[0].clauses;
      var joins = qryEle.JOINS || '';
      var where = qryEle.WHERE ? ' where ' + qryEle.WHERE : '';

      var previous_record = [];
      // console.log(qryEle);

      if (qry_typ == 'SELECT' || qry_typ == 'INSERT') {
            var get_records = `select count(*) as count from ${tbl_nm} ${joins} ${where}`;
            // console.log(get_records);

            conn_execSQL(get_records, ConPool, cntxtDtls, function (pq_err, results) {
                  if (pq_err) {
                        callback(pq_err, results);
                        return;
                  }
                  previous_record = results;
                  // console.log('previous_record', previous_record.length);

                  if (qry_typ == 'SELECT') {
                        if (audit.max_slct && audit.max_slct < previous_record.length) {
                              cconsole.error(std.message.LIMIT_EXCEED_ERROR.message);
                              callback(true, 0);
                              return;
                        }
                  } else if (qry_typ == 'INSERT') {
                        if (audit.max_insrt && audit.max_insrt < previous_record.length) {
                              cconsole.error(std.message.LIMIT_EXCEED_ERROR.message);
                              callback(true, 0);
                              return;
                        }
                  }
                  // Execute actual query
                  conn_execSQL(query, ConPool, cntxtDtls, function (err, results) {
                        if (err) {
                              callback(err, results);
                              return;
                        }
                        // console.log(audit);
                        var adt_qry = `insert into adt_sql_dtl_t (tbl_id, prmry_ky_vl, old_rcrd, nw_rcrd, qry_tx, adt_usr_id, i_ts) VALUES (${audit.tbl_id},null, null , null, ${JSON.stringify(query)}, ${userDtls ? userDtls.mrcht_usr_id : 0}, current_timestamp());`;
                        // console.log(adt_qry);
                        conn_execSQL(adt_qry, ConPool, cntxtDtls, function (adt_err, adt_results) {
                              if (adt_err) {
                                    callback(adt_err, adt_results);
                                    return;
                              }
                              callback(err, results);
                        });
                  })
            })
      }
      else if (qry_typ == 'UPDATE' || qry_typ == 'DELETE') {
            var get_records = `select * from ${tbl_nm} ${joins} ${where}`;
            // console.log(get_records);
            conn_execSQL(get_records, ConPool, cntxtDtls, function (pq_err, results) {
                  if (pq_err) {
                        callback(pq_err, results);
                        return;
                  }
                  previous_record = results;
                  // console.log('previous_record', previous_record.length);
                  if (qry_typ == 'UPDATE') {
                        if (audit.max_updt && audit.max_updt < previous_record.length) {
                              cconsole.error(std.message.LIMIT_EXCEED_ERROR.message);
                              callback(true, results);
                              return;
                        }
                  } else if (qry_typ == 'DELETE') {
                        if (audit.max_dlt && audit.max_dlt < previous_record.length) {
                              cconsole.error(std.message.LIMIT_EXCEED_ERROR.message);
                              callback(true, results);
                              return;
                        }
                  }

                  // Execute actual query
                  conn_execSQL(query, ConPool, cntxtDtls, function (err, results) {
                        if (err) {
                              callback(err, results);
                              return;
                        }
                        // console.log('query', results);

                        // Get Current Records
                        conn_execSQL(get_records, ConPool, cntxtDtls, function (cq_err, current_record) {
                              // console.log('current_record', current_record.length);
                              if (cq_err) {
                                    callback(cq_err, results);
                                    return;
                              }

                              // Insert Current & Previous Records based on actual table primary key..
                              for (var i = 0; i < previous_record.length; i++) {
                                    let prmy_kys = [], prmy_kys_vl = '';
                                    if (audit.prmry_ky.indexOf(',') != -1) prmy_kys = audit.prmry_ky.split(',');
                                    else prmy_kys = [audit.prmry_ky];

                                    for (var p = 0; p < prmy_kys.length; p++) {
                                          prmy_kys[p] = prmy_kys[p].trim();
                                          if (!previous_record[i][prmy_kys[p]]) prmy_kys_vl = '';
                                          else prmy_kys_vl += previous_record[i][prmy_kys[p]] + ',';
                                    }

                                    var adt_qry = `insert into adt_sql_dtl_t (tbl_id, prmry_ky_vl, old_rcrd, nw_rcrd, qry_tx, adt_usr_id, i_ts) VALUES (${audit.tbl_id}, '${prmy_kys_vl}', '${JSON.stringify(previous_record[i])}', '${JSON.stringify(current_record[i])}', ${JSON.stringify(query)}, ${userDtls ? userDtls.mrcht_usr_id : 0}, current_timestamp());`;
                                    // console.log(adt_qry);
                                    conn_execSQL(adt_qry, ConPool, cntxtDtls, function (adt_err, adt_results) {
                                          if (adt_err) {
                                                callback(adt_err, adt_results);
                                                return;
                                          }
                                          callback(err, results);
                                    });
                              }
                        });
                  });
            })
      } else {
            conn_execSQL(query, ConPool, cntxtDtls, function (err, results) {
                  if (err) return callback(err, null);
                  callback(err, results);
            });
      }
}

function conn_execSQL(Qry, ConPool, cntxtDtls, callback) {
      // console.log(Qry);
      ConPool.getConnection(function (err, connection) {    // get connection from Connection Pool 
            if (err) { log.db.conError(cntxtDtls, Qry, err.code, err.fatal); callback(err, null); return err; }

            // Execute the query
            connection.query(Qry, function (err, rows) {
                  connection.release();                  // Release connection back to Pool  
                  if (err) { log.db.qryError(cntxtDtls, Qry, err.code, err.sqlMessage); callback(err, null); return; } // Handle Query Errors         
                  callback(false, rows);                 // Send the results back  
                  return;
            });
      });
};

/**************************************************************************************
* Controller     : execTrnsctnQuery
* Parameters     : None
* Description    : Execut SQL In a single Transaction
* Change History :
* 02/18/2020    - Sunil Mulagada - Initial Function
***************************************************************************************/
var execTrnsctnQuery = function (ConPool, Qry, cntxtDtls, userDtls, callback) {
      let qry_rslts = [];
      const len = Qry.length;
      if (len == 1) { // Single Query

            return new Promise((resolve, reject) => {
                  executeEachQuery(Qry[0], qry_rslts, ConPool, cntxtDtls, userDtls, function (err, results) {
                        if (err) {
                              reject(err);
                        } else {
                              resolve(results);
                        }
                  })
            })
      } else {
            LastQry = Qry[len - 1];
            QryRemaining = Qry.splice(0, len - 1)
            let q = 0;
            return new Promise((resolve, reject) => {
                  ConPool.getConnection(function (err, connection) {    // get connection from Connection Pool 
                        if (err) { log.db.conError(cntxtDtls, Qry, err.code, err.fatal); callback(err, null); return err; }
                        connection.beginTransaction(function (err) {
                              if (err) { throw err; }
                              QryRemaining.forEach(query => {
                                    executeEachTransQuery(connection, query, qry_rslts, ConPool, cntxtDtls, userDtls, function (err, results) {
                                          // if (err) { reject(err); }
                                          if (err) {
                                                reject({ "err_status": std.message.DB_QUERY_ISSUE.code, "err_message": std.message.DB_QUERY_ISSUE.message });
                                                // reject(err);
                                          }
                                          q++;
                                          if (q == len - 1) { // Executing the last query after executing all the queries in QryRemaining
                                                connection.query(LastQry, function (error, results, fields) {
                                                      if (error) {
                                                            return connection.rollback(function () {
                                                                  throw error;
                                                            });
                                                      }
                                                      connection.commit(function (err) {
                                                            if (err) {
                                                                  return connection.rollback(function () {
                                                                        throw err;
                                                                  });
                                                            }
                                                            qry_rslts.push(results);
                                                            connection.release();
                                                            console.log("RESSSSSSSSSSSSSSSSSS")
                                                            resolve(qry_rslts);
                                                            return;
                                                      });
                                                }); // -- Final Query End
                                          }// -- Final Query End of if
                                    }) // -- end of executeEachTransQuery
                              }) // End of for loop for QryRemaining
                        }); // Transaction End 
                  }); // -- End of Get connection
            }) // End
      } // End of else that need transaction
}
exports.execTrnsctnQuery = execTrnsctnQuery;



/**************************************************************************************
* Controller     : execMltplQuerys
* Parameters     : None
* Description    : Execut SQL In a single Transaction
* Change History :
* 02/18/2020    - Murali Krishna - Initial Function
***************************************************************************************/
var execMltplQuerys = function (ConPool, Qry, cntxtDtls, userDtls, callback) {
      let qry_rslts = [];
      const len = Qry.length;
      let qry_conter = 0;
      if (len >= 1) {
            if (callback && typeof callback == "function") {
                  var excMltyQry = (QRY_TO_EXEC, qry_clbk) => {

                        // connection pool query execute and fetch results
                        execQuery(ConPool, QRY_TO_EXEC, cntxtDtls, function (err, results) {
                              if (err) {
                                    console.log(err)
                                    qry_clbk(true, err)
                              }
                              else {

                                    qry_rslts.push(results)
                                    if (qry_conter == len) {
                                          qry_clbk(false, qry_rslts)
                                    }
                                    else {
                                          excMltyQry(Qry[qry_conter++], qry_clbk)
                                    }
                              }
                        });
                  }
                  // recursive each query execution
                  excMltyQry(Qry[qry_conter++], (qry_err, qry_res) => {
                        if (qry_err) {
                              callback(qry_res, null);                // Send the results back  
                              return;
                        }
                        else {
                              callback(false, qry_res);                // Send the results back  
                              return;
                        }
                  })
            }
            else {
                  return new Promise((resolve, reject) => {
                        var excMltyQry = (QRY_TO_EXEC, qry_clbk) => {
                              // connection pool query execute and fetch results
                              execQuery(ConPool, QRY_TO_EXEC, cntxtDtls, function (err, results) {
                                    if (err) {
                                          console.log(err)
                                          qry_clbk(true, err)
                                    }
                                    else {

                                          qry_rslts.push(results)
                                          if (qry_conter == len) {
                                                qry_clbk(false, qry_rslts)
                                          }
                                          else {
                                                excMltyQry(Qry[qry_conter++], qry_clbk)
                                          }
                                    }
                              });
                        }
                        // recursive each query execution
                        excMltyQry(Qry[qry_conter++], (qry_err, qry_res) => {
                              if (qry_err) {
                                    reject(qry_res)
                              }
                              else {
                                    resolve(qry_res);
                              }
                        })

                  })
            }
      }
      else {
            if (callback && typeof callback == "function") {
                  callback("Query array empty. Please check.", null);           // Send the results back  
                  return;
            }
            else {
                  reject("Query array empty. Please check.");
            }
      }
}
exports.execMltplQuerys = execMltplQuerys;


var sanitizeObject = (object, callback) => {
      var i = 0;
      // console.log("Sanitizing the object")
      // console.log(JSON.stringify(object))
      _.forIn(object, (val, key) => {
            // console.log(key)
            // console.log(val)
            if (val && typeof val == "string") {
                  console.log("Beore object[key] " + object[key])

                  // object[key]=object[key].replace(/\\n/g, "\\n")
                  //                           .replace(/\\'/g, "\\'")
                  //                           .replace(/\\"/g, '\\"')
                  //                           .replace(/\\&/g, "\\&")
                  //                           .replace(/\\r/g, "\\r")
                  //                           .replace(/\\t/g, "\\t")
                  //                           .replace(/\\b/g, "\\b")
                  //                           .replace(/\\f/g, "\\f");
                  //                           object[key]="'"+ object[key]+"'"
                  object[key] = sqldb.MySQLConPool.escape(object[key])
                  // object[key] = object[key].substring(1,object[key].length-1)

                  i++;
            }
            else if (val && typeof val == "object") {
                  if (val.length == 0) i++
                  else
                        sanitizeObject(val, (ret) => {
                              object[key] = ret;
                              i++;
                        });
            }
            else if (val && Array.isArray(val)) {
                  sanitizeObject(val, (ret) => {
                        object[key] = ret;
                        i++;
                  });
            } else {
                  i++;
            }

            // console.log()
            // console.log(i)
            if (i == (Object.keys(object).length)) {
                  callback(object);
            }
      })

}
exports.sanitizeObject = sanitizeObject;
get_check_duplicate_qry = function (table_name, validate, data, with_in, where_cndtn, clnt_id) {
      // console.log("in get_check_duplicate_qry")
      QRY_TO_EXEC = "SELECT "
      for (var i = 0; i < validate.length; i++) {

            if (validate[i].flds.split(",").length > 1) {
                  concat_str = "CONCAT(" + trim_field(validate[i].flds) + ")"
                  concat_value = ""
                  for (j = 0; j < validate[i].flds.split(",").length; j++) {
                        concat_value = concat_value + (data[validate[i].flds.split(",")[j]] === undefined ? '' : trim_field(data[validate[i].flds.split(",")[j]]))
                  }
                  if (i == 0)
                        QRY_TO_EXEC = QRY_TO_EXEC + " SUM(CASE WHEN " + concat_str + "=\"" + concat_value + "\" THEN 1 ELSE 0 END) as " + i + "a"
                  else
                        QRY_TO_EXEC = QRY_TO_EXEC + ", SUM(CASE WHEN " + concat_str + "=\"" + concat_value + "\" THEN 1 ELSE 0 END) as " + i + "a"

            } else {
                  fields_value = ((data[validate[i].flds] === undefined) ? '' : data[validate[i].flds])
                  if (i == 0)
                        QRY_TO_EXEC = QRY_TO_EXEC + " SUM(CASE WHEN " + validate[i].flds + "=\"" + trim_field(fields_value) + "\" THEN 1 ELSE 0 END) as " + i + "a"
                  else
                        QRY_TO_EXEC = QRY_TO_EXEC + ", SUM(CASE WHEN " + validate[i].flds + "=\"" + trim_field(fields_value) + "\" THEN 1 ELSE 0 END) as " + i + "a"
            }

      }
      let clnt_where = (clnt_id === null) ? '' : `coalesce(clnt_id,0)=${clnt_id || 0} AND`
      if (where_cndtn === null) {
            if (with_in === undefined || with_in === "" || with_in === null)
                  QRY_TO_EXEC = `${QRY_TO_EXEC} FROM ${table_name} WHERE ${clnt_where} a_in=1;`;
            else
                  QRY_TO_EXEC = `${QRY_TO_EXEC} FROM ${table_name} WHERE ${clnt_where} a_in=1 GROUP BY ${with_in};`;
            // console.log(QRY_TO_EXEC)
            return QRY_TO_EXEC;
      } else { // For updates
            if (with_in === undefined || with_in === "" || with_in === null)
                  QRY_TO_EXEC = `${QRY_TO_EXEC} FROM ${table_name} WHERE ${where_cndtn} AND coalesce(clnt_id,0)=${clnt_id || 0} AND a_in=1;`;
            else
                  QRY_TO_EXEC = `${QRY_TO_EXEC} FROM ${table_name} WHERE ${where_cndtn} AND coalesce(clnt_id,0)=${clnt_id || 0} AND a_in=1 GROUP BY ${with_in};`;
            // console.log(QRY_TO_EXEC)
            return QRY_TO_EXEC;
      }


}

trim_field = function (data) {
      // console.log(data.toString().trim()[0])
      if (data == null) return data
      else if (data.toString().trim()[0] == "'")
            data = data.toString().trim().substring(1, data.length - 1).trim();
      else
            data = data.toString().trim();

      return data;
}

exports.validate_duplicate_db_data = function (table_name, validate, data, with_in, where_cndtn, clnt_id, callback) {
      if (validate.length == 0) {
            callback(false, "No validation required");
      } else
            execQuery(sqldb.MySQLConPool, get_check_duplicate_qry(table_name, validate, data, with_in, where_cndtn, clnt_id), cntxtDtls)
                  .then(function (results) {

                        try {
                              for (var k in results[0]) {
                                    if (results[0][k] > 0) {
                                          //  console.log("results[0][k] > 0")
                                          in_valid_flag = true;
                                          //     console.log("---Data with same "+validate[k.replace("a","")].nm+" already exists. Please check and resubmit.");
                                          callback(in_valid_flag, "Data with same " + validate[k.replace("a", "")].nm + " already exists. Please check and resubmit.");
                                          return;
                                    } else if ((validate.length - 1) == k.replace("a", "")) {
                                          // console.log("In final validation validate.length-1 ::" + (validate.length - 1))
                                          callback(false, "test");
                                          return;

                                    }
                              }
                        } catch (e) {
                              console.log("error catch ---- e::" + e)
                              // console.log(e);
                              callback(true, "Error in validating the duplicate data.");
                        }


                        // Object.keys(results[0]).forEach(function(k){
                        //       // console.log(k)
                        //       if(results[0][k]==1) {
                        //           in_valid_flag=true;
                        //       //     console.log("---Data with same "+validate[k.replace("a","")].nm+" already exists. Please check and resubmit.");
                        //           callback(in_valid_flag,"Data with same "+validate[k.replace("a","")].nm+" already exists. Please check and resubmit.");
                        //           return;
                        //       }else if((validate.length-1) == k.replace("a","")){
                        //             console.log("In final validation validate.length-1 ::"+validate.length-1)
                        //             callback(false,"");
                        //             return;
                        //       }
                        //   });

                  }).catch(function (error) {
                        console.error(error)
                        callback(true, "Error in validating the duplicate data.");
                  });
}


removeExtraSpacesExceptWithinQuotes = function (sql) {
      let withinQuotes = false;
      let result = '';

      for (let i = 0; i < sql.length; i++) {
            const char = sql[i];

            if (char === "'" || char === '"') {
                  withinQuotes = !withinQuotes;
                  result += char;
            } else if (char === ' ' && !withinQuotes) {
                  // Skip consecutive spaces
                  if (i > 0 && sql[i - 1] === ' ') {
                        continue;
                  } else {
                        result += char;
                  }
            } else {
                  result += char;
            }
      }

      return result.trim();
}


replaceAbsoluteValuesWithPlaceholders = function (sqlQuery) {
      // Regular expression to match absolute values (strings, numbers, dates, etc.)
      const absoluteValueRegex = /('[^']*'|[0-9]+(?:\.[0-9]*)?|true|false|NULL|\b(?:DATE|TIME|TIMESTAMP)\b\s*'(?:[^']|'')*')/g;

      // Replace absolute values with placeholders
      let placeholderIndex = 0;
      const sqlWithPlaceholders = sqlQuery.replace(absoluteValueRegex, () => `?`);

      return sqlWithPlaceholders;
}




ddlQuery = function (ConPool, Qry, cntxtDtls, callback) {





      if (callback && typeof callback == "function") {


            ConPool.getConnection(function (err, connection) {    // get connection from Connection Pool 
                  if (err) { log.db.conError(cntxtDtls, Qry, err.code, err.fatal); callback(err, null); return err; }
                  // Execute the query
                  connection.query(Qry, function (err, rows) {
                        connection.release();                  // Release connection back to Pool  
                        if (err) { console.error("Connection error"); log.db.qryError(cntxtDtls, Qry, err.code, err.sqlMessage); callback(true, null); return; } // Handle Query Errors          
                        callback(false, rows);                 // Send the results back  
                        return;
                  });
            });
      } else {


            return new Promise(function (resolve, reject) {




                  const qry_str = removeExtraSpacesExceptWithinQuotes(Qry);
                  // Extract information from the SQL query
                  const operation = getOperationFromSQL(qry_str); // Determine the type of operation (insert, update, delete)
                  const tables = extractTablesFromSQL(qry_str); // Extract the tables involved in the query

                  const logEntry = {
                        user: 1,
                        timestamp: new Date(),
                        operation: operation,
                        tables: tables,
                        sqlQuery: qry_str
                  };
                  // console.log(logEntry)
                  if (0 && operation == 'UPDATE') {
                        console.log("Update Statement");
                        let update_changes;

                        getDataBeforeAndAfterUpdate(ConPool, Qry, (error, data) => {
                              if (error && (data['err_status'] == 609)) { // -- Table not registered
                                    // console.log("\n\n\n =====> Table not defined in registry");
                                    ConPool.getConnection(function (err, connection) {    // get connection from Connection Pool 
                                          if (err) {
                                                log.db.conError(cntxtDtls, Qry, err.code, err.fatal);
                                                reject({ "err_status": std.message.DB_CONNECTION_ISSUE.code, "err_message": std.message.DB_CONNECTION_ISSUE.message });
                                          } else {
                                                // Execute the query
                                                connection.query(Qry, function (err, rows) {
                                                      connection.release();                  // Release connection back to Pool  
                                                      // console.log(err.sqlMessage)
                                                      if (err) {
                                                            log.db.qryError(cntxtDtls, Qry, err.code, err.sqlMessage);
                                                            reject({ "err_status": std.message.DB_QUERY_ISSUE.code, "err_message": std.message.DB_QUERY_ISSUE.message });
                                                      } // Handle Query Errors 
                                                      else {
                                                            resolve(rows);                 // Send the results back  
                                                      }
                                                }); // End of Qry Execuiton
                                          }

                                    }); // End of get Connection
                              } else if (error) {
                                    reject({ "err_status": data['err_status'], "err_message": data['err_message'] });
                              } else {  // If table is registered 
                                    update_changes = data;
                                    //  console.log("+++++++++++++update_changes++++++++++++++++++++++++=")
                                    //  console.log(update_changes)
                                    function isEmptyObject(arg) {
                                          return typeof arg === 'object' && Object.keys(arg).length === 0;
                                    }

                                    if (isEmptyObject(update_changes)) {
                                          // console.log("No updates +++++++++++>>>>>>>>")
                                          reject({ "err_status": std.message.NOCHANGE_UPDATE.code, "err_message": std.message.NOCHANGE_UPDATE.message });
                                    } else {
                                          ConPool.getConnection(function (err, connection) {    // get connection from Connection Pool 
                                                if (err) {
                                                      log.db.conError(cntxtDtls, Qry, err.code, err.fatal);
                                                      reject({ "err_status": std.message.DB_CONNECTION_ISSUE.code, "err_message": std.message.DB_CONNECTION_ISSUE.message });
                                                } else {
                                                      // Execute the query
                                                      connection.query(Qry, function (err, rows) {
                                                            connection.release();                  // Release connection back to Pool  
                                                            // console.log(err.sqlMessage)
                                                            if (err) {
                                                                  log.db.qryError(cntxtDtls, Qry, err.code, err.sqlMessage);
                                                                  reject({ "err_status": std.message.DB_QUERY_ISSUE.code, "err_message": std.message.DB_QUERY_ISSUE.message });
                                                            } // Handle Query Errors 
                                                            else {
                                                                  resolve(rows);                 // Send the results back  
                                                            }
                                                      }); // End of Qry Execuiton
                                                }

                                          }); // End of get Connection
                                    }
                              }
                        });

                  } else
                        ConPool.getConnection(function (err, connection) {    // get connection from Connection Pool 
                              if (err) {
                                    log.db.conError(cntxtDtls, Qry, err.code, err.fatal);
                                    reject({ "err_status": std.message.DB_CONNECTION_ISSUE.code, "err_message": std.message.DB_CONNECTION_ISSUE.message });
                              } else {
                                    // Execute the query
                                    connection.query(Qry, function (err, rows) {
                                          connection.release();                  // Release connection back to Pool  
                                          // console.log(err.sqlMessage)
                                          if (err) {
                                                log.db.qryError(cntxtDtls, Qry, err.code, err.sqlMessage);
                                                reject({ "err_status": std.message.DB_QUERY_ISSUE.code, "err_message": std.message.DB_QUERY_ISSUE.message });
                                          } // Handle Query Errors 
                                          else {
                                                resolve(rows);                 // Send the results back  
                                          }
                                    }); // End of Qry Execuiton
                              }

                        }); // End of get Connection




            }); // End of Promise
      } // End of Else

};
exports.ddlQuery = ddlQuery;
