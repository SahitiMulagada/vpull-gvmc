
var log         = require(appRoot+'/utils/logmessages');
var std         = require(appRoot+'/utils/standardMessages');
/**************************************************************************************
* Controller     : getModuleMetaData
* Parameters     : None
* Description    : Get Module Related Metadata and generates the  File Code

                      File Code (FCD) Format

                      A - Application Related
                      D - DreamStep Service Related
                      G - General
                      O - Others

                      A - API Related
                      W - Web Page Related
                      U - Utility
                      D - DreamStep Service Related
                      O - Others


                      C - Controller
                      M - Model
                      R - Router
                      U - Utiliry
                      O - Others

* Change History :
* 11/29/2016    - Sunil Mulagada - Initial Function
*
***************************************************************************************/
exports.getModuleMetaData = function (dirName,fileName){

    var dir_array = dirName.split("/");

    //console.log("mod_name lenght "+mod_name[mod_name.length-2]);
    var mod_name = "";
    var fcd= "";
    if (dir_array.length < 2) {
            mod_name ="UNKNOWN";
            fcd=="UNK";
    }else {
        if(dir_array.indexOf("server")>0){    // server Related File
                var serverIndex = dir_array.indexOf("server");

                if(dir_array.indexOf("ds-services")>0) { // DreamSter Service Related
                    var dsIndex = dir_array.indexOf("ds-services");

                    if(dir_array[dsIndex+1]=="routers"){
                        mod_name ="GENERAL";
                        fcd="DDR";
                    }else if(dir_array[dsIndex+1]=="modules"){
                            mod_name = dir_array[dsIndex+2];
                            if(dir_array[dsIndex+3] == "controllers") {
                                fcd="DDC";
                            }else if(dir_array[dsIndex+3] == "routes"){
                                fcd="DDR";

                            }else if(dir_array[dsIndex+3] == "models"){
                                fcd="DDM";
                            }else {
                                fcd="DDO";
                            }

                    } else{
                        mod_name ="UNKNOWN";
                        fcd="DOO";                
                    }

                }else if(dir_array[serverIndex+1]=="app"){

                    if(dir_array[serverIndex+1]=="routers"){
                        mod_name ="GENERAL";
                        fcd="AWR";
                    }else if(dir_array[serverIndex+2]=="modules"){
                            mod_name = dir_array[serverIndex+3];
                            if(dir_array[serverIndex+4] == "controllers") {
                                fcd="AWC";
                            }else if(dir_array[serverIndex+4] == "routes"){
                                fcd="AWR";

                            }else if(dir_array[serverIndex+4] == "models"){
                                fcd="AWM";
                            }else if(dir_array[serverIndex+4] == "utils"){
                                fcd="AWU";
                            }else {
                                fcd="AWO";
                            }

                    } else{
                        mod_name ="UNKNOWN";
                        fcd="AWO";                
                    }


                }else if(dir_array[serverIndex+1]=="api"){

                    if(dir_array[serverIndex+1]=="routers"){
                        mod_name ="GENERAL";
                        fcd="AAR";
                    }else if(dir_array[serverIndex+2]=="modules"){
                            mod_name = dir_array[serverIndex+3];
                            if(dir_array[serverIndex+4] == "controllers") {
                                fcd="AAC";
                            }else if(dir_array[serverIndex+4] == "routes"){
                                fcd="AAR";

                            }else if(dir_array[serverIndex+4] == "models"){
                                fcd="AAM";
                            }else if(dir_array[serverIndex+4] == "utils"){
                                fcd="AAU";
                            }else {
                                fcd="AAO";
                            }

                    } else{
                        mod_name ="UNKNOWN";
                        fcd="AWO";                
                    }

                }else {  // Not from ds-services/ app/ api directories in Server folder
                        mod_name ="UNKNOWN";
                        fcd="OOO";   
                }


        }else if(dir_array.indexOf("utils")>0){  // Outside Server and in Utilities
              mod_name ="UNKNOWN";
              fcd="GUU";

        } else {
              mod_name ="UNKNOWN";
              fcd="OOO";
        }

    }



    return {
        "mod_name":mod_name,
        "scriptName":path.basename(fileName),
        "fcd":fcd
    }

};


