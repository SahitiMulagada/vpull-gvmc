var _ = require('lodash');



/**************************************************************************************
* Controller     : groupJsonByKey
* Parameters     : req,res()
* Description    : Returns Groupd Json
* 05/MAY/2018    -Raju Dasari - Initial Function
***************************************************************************************/
exports.groupJsonByKey = function (input_data, common_feilds, arrFeilds, arrName, groupByKey, sortKey, orderBy) {

    var resData = _.groupBy(input_data, groupByKey);
    var resArr = [];
    Object.keys(resData).forEach(function (key) {
        // When Duplicate entries found
        if (resData[key].length > 1 || resData[key][0][arrFeilds[0]] != null) {
            var tempObj = {};
            common_feilds.forEach(cmn_f => {
                tempObj[cmn_f] = resData[key][0][cmn_f];
            });
            tempObj[arrName] = [];
            var flag = false;
            for (i = 0; i < resData[key].length; i++) {
                var arrFeildObj = {};
                arrFeilds.forEach(arr_f => {
                    if (arr_f == sortKey) {
                        flag = true;
                    }
                    arrFeildObj[arr_f] = resData[key][i][arr_f];
                });
                tempObj[arrName].push(arrFeildObj);
            }
            if (flag) {
                tempObj[arrName] = _.sortBy(tempObj[arrName], sortKey);
            }
            resArr.push(tempObj);
        }
        //When No Duplicate entries found
        else {
            var tempObj = {};
            common_feilds.forEach(cmn_f => {
                tempObj[cmn_f] = resData[key][0][cmn_f];
            });
            resArr.push(tempObj);
        }
    });
    if (orderBy == 'asc') {
        var responseData = _.sortBy(resArr, sortKey);
    }
    else {
        var responseData = _.sortBy(resArr, sortKey).reverse();
    }
    return responseData;
    // return resArr;
};




/**************************************************************************************
* Controller     : processData
* Parameters     : req,res()
* Description    : Returns JSON Sub Arrays
***************************************************************************************/

exports.processData1 = (input, id, val, extr, subarr) => {
    const sortedData = _.sortBy(input, id);
    var tmpArr = [];
    var index = 0;
    for (i = 0; i < sortedData.length; i++) {
        if (i == index) {
            tmpArr[index] = {};
            tmpArr[index][id] = sortedData[i][id];
            tmpArr[index][val] = sortedData[i][val];
            tmpArr[index][extr] = sortedData[i][extr];
            tmpArr[index][subarr] = [];
            tmpArr[index][subarr].push(sortedData[i]);

        }
        else {
            if (sortedData[i - 1][id] == sortedData[i][id]) {
                tmpArr[index][subarr].push(sortedData[i]);
            } else {
                index++;
                tmpArr[index] = {};
                tmpArr[index][id] = sortedData[i][id];
                tmpArr[index][val] = sortedData[i][val];
                tmpArr[index][extr] = sortedData[i][extr];
                tmpArr[index][subarr] = [];
                tmpArr[index][subarr].push(sortedData[i]);

            }
        }

        if (i >= sortedData.length - 1) {
            return tmpArr;
        }
    }
}


exports.processData = (tntsArr) => {
    var tntsStr = '';
    if (tntsArr && tntsArr.length)
        for (i = 0; i < tntsArr.length; i++) {
            (tntsStr == '') ? tntsStr += tntsArr[i].tnt_id : tntsStr += "," + tntsArr[i].tnt_id;
        }

    return tntsStr;
}
/**************************************************************************************
* Controller     : processData
* Parameters     : req,res()
* Description    : Returns JSON Sub Arrays

***************************************************************************************/

exports.processData1 = (input, id, val, extr, subarr) => {
    const sortedData = _.sortBy(input, id);
    var tmpArr = [];
    var index = 0;
    for (i = 0; i < sortedData.length; i++) {
        if (i == index) {
            tmpArr[index] = {};
            tmpArr[index][id] = sortedData[i][id];
            tmpArr[index][val] = sortedData[i][val];
            tmpArr[index][extr] = sortedData[i][extr];
            tmpArr[index][subarr] = [];
            tmpArr[index][subarr].push(sortedData[i]);

        }
        else {
            if (sortedData[i - 1][id] == sortedData[i][id]) {
                tmpArr[index][subarr].push(sortedData[i]);
            } else {
                index++;
                tmpArr[index] = {};
                tmpArr[index][id] = sortedData[i][id];
                tmpArr[index][val] = sortedData[i][val];
                tmpArr[index][extr] = sortedData[i][extr];
                tmpArr[index][subarr] = [];
                tmpArr[index][subarr].push(sortedData[i]);

            }
        }

        if (i >= sortedData.length - 1) {
            return tmpArr;
        }
    }
}


