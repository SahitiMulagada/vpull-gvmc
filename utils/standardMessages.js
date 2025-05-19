/********************************************************************************************
---------------------------------------------------------------------------------------------
File              : logmessages.js
Description       : All the standard messages and codes used in the application are listed here.
---------------------------------------------------------------------------------------------
********************************************************************************************/

var moment = require('moment');
const STD_DATE_FORMAT = "YYYY-MM-DD";
var STD_DATE_TIME_FORMAT = "YYYY-MM-DD HH:MM:SS"
var message =  {    "SUCCESS"                 :{"code":200,"message":null}
					,"SUCCESS_LOGIN"          :{"code":200,"message":"User Successfully logged in"}
					,"SUCCESS_OTP_LOGIN"      :{"code":200,"message":"Valid OTP. User Successfully logged in"}
					,"SUCCESS_OTP_REGISTER"   :{"code":200,"message":"Valid OTP. User Successfully registered."}
					,"SUCCESS_OTP"            :{"code":200,"message":"Valid OTP."}
					,"SUCCESS_INSERT"         :{"code":200,"message":"$$OBJ$$ Successfully added."}
					,"SUCCESS_UPDATE"         :{"code":200,"message":"$$OBJ$$ Successfully updated."}
					,"SUCCESS_DELETE"         :{"code":200,"message":"$$OBJ$$ Successfully deleted."}
					,"SUCCESS_UPLOAD"         :{"code":200,"message":"$$OBJ$$ Successfully uploaded."}
					,"NO_DATA_LIST"           :{"code":200,"message": "No $$OBJ$$ found."}
					,"FAILED_INSERT"          :{"code":200,"message": "Sorry. Unable to insert data for $$OBJ$$."}
					,"FAILED_UPDATE"          :{"code":200,"message": "Sorry. Unable to update data for $$OBJ$$."}
					
					,"FAILED_DELETE"          :{"code":200,"message": "Sorry. Unable to delete data for $$OBJ$$."}
					,"ERROR_INSERT"           :{"code":605,"message": "Sorry. Unable to insert data for $$OBJ$$."}
					,"ERROR_UPDATE"           :{"code":605,"message": "Sorry. Unable to update data for $$OBJ$$."}
					,"ERROR_DELETE"           :{"code":605,"message": "Sorry. Unable to delete data for $$OBJ$$."}
					,"ERROR_INSERT_DUPLICATE" :{"code":605,"message": "Sorry. Unable to insert data for $$OBJ$$."}
					,"ERROR_UPDATE_DUPLICATE" :{"code":605,"message": "Sorry. Unable to update data for $$OBJ$$."}
					,"ZERO_DELETE"            :{"code":200,"message": "Sorry it seems the data for this $$OBJ$$ is already deleted/doesn't exists(active)."}
					,"ZERO_UPDATE"            :{"code":200,"message": "Sorry it seems the data for this $$OBJ$$ is already deleted/doesn't exists(active). Unable to update now."}
					,"NO_DATA_FOUND_ENTRY"    :{"code":200,"message":"No $$OBJ$$ found for the provided $$OBJ_ID$$."}
					,"LOGGED_OUT"             :{"code":200,"message":"User logged out."}
					,"TELEGRAM_SEND"          :{"code":200,"message":"Telegram Message successfully send."}
					,"WHATSAPP_SEND"          :{"code":200,"message":"Whatsapp Message successfully send."}
					,"EMAIL_SEND"             :{"code":200,"message":"Email Message successfully send."}
					,"SMS_SEND"               :{"code":200,"message":"SMS Message successfully send."}
					,"PUSH_SEND"              :{"code":200,"message":"Push Notification successfully send."}
					,"LOCATION_OUSIDE_LIMITS" :{"code":200,"message":"Your location provided is outside the city limits."}
					,"TELEGRAM_BOT_ACTVE_MSG" :{"code":200,"message":"Please paste this command \"/register RMC $$USR_ID$$ $$OTP$$\" in Telegram bot after clicking on this link https://telegram.me/wetrackon. This OTP code/this command is valid for next $$OTP_VALID_TIME$$ "}
					,"TELEGRAM_BOT_ACTIVE" 	  :{"code":200,"message":"Telegram integration for your user id is Active."}
					,"SECURITY_ISSUE"         :{"code":404,"message":"You are not autherized to call this API like this.Please contact Dreamstep support for more details."}
					,"API_ATTEMTS_EXCEED"    :{"code":305,"message":"You have made too many failed attempts in a short period of time, please try again."}

					, "TOKEN_EXPIRED"          :{"code":403,"message":"Token expired."}
					, "SESSION_EXPIRED"        :{"code":403,"message":"Session expired. Please login again."}
					, "INVALID_TOKEN"          :{"code":403,"message":"Invalid token sent. Please login again."}
			 	   , "ACCESS_DENIED"          :{"code":404,"message":"Access denied. You do not have permission to perform this action. Please contact your admin."}
				   , "INVALID_DATA_FORMAT"    :{"code":405,"message":"Data send in wrong format"}
				   , "UN_AUTH_ACCESS"         :{"code":406,"message":"Unauthorized access/attempt. Please check and retry"}
				   , "INVALID_OTP"            :{"code":407,"message":"Invalid/ Expired OTP"}
				   , "INVALID_CREDENTIALS"    :{"code":408,"message":"Invalid credentials.Please retry"}
				   , "SESSION_ERR"    		  :{"code":408,"message":"Session Database Query/Connection Error"}
				   , "TOOMANY_ATTEMPTS"       :{"code":409,"message":"Too many wrong attempts. Please try after 24hrs/contact support."}
				   , "INVALID_PHONE"          :{"code":410,"message":"Invalid Phone number."}
				   , "INVALID_CAPTCHA"        :{"code":411,"message":"Invalid Captcha code entered.Please re-try with correct one."}
				   , "ACCOUNT_LOCKED"         :{"code":412,"message":"Account is locked.Please retry after 24hrs/reset using registered mobile number."}
				   , "USER_NOT_EXIST"         :{"code":413,"message":"User not exist. Please Sign up"}
				   , "RESET_PWD"         	  :{"code":414,"message":"Please visit forgot password link to reset your password."}
				   , "USER_EXIST"         	  :{"code":415,"message":"User already exist. Please Sign in"}
				   , "INVALID_FILE_FORMAT"    :{"code":416,"message":"Invalid file format. Please check and try again."}
				   , "NO_DATA_FOUND"          :{"code":417,"message":"No data found. Please check the reference number and retry."}
				   , "PROJECTS_NOT_FOUND"	  :{"code":418,"message":"No Projects Found."}
				   , "IMAGE_NOT_FOUND"	      :{"code":419,"message":"Please Upload Image."}
				   , "INVALID_QUERY_PERMS"    :{"code":600,"message":"Invalid Parameters send"}
			       , "IVALID_DATA" 			  :{"code":601,"message":"Internal Data Provided"}
			       , "NO_REQ_FIELDS" 		  :{"code":602,"message":"Not all required fields are provided"}
			       , "INVALID_DATE" 		  :{"code":603,"message":"Invalid date format. All dates should be in "+STD_DATE_FORMAT+" format"}
				   , "INVALID_DATE_TIME" 	  :{"code":703,"message":"Invalid date format. All dates should be in "+STD_DATE_TIME_FORMAT+" format"}
			       , "UN_REQ_FIELDS" 		  :{"code":604,"message":"Invalid parameters/data send. Please re-check."}
				   , "INVALID_PWD"            :{"code":606,"message":"Invalid/Week Password provided"}
				   , "INVALID_FIELDS_FORMAT"  :{"code":607,"message":"The provided fields and not in valid format"}
				   ,"NOCHANGE_UPDATE"         : {"code":608,"message": "Sorry. Unable to update data as there are no changes."}
				   ,"UN_REG_TABLE"            : {"code":609,"message": "Unregistered table."}
				   ,"CANT_SW_DELETED"         : {"code":610,"message": "NOT enabled to show deleted/disabled records."}
				   ,"NO_DEL_RECORDS"         : {"code":610,"message": "NO deleted $$OBJ$$ records found."}
				   ,"NO_AUDIT_RECORDS"         : {"code":610,"message": "NO audit records found for $$OBJ$$."}

				   , "DB_CONNECTION_ISSUE"    :{"code":700,"message":"Database Query/Connection Error"}
				   , "DB_QUERY_ISSUE"         :{"code":700,"message":"Database Query/Connection Error"}
				   , "MODEL_ERR"              :{"code":700,"message":"Something went wrong"}
				   , "GENERIC_ERROR"          :{"code":701,"message":"Something went wrong"}
				   , "SYNTAX_ERROR"           :{"code":701,"message":"Something went wrong. The error is reported to the administrator."}
				   , "INVALID_ROUTE"          :{"code":702,"message":"Requested route not available"}
				   , "TABLE_EXISTS"          :{"code":703,"message":"Same Table exists"}


            };