/**************************************************************************************
* Controller     : runGenerator
* Parameters     : None
* Description    : A generator function runner
* Reference      : http://chrisbuttery.com/articles/synchronous-asynchronous-javascript-with-es6-generators/
* Change History :
* 12/31/2016    - Sunil Mulagada - Initial Function
*
***************************************************************************************/
let runGenerator = function (generatorFunction) {

  // recursive next()
  let next = function (err, arg) {

    // if error - throw and error
    if (err) return it.throw(err);

    // cache it.next(arg) as result
    var result = it.next(arg);

    // are we done?
    if (result.done) return;

    // result.value should be our callback() function from the XHR request
    if (typeof result.value == 'function') {
      // call next() as the callback()
      result.value(next);
    }
    else {
      // if the response isn't a function
      // pass it to next()
      next(null, result.value);
    }
  }

  // create the iterator
  let it = generatorFunction();
  return next();
}


exports.beautyRes =function(req, res, err,results,cntxtDtls,controllerName,{success_status=std.message.SUCCESS.code
                                                       ,success_msg=std.message.SUCCESS.message
                                                       ,error_status=std.message.MODEL_ERR.code
                                                       ,err_message=std.message.MODEL_ERR.message}) {
    try{                                                           
           if (err) { 
                log.message("ERROR",cntxtDtls,null,message); 
                res.send({"status":error_status,"message":err_message,"data":[],"errors":[]}); 
                return; 
          }
          else
                res.send({"status":success_status,"message":success_msg,"data":results,"errors":[]});
    }  catch(e){
        log.message("ERROR",cntxtDtls,null,e.message);
    }  
}

/**************************************************************************************
* Controller     : formatSucessRes
* Parameters     : None
* Description    : Prints the Successfull Message
* Change History :
* 12/31/2016    - Sunil Mulagada - Initial Function
*
***************************************************************************************/
// exports.formatSucessRes = function ( res, results,cntxtDtls,controllerName,{success_status=std.message.SUCCESS.code
//                                                        ,success_msg=std.message.SUCCESS.message
//                                                        ,error_status=std.message.MODEL_ERR.code
//                                                        ,err_message=std.message.MODEL_ERR.message}) {
//             res.send({"status":success_status,"message":success_msg,"data":results,"errors":[]});
// }
exports.formatSucessRes = function (req, res, results,cntxtDtls,controllerName,{success_status=std.message.SUCCESS.code
    ,success_msg=std.message.SUCCESS.message
    ,error_status=std.message.MODEL_ERR.code
    ,err_message=std.message.MODEL_ERR.message}) {
    try{
        if(req.perm===undefined )
        res.send({"status":success_status,"message":success_msg,"data":results,"errors":[]});
        else
        res.send({"status":success_status,"message":success_msg,"data":results,"perm":req.perm,"errors":[]});
    }  catch(e){
        log.message("ERROR",cntxtDtls,null,e.message);
         log.message("ERROR",cntxtDtls,JSON.stringify(results),success_msg);
    }  
}
/**************************************************************************************
* Controller     : formatErrorRes
* Parameters     : None
* Description    : Send the Error responce if there are any Database related Model Errors
* Change History :
* 05/01/2017    - Sunil Mulagada - Initial Function
*
***************************************************************************************/
exports.formatErrorRes = function ( res, results,cntxtDtls,fncn,{error_status=std.message.MODEL_ERR.code
                                                                ,err_message=std.message.MODEL_ERR.message}) {
     console.log("error_status ::"+error_status)
    try{
        //console.log(results.err_message)
            if(results === undefined || results==null || typeof(results) != 'object')
                res.send({"status":error_status,"message":err_message,"data":[],"errors":[]}); 
            else if(results.err_message === undefined)
              res.send({"status":error_status,"message":err_message,"data":[],"errors":results}); 
            else if(!(results) && !(results.err_message === undefined) && results.err_message == 'Database Query/Connection Error'){ // If databse error don't send the message to client'
                console.error(JSON.stringify(results),null,cntxtDtls);
                res.send({"status":error_status,"message":err_message,"data":[],"errors":[]}); 
            }else 
                 res.send({"status":error_status,"message":err_message,"data":[],"errors":results}); 
    }  catch(e){
        console.error(e.message,null,cntxtDtls);
        console.error(JSON.stringify(results),err_message,cntxtDtls);
    }                                                         

}

/**************************************************************************************
* Controller     : forParamErrorRes
* Parameters     : None
* Description    : Send the Error responce if there are any Parameter related Errors
* Change History :
* 05/01/2017    - Sunil Mulagada - Initial Function
*
***************************************************************************************/
exports.forParamErrorRes = function ( res, results,cntxtDtls,controllerName,parmErrors,{error_status=std.message.UN_REQ_FIELDS.code
                                                       ,err_message=std.message.UN_REQ_FIELDS.message}) {
    try{                                                           
            res.send({"status":error_status,"message":err_message,"data":[],"errors":parmErrors}); 
    }  catch(e){
        log.message("ERROR",cntxtDtls,null,e.message);
    }  
}