exports.processData2 = (resArr, groupByKey) => {
    var str = '';

    if (resArr && resArr.length)
        for (i = 0; i < resArr.length; i++) {
            (str == '') ? str += resArr[i][groupByKey] : str += "," + resArr[i][groupByKey];
        }

    return str;
}


/**************************************************************************************
* Controller     : prcs_tmplte
* Parameters     : req,res()
* Description    : Precise Query
***************************************************************************************/

// exports.prcs_tmplte_get_xml = function (input_str, data) {
//     Object.keys(data).forEach(function (k) {
//         input_str = input_str.replace("$$" + k + "$$", data[k]);
//     });
//     return input_str;
// }
/**************************************************************************************
* Controller     : prcs_tmplte
* Parameters     : req,res()
* Description    : Precise Query
***************************************************************************************/

exports.prcs_tmplte_get_url = function (input_str, data) {

    Object.keys(data).forEach(function (k) {
        input_str = input_str.replace("$$" + k + "$$", data[k]);
    });
    return input_str;
}

/**************************************************************************************
* Controller     : prcs_tmplte
* Parameters     : req,res()
* Description    : Precise Query
***************************************************************************************/

exports.prcs_tmplte_get_json = function (input_str, data) {
    Object.keys(data).forEach(function (k) {
        Object.keys(input_str).forEach(function (m) {
            if (k == m) {
                input_str[m] = data[k];
            }
        })
    });

    return input_str;
}

/**************************************************************************************
* Controller     : prcs_tmplte
* Parameters     : req,res()
* Description    : Precise Query
***************************************************************************************/

exports.prcs_tmplte_get_json2 = function (input_str, data) {

    try {

        Object.keys(data).forEach(function (k) {
            var find = "$$" + k + "$$";
            input_str = input_str.split(find).join(data[k]);
        });
        let input = JSON.parse(input_str);
        if (input.hasOwnProperty("tps") && data.hasOwnProperty("tps")) {
            input["tps"][0]["tps"] = data["tps"]
        }


        return input;
    } catch (err) {
        // console.log("CATCHED---------------------------------")
        // console.log(input_str, err)
        return "";
    }


}


/**************************************************************************************
* Controller     : getstandedvariablesAndflitersMdl
* Parameters     : req,res()
* Description    : Report Sql
***************************************************************************************/

exports.getstandedvariablesAndflitersMdl = function (reportdata, variablesdata, fltrdata, rptParamsData) {
    var input_str = reportdata[0].qry_tx

    // console.log("reportParamsssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss");
    // console.log(rptParamsData);
    if (rptParamsData != 0) {
        for (m = 0; m < rptParamsData.length; m++) {
            if (rptParamsData[m].value != 0) {
                // console.log(input_str)
                input_str = input_str.replace("$$" + rptParamsData[m].compare + "$$", rptParamsData[m].value);
                // console.log(input_str)
            }
        }
        if (m == rptParamsData.length) {
            for (i = 0; i < fltrdata.length; i++) {
                if (fltrdata[i].dflt_vlue_tx == 0) {
                    input_str = input_str.replace(fltrdata[i].acceptall_dsc, '');
                }
            }
        }
        if (i == fltrdata.length) {
            for (j = 0; j < variablesdata.length; j++) {
                input_str = input_str.replace("$$" + variablesdata[j].type + "$$", variablesdata[j].value);
            }
        }

        if (j == variablesdata.length) {
            for (k = 0; k < reportdata.length; k++) {
                input_str = input_str.replace("$$" + reportdata[k].fltr_varbe_tx + "$$", reportdata[k].dflt_vlue_tx);
            }

        }
        if (k == reportdata.length) {
            input_str = input_str.replace("'CURDATE()'", 'CURDATE()');
            input_str = input_str.replace("'CURDATE()'", 'CURDATE()');
            input_str = input_str.replace("'CURDATE()'", 'CURDATE()');
            input_str = input_str.replace("'CURDATE()'", 'CURDATE()');
            input_str = input_str.replace("'CURDATE()'", 'CURDATE()');
            input_str = input_str.replace("'CURDATE()'", 'CURDATE()');
            input_str = input_str.replace("'CURDATE()'", 'CURDATE()');
            input_str = input_str.replace("'CURDATE()'", 'CURDATE()');
            input_str = input_str.replace("'CURDATE()'", 'CURDATE()');
            input_str = input_str.replace("'CURDATE()'", 'CURDATE()');
            input_str = input_str.replace("'CURDATE()'", 'CURDATE()');
            input_str = input_str.replace("'CURDATE()'", 'CURDATE()');
            input_str = input_str.replace("'CURDATE()'", 'CURDATE()');

            return input_str;
        }
    }
    else {
        console.log("elseeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee")
        console.log(fltrdata)
        for (i = 0; i < fltrdata.length; i++) {
            if (fltrdata[i].dflt_vlue_tx == 0) {
                input_str = input_str.replace(fltrdata[i].acceptall_dsc, '');
            }
        }
        if (i == fltrdata.length) {
            for (j = 0; j < variablesdata.length; j++) {
                input_str = input_str.replace("$$" + variablesdata[j].type + "$$", variablesdata[j].value);
            }
        }

        if (j == variablesdata.length) {
            for (k = 0; k < reportdata.length; k++) {
                input_str = input_str.replace("$$" + reportdata[k].fltr_varbe_tx + "$$", reportdata[k].dflt_vlue_tx);
            }
        }
        if (k == reportdata.length) {
            // input_str = input_str.replace("and actvn_ts='CURDATE()'", 'and actvn_ts=CURDATE()');
            input_str = input_str.replace("'CURDATE()'", 'CURDATE()');
            input_str = input_str.replace("'CURDATE()'", 'CURDATE()');
            input_str = input_str.replace("'CURDATE()'", 'CURDATE()');
            input_str = input_str.replace("'CURDATE()'", 'CURDATE()');
            input_str = input_str.replace("'CURDATE()'", 'CURDATE()');
            input_str = input_str.replace("'CURDATE()'", 'CURDATE()');
            input_str = input_str.replace("'CURDATE()'", 'CURDATE()');
            input_str = input_str.replace("'CURDATE()'", 'CURDATE()');
            input_str = input_str.replace("'CURDATE()'", 'CURDATE()');
            input_str = input_str.replace("'CURDATE()'", 'CURDATE()');
            input_str = input_str.replace("'CURDATE()'", 'CURDATE()');
            input_str = input_str.replace("'CURDATE()'", 'CURDATE()');

            return input_str;
        }

    }

}