/**************************************************************************************
* Controller     : varSuccessMsg
* Parameters     : Messace Key Code Name
* Description    : Builds the Success message JSON and returns it for df.formatSucessRes function
* Change History :
* 07/04/2021    - Sunil Mulagada - Initial Function
*
***************************************************************************************/
exports.varSuccessMsg =(MESSAGE_CD,VALUES=[])=>{
	var l_msg=message[MESSAGE_CD]
	for(i=0;i<VALUES.length;i++){
		l_msg.message=l_msg.message.replace('$$'+VALUES[i].k+'$$',VALUES[i].v);
	}
	return { "success_status": l_msg.code, "success_msg": l_msg.message }
}
/**************************************************************************************
* Controller     : varErrorMsg
* Parameters     : Messace Key Code Name
* Description    : Builds the Error message JSON and returns it for df.formatErrorRes function
* Change History :
* 07/04/2021    - Sunil Mulagada - Initial Function
*
***************************************************************************************/
exports.varErrorMsg =(MESSAGE_CD,VALUES=[])=>{
	try{
		var l_msg=message[MESSAGE_CD]
		for(i=0;i<VALUES.length;i++){
			l_msg.message=l_msg.message.replace('$$'+VALUES[i].k+'$$',VALUES[i].v);
		}
		return { "error_status": l_msg.code, "err_message": l_msg.message }
	}catch(e){
		console.log(e)
	}

}
exports.message =  message;
