/********************************************************************************************
---------------------------------------------------------------------------------------------
File              : logmessages.js
Description       : All the utility functions related to log files
---------------------------------------------------------------------------------------------
********************************************************************************************/
var moment      = require('moment');
var DEBUG_MODE  = true;
var DEBUG_LEVEL = "INFO";
var chalk = require('chalk');
const crypto = require("crypto") ;

let header     = chalk.bold.blue;
let status     = chalk.bold.green.bgCyanBright;
let sql        = chalk.bold.green.bgBlue
let warn       = chalk.bold.bgMagenta;
let info       = chalk.bold.yellow
let err        = chalk.bold.bgRed
let log        = chalk.bold.bgYellow
let dt         = chalk.bold.bgGrey

GlobalDebug = (function () {
	
	var _log   = savedConsole.log;
	var _error = savedConsole.error;
	var _warn  = savedConsole.warn;
	var _info  = savedConsole.info;
	return function(debugOn){

			console.log = function(){
				var args = Array.from(arguments);
				// Convert any object elements in args to strings
				for (let i = 0; i < args.length; i++) {
					if (typeof args[i] === 'object') {
					args[i] = JSON.stringify(args[i]); // Convert object to string
					}
				}
				args.unshift("["+log("LOG   "+":")+dt(' '+moment().format('MM-DD-YYYY h:mm:ss'))+"]");
				var l_args=[args.join("::")]
				_log.apply(console, l_args);
			}
			console.info = function(){
				var args = Array.from(arguments);
				// Convert any object elements in args to strings
				for (let i = 0; i < args.length; i++) {
					if (typeof args[i] === 'object') {
					args[i] = JSON.stringify(args[i]); // Convert object to string
					}
				}
				args.unshift("["+info("INFO  "+":")+dt(' '+moment().format('MM-DD-YYYY h:mm:ss'))+"]");
				var l_args=[args.join("::")]
				_info.apply(console, l_args);
			}
			console.warn = function(){
				var args = Array.from(arguments);
				// Convert any object elements in args to strings
				for (let i = 0; i < args.length; i++) {
					if (typeof args[i] === 'object') {
					args[i] = JSON.stringify(args[i]); // Convert object to string
					}
				}
				args.unshift("["+warn("WARN  "+":")+dt(' '+moment().format('MM-DD-YYYY h:mm:ss'))+"]");
				var l_args=[args.join("::")]
				_warn.apply(console, l_args);
			}
			console.error = function(){
				var args = Array.from(arguments);
				// Convert any object elements in args to strings
				for (let i = 0; i < args.length; i++) {
					if (typeof args[i] === 'object') {
					args[i] = JSON.stringify(args[i]); // Convert object to string
					}
				}
				args.unshift("["+err("ERROR "+":")+dt(' '+moment().format('MM-DD-YYYY h:mm:ss'))+"]");
				//var l_args=[args.join("::").replace(/\n/g,' ')]
				var l_args=[args.join("::")]
				_error.apply(console, l_args);
			}
			console.stat = function(){
				var args = Array.from(arguments);
				// Convert any object elements in args to strings
				for (let i = 0; i < args.length; i++) {
					if (typeof args[i] === 'object') {
					args[i] = JSON.stringify(args[i]); // Convert object to string
					}
				}
				args.unshift("["+status("STATUS"+":")+dt(' '+moment().format('MM-DD-YYYY h:mm:ss'))+"]");
				var l_args=[args.join("::")]
				_error.apply(console, l_args);

				//savedConsole.log("["+warn("STATUS")+":"+moment().format('MM-DD-YYYY h:mm:ss')+"]"+m)
			}
			console.sql = function(){
				var args = Array.from(arguments);
				// Convert any object elements in args to strings
				for (let i = 0; i < args.length; i++) {
					if (typeof args[i] === 'object') {
					args[i] = JSON.stringify(args[i]); // Convert object to string
					}
				}
				args.unshift("["+sql("SQL"+":")+dt(' '+moment().format('MM-DD-YYYY h:mm:ss'))+"]");
				var l_args=[args.join("::")]
				_error.apply(console, l_args);

			}
			// console = {};
			// console.log = function () { };
			
			// if(debugOn.includes("info")){
			// 	console.info = (m)=>{
			// 		let l_m=(typeof(m)=='object')?JSON.stringify(m):m
			// 		savedConsole.info("["+info("INFO")+":"+moment().format('MM-DD-YYYY h:mm:ss')+"]"+l_m)
			// 	}
			// }else console.info = function () { };
			// if(debugOn.includes("warn")){
			// 	console.warn = (m)=>{
			// 		savedConsole.info("["+warn("WARN")+":"+moment().format('MM-DD-YYYY h:mm:ss')+"]"+m)
			// 	}
			// }else console.warn = function () { };
			// if(debugOn.includes("error")){
			// 	console.error = (m)=>{
			// 		let l_m=(typeof(m)=="object") ? JSON.stringify(m) : m;
			// 		savedConsole.error("["+err("ERROR")+":"+moment().format('MM-DD-YYYY h:mm:ss')+"]"+l_m)
			// 	}
			// }else console.error = function () { };
			// if(debugOn.includes("log")){
			// 	console.log = (m)=>{
			// 		//savedConsole.log(typeof(m))
			// 		let l_m=(typeof(m)=="object") ? JSON.stringify(m) : m;
			// 		savedConsole.log("["+log("LOG")+":"+moment().format('MM-DD-YYYY h:mm:ss')+"]"+l_m)
			// 	}
			// }else console.log = function () { };

	


			// console = savedConsole;

	}
  })();

  GlobalDebug("info,log,error,warn");