/**************************************************************************************
* Controller     : getDataForAllOption
* Parameters     : req,res()
* Description    : Report Sql
***************************************************************************************/

exports.getDataForAllOption = function (querydata, data, standedvariables) {
    // console.log(querydata)
    var input_str1 = querydata[0].qry_tx
    for (i = 0; i < data[1].length; i++) {
        for (j = 0; j < querydata.length; j++) {
            if (data[1][i].value == 0) {
                if (data[1][i].type == querydata[j].fltr_varbe_tx) {
                    input_str1 = input_str1.replace(querydata[j].acpt_al_splce_strng_tx, '');
                }
            }
        }
        console.log("input qryyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyy");
        console.log(input_str1);
    }
    if (i == data[1].length) {
        for (k = 0; k < standedvariables.length; k++) {
            input_str1 = input_str1.replace("$$" + standedvariables[k].type + "$$", standedvariables[k].value);
            if (k + 1 == standedvariables.length) {
                return input_str1;
            }
        }
        console.log("input valliiiiiiiiiiiiiiiiiiiiiii");
        console.log(input_str1);

    }

}
/**************************************************************************************
* Controller     : chunkArray
* Description    : Returns Sorted Json
* 24/APR/2019    -Sony Angel - Initial Function
***************************************************************************************/

exports.chunkArray = function (myArray, chunk_size) {
    var index = 0;
    var arrayLength = myArray.length;
    var tempArray = [];

    for (index = 0; index < arrayLength; index += chunk_size) {
        myChunk = myArray.slice(index, index + chunk_size);
        // Do something if you want with the group
        tempArray.push(myChunk);
    }

    return tempArray;
}
/**************************************************************************************
* Controller     : getDataForAllOption

***************************************************************************************/
exports.prcs_tmplte_get_xml = function (input_str, data) {
    Object.keys(data).forEach(function (k) {
        var replace = "\\$\\$" + k + "\\$\\$";
        var re = new RegExp(replace, "gi");
        input_str = input_str.replace(re, data[k]);
    });
    return input_str;
}


/**************************************************************************************
* Controller     : prcs_tmplte
* Parameters     : req,res()
* Description    : Precise Query
***************************************************************************************/

exports.prcs_tmplte_get_data = function (input_str, data) {
    Object.keys(data).forEach(function (k) {
        Object.keys(input_str).forEach(function (m) {
            if (k == m) {
                // console.log(input_str[m])
                // console.log(data[k])
                input_str[m] = data[k];
            }
        })
    });
    return input_str;
}


/**************************************************************************************
* Controller     : prcs_tmplte
* Parameters     : req,res()
* Description    : Precise Query
***************************************************************************************/