/**************************************************************************************
* Util Function  : Print the message to the standard output
* Parameters     : None
* Description    : Get the list of all the Zones
* Change History :
* 03/19/2016    - Sunil Mulagada - Initial Function
*
***************************************************************************************/
exports.message = function(category,moduleDtl,id,message) {  
    var showLog = false;  
	if (DEBUG_MODE == true) {
		if(DEBUG_LEVEL=="INFO") { showLog = true; }
		else if(DEBUG_LEVEL=="WARN" && (category == "info" || category == "err")) { showLog = true; }
		else if(DEBUG_LEVEL=="ERR" || category == "ERROR" ) { showLog = true; }
	}
	if(showLog == true){
		let pirntMsg =info;
		 if(category=="WARN") pirntMsg=warn;
		 else if(category=="ERR" || category == "ERROR") pirntMsg=err;
		 else pirntMsg=info;
		 var contect="";
		 if( typeof(moduleDtl) != 'undefined'){
			 context=moduleDtl.mod_name+"|"+moduleDtl.scriptName+"|"+moduleDtl.fcd
		 }
		console.log("["+pirntMsg(category)+":"+context+":"+id+":"+moment().format('MM-DD-YYYY h:mm:ss')+"] "+message);
	}
}

/**************************************************************************************
* Util Function  : Print the message to the standard output
* Parameters     : None
* Description    : Get the list of all the Zones
* Change History :
* 10/21/2018    - Sunil Mulagada - Initial Function
*
***************************************************************************************/
exports.info = function(message,id=0,moduleDtl=null) {  
    var showLog = false;  
	if (DEBUG_MODE == true) {
		if(DEBUG_LEVEL=="INFO") { showLog = true; }
	}
	if(showLog == true){
		 let printMsg =info;
		 var context="";
		 if( typeof(moduleDtl) != 'undefined' && moduleDtl !=null){
			 context=moduleDtl.mod_name+"|"+moduleDtl.scriptName+"|"+moduleDtl.fcd
		 }
		console.log("["+printMsg("INFO")+":"+context+":"+id+":"+moment().format('MM-DD-YYYY h:mm:ss')+"] "+message);
	}
}
/**************************************************************************************
* Util Function  : Print the message to the standard output
* Parameters     : None
* Description    : Get the list of all the Zones
* Change History :
* 10/21/2018    - Sunil Mulagada - Initial Function
*
***************************************************************************************/
exports.error = function(message,id=0,moduleDtl=null) {  

		 let printMsg = err;
		 var context="";
		 if( typeof(moduleDtl) != 'undefined' && moduleDtl !=null){
			 context=moduleDtl.mod_name+"|"+moduleDtl.scriptName+"|"+moduleDtl.fcd
		 }
		console.log("["+printMsg("ERROR")+":"+context+":"+id+":"+moment().format('MM-DD-YYYY h:mm:ss')+"] "+message);

}
/**************************************************************************************
* Util Function  : Print the message to the standard output
* Parameters     : None
* Description    : Get the list of all the Zones
* Change History :
* 10/21/2018    - Sunil Mulagada - Initial Function
*
***************************************************************************************/
exports.warn = function(message,id=0,moduleDtl=null) {  
    var showLog = false;  
	if (DEBUG_MODE == true) {
		if(DEBUG_LEVEL=="WARN" || DEBUG_LEVEL=="INFO") { showLog = true; }
	}
	if(showLog == true){
		 let printMsg=warn;
		 var context="";
		 if( typeof(moduleDtl) != 'undefined' && moduleDtl !=null){
			 context=moduleDtl.mod_name+"|"+moduleDtl.scriptName+"|"+moduleDtl.fcd
		 }
		console.log("["+printMsg("WARN")+":"+context+":"+id+":"+moment().format('MM-DD-YYYY h:mm:ss')+"] "+message);
	}
}
/**************************************************************************************
* Util Function  : Print the message to the standard output
* Parameters     : None
* Description    : Get the list of all the Zones
* Change History :
* 03/19/2016    - Sunil Mulagada - Initial Function
*
***************************************************************************************/
exports.db ={

	conError : function(category,module,id,message) {  
		    var showLog = false;  
			var context={};
			if (DEBUG_MODE == true) {
				if(DEBUG_LEVEL=="INFO") { showLog = true; }
				else if(DEBUG_LEVEL=="WARN" && (category == "info" || category == "err")) { showLog = true; }
				else if(DEBUG_LEVEL=="ERR" && category == "ERROR" ) { showLog = true; }
			}
			if(showLog == true){
			    let pirntMsg =info;
				if(category=="WARN") pirntMsg=warn;
				else if(category=="ERR" || category == "ERROR") pirntMsg=err;
				else pirntMsg=info;
				var contect="";
				if( typeof(moduleDtl) != 'undefined'){
					context=moduleDtl.mod_name+"|"+moduleDtl.scriptName+"|"+moduleDtl.fcd
				}
				console.log("["+context+"]"+message);
			}
	},
	qryError : function(cntxtDtls,Qry,id,message) {  
		       let pirntMsg=err;
			   l_id = ( message === undefined) ? id  : id.toString()+"-"+message;
				if( typeof(cntxtDtls) != 'undefined'){
					context=cntxtDtls.mod_name+"|"+cntxtDtls.scriptName+"|"+cntxtDtls.fcd
				}		
				let algorithm = "sha256";
				const qry_str=Qry.replace(/\n/g, " ").replace(/\s\s+/g, ' ')
				let digest2 = crypto.createHash(algorithm).update(qry_str).digest("base64") 					
				console.error(digest2+"|"+context+"|"+id+"|"+message+"|"+qry_str);
			
	}

}