exports.prcs_tmplte_get_json_3 = function (tmpltJson, valJson) {
    //// console.log("&&&&&&&&&&&&&&&&jsonutilssssssssssssss&&&&&&&&&&&&&&&&&&&");
    // // console.log(tmpltJson);
    // // console.log(valJson);
    let filledJson;
    Object.keys(valJson).forEach(function (v) {
        filledJson = lookupKeyAndGetJson(tmpltJson, v, valJson[v])
    })
    return filledJson;
}


function lookupKeyAndGetJson(obj, k, val) {
    if (typeof (obj) != 'object') {
        return null;
    }
    var result = null;
    if (obj.hasOwnProperty(k)) {
        obj[k] = val;
    } else {
        for (var o in obj) {
            result = lookupKeyAndGetJson(obj[o], k);
            if (result == null) continue;
            else break;
        }
    }
    // console.log()
    return obj;

}

/**************************************************************************************
* Controller     : prcs_tmplte
* Parameters     : req,res()
* Description    : Precise Query
***************************************************************************************/

exports.prcs_tmplte_get_json_4 = function (tmpltJson, valJson) {
    function findProp(obj, key, out) {
        var i,
            proto = Object.prototype,
            ts = proto.toString,
            hasOwn = proto.hasOwnProperty.bind(obj);
        if ('[object Array]' !== ts.call(out)) out = [];
        for (i in obj) {
            if (hasOwn(i)) {
                if (i === key) {
                    out.push(obj[i]);
                } else if ('[object Array]' === ts.call(obj[i]) || '[object Object]' === ts.call(obj[i])) {
                    findProp(obj[i], key, out);
                }
            }
        }
        return out;
    }

    function mapKeysToValue(obj, valJson) {
        for (const prop in obj) {
            const value = obj[prop];
            if (typeof value === 'object') {
                mapKeysToValue(value, valJson);
            }
            else {
                let fltr_json = findProp(valJson, prop);
                fltr_json.filter((k) => {
                    obj[prop] = k;
                })
            }
        }
        // console.log("&&&&&&&&&&&&&tmpltJson&&&&&&&&&&&&&&&&&&&&");
        return obj;
    }
    return mapKeysToValue(tmpltJson, valJson)
}

/**************************************************************************************
* Controller     : uniqueArr
* Description    : Returns Groupd Json
* 18/Oct/2018    -Sony Angel - Initial Function
***************************************************************************************/
exports.uniqueArr = function (arr, field_name) {
    return _.uniqBy(arr, field_name);
}

/**************************************************************************************
* Controller     : concateArr
* Description    : Returns Groupd Json
* 18/Oct/2018    -Sony Angel - Initial Function
***************************************************************************************/
exports.concateArr = function (arr, arr2) {
    return _.concat(arr, arr2);
}

/**************************************************************************************
* Controller     : sortArr
* Description    : Returns Sorted Json
* 24/APR/2019    -Sony Angel - Initial Function
***************************************************************************************/
exports.sortArr = function (arr, sortKey, orderTyp) {
    if (orderTyp == 'asc') {
        return _.sortBy(arr, sortKey);
    } else {
        return _.sortBy(arr, sortKey).reverse();
    }
}
/**************************************************************************************
* Controller     : compareObject
* Description    : Returns Sorted Json
* 24/APR/2019    -Sony Angel - Initial Function
***************************************************************************************/
exports.validateReq = function (params, body, clbk) {
    var paramsVld = true, bodyVld = true;
    var keywrdsArr = ['select ', 'Select ', 'or ', 'Or ', 'and ', 'And ', '== '];
    for (var i = 0; i < keywrdsArr.length; i++) {
        console.log(keywrdsArr[i])
        if (_.includes(params, keywrdsArr[i]) || _.includes(body, keywrdsArr[i])) {
            paramsVld = false;
        }
    }
    return clbk(paramsVld && bodyVld);
}


/*************************************************************************************
* Controller     : decodeHtmlTags
* Description    : Replacing &lt with < and &gt with > in the given json
* 07/MAY/2021    - Nidhi - Initial Function
***************************************************************************************/
exports.decodeHtmlTags = function (body, clbk) {
    var response = body.toString();
    const ltagReplacer = new RegExp('&lt;', 'g');
    const rtagReplacer = new RegExp('&gt;', 'g');
    const quotReplacer = new RegExp('&quot;', 'g');
    const dobulequotReplacer = new RegExp('&#34;', 'g');
    const ampReplacer = new RegExp('&amp;', 'g');
    response = response.replace(ampReplacer, '&');
    response = response.replace(dobulequotReplacer, '"');
    response = response.replace(ltagReplacer, '<');
    response = response.replace(rtagReplacer, '>');
    response = response.replace(quotReplacer, '"');
    return clbk(response);
}