var log = require(appRoot + '/utils/logmessages');
var std = require(appRoot + '/utils/standardMessages');
var _ = require('lodash');
var xss = require("xss");
const { check } = require('express-validator')

exports.validate_input_params = function (json_var, fields, callback) {

	var t_fieldArray = getInputParams(fields);
	var t_recvdFieldsDataArray = getJsonParamValues(json_var);
	var t_recvdFieldsKeysArray = getJsonParamsWithArray(json_var);

	var formated_array_to_validate = [];
	var formated_received_keys = [];
	// console.log(json_var)
	// console.log(fields)
	for (var k = 0; k < t_recvdFieldsDataArray.length; k++) {
		var rec_formated_key = t_recvdFieldsKeysArray[k].replace(/ *\[[^\]]*]/, '.+');
		formated_received_keys.push(rec_formated_key);
		if (t_fieldArray.indexOf(rec_formated_key) < 0) {
			return_errors = true;
			callback(false, { "status": std.message.UN_REQ_FIELDS.code, "msg": "Error in sending the required fields to the server.Please recheck and submit.", "error_msg": std.message.UN_REQ_FIELDS.message + ". Please check the attribute '" + t_recvdFieldsKeysArray[k] + "'. Only allowed fields are " + t_fieldArray });
			return;
		} else {
			var fld_indes = t_fieldArray.indexOf(rec_formated_key);
			if (rec_formated_key == fields[fld_indes].field) {
				_.union(formated_array_to_validate.push({
					"field": rec_formated_key
					, "type": fields[fld_indes].type
					, "required": fields[fld_indes].required
					, "name": fields[fld_indes].name
					, "mx_ct": fields[fld_indes].mx_ct
					, "mn_ct": fields[fld_indes].mn_ct
					, "recvdFieldsKey": t_recvdFieldsKeysArray[k]
					, "recvdFieldsValue": t_recvdFieldsDataArray[k]
				}))
			}
		}
	}
	var t_alwdFieldArray = t_fieldArray;
	var return_errors = false;
	// Check if all the required fields are send

	for (var k = 0; k < fields.length; k++) {
		if (fields[k].required == true && !(formated_received_keys.includes(fields[k].field))) {
			let msg = ((fields[k].name === undefined || fields[k].name === '' || fields[k].name === null || fields[k].name === 'null' || fields[k].name === 'undefined') ? ("Required field(s) can not be empty") : (fields[k].name + " is required."))
			return_errors = true;
			callback(false, { "status": std.message.NO_REQ_FIELDS.code, "msg": msg, "error_msg": fields[k].field + " is a required field and can not be empty." });
			return;
			break;
		}

	}

	for (var k = 0; k < formated_array_to_validate.length; k++) {

		validate_types(formated_array_to_validate[k].name, formated_array_to_validate[k].recvdFieldsValue, formated_array_to_validate[k].recvdFieldsKey, formated_array_to_validate[k].type, formated_array_to_validate[k].required, return_errors, formated_array_to_validate[k].mx_ct, formated_array_to_validate[k].mn_ct, (err, result) => {
			if (err) {
				return_errors = true;
				callback(err, result);
				return;
			} else {
				// callback(err,result);return;
				null;
			}
		})
	}
	if (return_errors == false) {
		callback(false, { "status": 1, "msg": null, "data": null });
		return;
	}
}

validate_types = function (field_name, fld_value, field_key, field_type, required_in, return_errors, mx_ct, mn_ct, callback) {
	if (typeof fld_value === "string") {
		if (!(mx_ct == null) && fld_value.length > mx_ct) {
			let msg = ((field_name === undefined) ? ("The length of ") : (field_name + " can not be greater than " + mx_ct))
			callback(true, { "status": std.message.IVALID_DATA.code, "msg": msg, "error_msg": field_key + " can not be more than " + mx_ct + " length" });
			return_errors = true;
			return;
		} else if (!(mn_ct == null) && fld_value.length < mn_ct) {
			let msg = ((field_name === undefined) ? ("The length of ") : (field_name + " can not be less than " + mn_ct))
			callback(true, { "status": std.message.IVALID_DATA.code, "msg": msg, "error_msg": field_key + " can not be shorter than " + mn_ct + " characters in length." });
			return_errors = true;
			return;
		}
	} else {
		if (!(mx_ct == null) && fld_value > mx_ct) {
			let msg = ((field_name === undefined) ? ("The value of ") : (field_name + " can not be greater than " + mx_ct))
			callback(true, { "status": std.message.IVALID_DATA.code, "msg": msg, "error_msg": field_key + " can not be more than " + mx_ct + "." });
			return_errors = true;
			return;
		} else if (!(mn_ct == null) && fld_value < mn_ct) {
			let msg = ((field_name === undefined) ? ("The value of ") : (field_name + " can not be less than " + mn_ct))
			callback(true, { "status": std.message.IVALID_DATA.code, "msg": msg, "error_msg": field_key + " can not be smaller than " + mn_ct + "." });
			return_errors = true;
			return;
		}
	}
	if (required_in && fld_value === '') {
		let msg = ((field_name === undefined) ? ("Value can not be null/empty.") : (field_name + " can not be null/empty."))
		callback(true, { "status": std.message.IVALID_DATA.code, "msg": msg, "error_msg": field_key + " is null. Please provide proper value." });
		return_errors = true;
		return;
	} else if (!required_in && (!fld_value || fld_value == '')) {
		if (return_errors == false) callback(false, { "status": 1, "msg": null, "data": null });
		return;
	}
	else if (field_type == "decimal") {
		let val = new checkdata(fld_value).isDecimal();
		if (!val.valid) {
			let msg = ((field_name === undefined) ? (fld_value + " is not a valid Decimal.") : (field_name + " is not valid.Please check and re-submit."))
			if (return_errors == false) callback(true, { "status": std.message.NO_REQ_FIELDS.code, "msg": msg, "error_msg": field_key + " is not valid." });
			return_errors = true;
			return;
		}
	}
	else if (field_type == "int") {
		if (!isInt(fld_value)) {
			let msg = ((field_name === undefined) ? ("Invalid Integer value.") : (field_name + " is not a valid Integer."))
			callback(true, { "status": std.message.NO_REQ_FIELDS.code, "msg": msg, "error_msg": field_key + " is not a valid Integer." });
			return_errors = true;
			return;
		}

	}
	else if (field_type == "date") {

		if (fld_value.indexOf("'") == 0) {

			fld_value = fld_value.substring(1, fld_value.length - 1);
		}

		if (!isValidDate(fld_value)) {
			let msg = ((field_name === undefined) ? ("Invalid date format.All date fields need to be " + std.STD_DATE_FORMAT + " format.") : (field_name + " is having invalid date format.All date fields need to be " + std.STD_DATE_FORMAT + " format."))
			callback(true, { "status": std.message.NO_REQ_FIELDS.code, "msg": msg, "error_msg": field_key + " is not in valid date format. All date fields need to be " + std.STD_DATE_FORMAT + " format." });
			return_errors = true;
			return;
		}
	}
	else if (field_type == "bol") {

		if (fld_value == 'true') {
			fld_value = true;
		} else if (fld_value == 'false') {
			fld_value = false;
		}
		if (fld_value != 1 && fld_value != 0 && fld_value != true && fld_value !== false) {
			let msg = ((field_name === undefined) ? (field_key + " is not valid boolean value. Only 1 or 0 are accepted values for this field.") : (field_name + "  is not valid boolean value. Only 1 or 0 are accepted values for this field."))
			callback(true, { "status": std.message.IVALID_DATA.code, "msg": msg, "error_msg": field_key + " is not valid boolean value. Only 1 or 0 are accepted values for this field." });
			return_errors = true;
			return;
		}
	} else if (field_type == "capcha") {
		let val = new checkdata(fld_value).ds_trim().isCapcha();
		if (!val.valid) {
			callback(true, { "status": std.message.IVALID_DATA.code, "msg": "Capcha is not a valid(4 Alpha Numeric).", "error_msg": field_key + " is not a valid(4 Alpha Numeric)." });
			return_errors = true;
			return;
		}
	} else if (field_type == "otp") {
		let val = new checkdata(fld_value).isOtp();
		if (!val.valid) {
			callback(true, { "status": std.message.IVALID_DATA.code, "msg": "OTP is not a valid OTP(4 digits).", "error_msg": field_key + " is not a valid OTP(4 digits)." });
			return_errors = true;
			return;
		}
	}
	else if (field_type == "alpha") {
		let val = new checkdata(fld_value).ds_trim().isAlpha();
		if (!val.valid) {
			let msg = ((field_name === undefined) ? ("invalid data provided. Please check and re-submit.") : (field_name + " is not a valid String.Only alphabits are allowed.Please check and re-submit."))
			callback(true, { "status": std.message.IVALID_DATA.code, "msg": msg, "error_msg": field_key + " is not a valid alphabet string." });
			return_errors = true;
			return;
		}
	} else if (field_type == "alpha_space") {
		let val = new checkdata(fld_value).ds_trim().isAlphaWithSpace();
		if (!val.valid) {
			let msg = ((field_name === undefined) ? ("invalid data provided. Please check and re-submit.") : (field_name + " is not a valid String.Only alphabits and space are allowed.Please check and re-submit."))
			callback(true, { "status": std.message.IVALID_DATA.code, "msg": msg, "error_msg": field_key + " is not a valid alphabet string." });
			return_errors = true;
			return;
		}
	} else if (field_type == "alpha_space_dot") {
		let val = new checkdata(fld_value).ds_trim().isAlphaWithSpaceDot();
		if (!val.valid) {
			let msg = ((field_name === undefined) ? ("invalid data provided. Please check and re-submit.") : (field_name + " is not a valid String.Only alphabits, space and dot are allowed.Please check and re-submit."))
			callback(true, { "status": std.message.IVALID_DATA.code, "msg": msg, "error_msg": field_key + " is not a valid alphabet string." });
			return_errors = true;
			return;
		}
	}
	else if (field_type == "special_name") {
		let val = new checkdata(fld_value).ds_trim().isSpecialName();
		if (!val.valid && val.data.length != 0) {
			let msg = ((field_name === undefined) ? ("invalid data provided. Please check and re-submit.") : (field_name + " is not a valid String.Alphabits,space, Numbers, -()_/.& are allowed.Please check and re-submit."))
			callback(true, { "status": std.message.NO_REQ_FIELDS.code, "msg": msg, "error_msg": field_key + " is not a valid String.Alphabits,space, Numbers, -()_/.& are allowed" });
			return_errors = true;
			return;
		}

	} else if (field_type == "username") {
		let val = new checkdata(fld_value).ds_trim().isUserName();
		if (!val.valid) {
			let msg = ((field_name === undefined) ? ("Username is not valid.Please check and re-submit.") : (field_name + " is not a valid.Please check and re-submit."))
			callback(true, { "status": std.message.NO_REQ_FIELDS.code, "msg": msg, "error_msg": field_key + " is not a valid." });
			return_errors = true;
			return;
		}
	} else if (field_type == "saltedhash") {
		let msg = ((field_name === undefined) ? ("Password is not valid") : (field_name + " is not a valid."))
		let val = new checkdata(fld_value).ds_trim().isSaltedHash();
		if (!val.valid) {
			let msg = ((field_name === undefined) ? ("Password is not valid. Please check and re-submit.") : (field_name + " is not a valid.Please check and re-submit."))
			callback(true, { "status": std.message.NO_REQ_FIELDS.code, "msg": msg, "error_msg": field_key + " is not a valid password." });
			return_errors = true;
			return;
		}
	}
	else if (field_type == "accounthead") {
		let msg = ((field_name === undefined) ? ("Accounthead is not valid") : (field_name + " is not a valid."))
		let val = new checkdata(fld_value).ds_trim().isAccountHead();
		if (!val.valid) {
			let msg = ((field_name === undefined) ? ("Accounthead is not valid. Please check and re-submit.") : (field_name + " is not a valid.Please check and re-submit."))
			callback(true, { "status": std.message.NO_REQ_FIELDS.code, "msg": msg, "error_msg": field_key + " is not a valid password." });
			return_errors = true;
			return;
		}
	} else if (field_type == "password") {
		let msg = ((field_name === undefined) ? ("Password is not valid") : (field_name + " is not a valid."))
		let val = new checkdata(fld_value).ds_trim().isPassword();
		if (!val.valid) {
			let msg = ((field_name === undefined) ? ("Password is not valid. Please check and re-submit.") : (field_name + " is not a valid.Please check and re-submit."))
			callback(true, { "status": std.message.NO_REQ_FIELDS.code, "msg": msg, "error_msg": field_key + " is not a valid password." });
			return_errors = true;
			return;
		}
	}
	else if (field_type == "alphanumeric") {
		// console.log("alphanumeric field_name :: "+field_name)
		let val = new checkdata(fld_value).ds_trim().isAlphanumeric();
		if (!val.valid) {
			let msg = ((field_name === undefined) ? ("invalid data provided. Please check and re-submit.") : (field_name + " is not a valid Alphanumeric.Please check and re-submit."))
			callback(true, { "status": std.message.NO_REQ_FIELDS.code, "msg": msg, "error_msg": field_key + " is not a valid Alphanumeric." });
			return_errors = true;
			return;
		}
	} else if (field_type == "description") {
		// console.log("description field_name :: "+field_name)
		let val = new checkdata(fld_value).ds_trim().isDescription();
		if (!val.valid && val.data.length != 0) {
			let msg = ((field_name === undefined) ? ("invalid data provided. Please check and re-submit.") : (field_name + " is not a valid Alphanumeric.Please check and re-submit."))
			callback(true, { "status": std.message.NO_REQ_FIELDS.code, "msg": msg, "error_msg": field_key + " is not a valid Alphanumeric." });
			return_errors = true;
			return;
		}
	}
	else if (field_type == "htmldescription") {
		let val = new checkdata(fld_value).ds_trim().isHtmlDescription();
		if (!val.valid && val.data.length != 0) {
			let msg = ((field_name === undefined) ? ("invalid data provided. Please check and re-submit.") : (field_name + " is not a valid Alphanumeric.Please check and re-submit."))
			callback(true, { "status": std.message.NO_REQ_FIELDS.code, "msg": msg, "error_msg": field_key + " is not a valid Alphanumeric." });
			return_errors = true;
			return;
		}
	}
	else if (field_type == "phone") {
		// console.log("validating Phone No :: "+field_key)
		// console.log("validating Phone No :: "+fld_value)
		if (!isInt(fld_value)) {
			let msg = ((field_name === undefined) ? ("Invalid Phone number.Please check and re-submit.") : ("Invalid Phone number.Please check and re-submit."))
			callback(true, { "status": std.message.NO_REQ_FIELDS.code, "msg": msg, "error_msg": field_key + " is Not a valid Phone number." });
			return_errors = true;
			return;
		} else if (ds_trim(fld_value) && ds_trim(fld_value).toString().length != 10) {
			// console.log("Not validphne no ::"+fld_value)
			// console.log("Not validphne no ::"+ds_trim(fld_value).toString())
			let msg = ((field_name === undefined) ? ("Please enter 10 digits in phone number field.Please check and re-submit.") : ("Please enter 10 digits in phone number field.Please check and re-submit."))
			callback(true, { "status": std.message.NO_REQ_FIELDS.code, "msg": msg, "error_msg": field_key + " is Not a valid Phone number." });
			return_errors = true;
			return;
		}
	}
	else if (field_type == "email") {
		let val = new checkdata(fld_value).ds_trim().isEmail();
		if (!val.valid) {
			let msg = ((field_name === undefined) ? (fld_value + " is not a valid email.Please check and re-submit.") : (field_name + " is not a valid email.Please check and re-submit."))
			if (return_errors == false) callback(true, { "status": std.message.NO_REQ_FIELDS.code, "msg": msg, "error_msg": field_key + " is not a valid email." });
			return_errors = true;
			return;
		}
	}
	else if (field_type == "object") {
		if (!(typeof (fld_value) === 'object')) {
			let msg = field_name + " need to be JSON.Please check and re-submit."
			if (return_errors == false) callback(true, { "status": std.message.NO_REQ_FIELDS.code, "msg": msg, "error_msg": field_key + " is not a valid JSON." });
			return_errors = true;
			return;
		}
	}
	else if (field_type == "lat") {
		let val = new checkdata(fld_value).ds_trim().islat();
		if (!val.valid) {
			return_errors = true;
			let msg = ((field_name === undefined) ? (fld_value + " is not a valid Location.") : (field_name + " is not valid.Please check and re-submit."))
			callback(true, { "status": std.message.NO_REQ_FIELDS.code, "msg": msg, "error_msg": field_key + " is not valid." });
			return;
		}
	}
	else if (field_type == "lng") {
		let val = new checkdata(fld_value).ds_trim().islng();
		if (!val.valid) {
			let msg = ((field_name === undefined) ? (fld_value + " is not a valid Location.") : (field_name + " is not valid.Please check and re-submit."))
			if (return_errors == false) callback(true, { "status": std.message.NO_REQ_FIELDS.code, "msg": msg, "error_msg": field_key + " is not valid." });
			return_errors = true;
			return;
		}
	} else if (field_type == "base64") {
		let val = new checkdata(fld_value).isBase64();
		if (!val.valid) {
			let msg = ((field_name === undefined) ? (fld_value + " is not a valid File.") : (field_name + " is not valid.Please check and re-submit."))
			if (return_errors == false) callback(true, { "status": std.message.NO_REQ_FIELDS.code, "msg": msg, "error_msg": field_key + " is not valid." });
			return_errors = true;
			return;
		}
	}
	else if (field_type == "isBase64Pdf") {
		let val = new checkdata(fld_value).isBase64Pdf();
		if (!val.valid) {
			let msg = ((field_name === undefined) ? (fld_value + " is not a valid File.") : (field_name + " is not valid.Please check and re-submit."))
			if (return_errors == false) callback(true, { "status": std.message.NO_REQ_FIELDS.code, "msg": msg, "error_msg": field_key + " is not valid." });
			return_errors = true;
			return;
		}
	}
	else if (field_type == "base64Atch") {
		let val = new checkdata(fld_value).isBase64Atch();
		if (!val.valid) {
			let msg = ((field_name === undefined) ? (fld_value + " is not a valid File.") : (field_name + " is not valid.Please check and re-submit."))
			if (return_errors == false) callback(true, { "status": std.message.NO_REQ_FIELDS.code, "msg": msg, "error_msg": field_key + " is not valid." });
			return_errors = true;
			return;
		}
	}
	else if (field_type == "filename") {
		let val = new checkdata(fld_value).ds_trim().isFilename();
		if (!val.valid) {
			let msg = ((field_name === undefined) ? (fld_value + " is not a valid File Name.") : (field_name + " is not valid.Please check and re-submit."))
			if (return_errors == false) callback(true, { "status": std.message.NO_REQ_FIELDS.code, "msg": msg, "error_msg": field_key + " is not valid." });
			return_errors = true;
			return;
		}
	}
	else if (field_type == "file_local_path") {
		let val = new checkdata(fld_value).ds_trim().isFileLocalPath();
		if (!val.valid) {
			let msg = ((field_name === undefined) ? (fld_value + " is not a valid File Name/Path.") : (field_name + " is not valid.Please check and re-submit."))
			if (return_errors == false) callback(true, { "status": std.message.NO_REQ_FIELDS.code, "msg": msg, "error_msg": field_key + " is not valid." });
			return_errors = true;
			return;
		}
	}
	else if (field_type == "base64_file_type") {
		let val = new checkdata(fld_value).isBase64_file_type();
		if (!val.valid) {
			let msg = ((field_name === undefined) ? (fld_value + " is not a valid File type.") : (field_name + " is not valid.Please check and re-submit."))
			if (return_errors == false) callback(true, { "status": std.message.NO_REQ_FIELDS.code, "msg": msg, "error_msg": field_key + " is not valid." });
			return_errors = true;
			return;
		}
	} else if (field_type == "time") {
		let val = new checkdata(fld_value).ds_trim().isTime();
		if (!val.valid) {
			let msg = ((field_name === undefined) ? (fld_value + " is not valid time.") : (field_name + " is not valid.Please check and re-submit."))
			if (return_errors == false) callback(true, { "status": std.message.NO_REQ_FIELDS.code, "msg": msg, "error_msg": field_key + " is not valid." });
			return_errors = true;
			return;
		}
	}
	else if (field_type == "timestamp") {
		if (!isValidDateTime(fld_value)) {
			let msg = ((field_name === undefined) ? ("Invalid date and time format.All date fields need to be " + std.STD_DATE_TIME_FORMAT + " format.") : (field_name + " is having invalid date format.All date fields need to be " + std.STD_DATE_TIME_FORMAT + " format."))
			callback(true, { "status": std.message.NO_REQ_FIELDS.code, "msg": msg, "error_msg": field_key + " is not in valid date format. All date fields need to be " + std.STD_DATE_TIME_FORMAT + " format." });
			return_errors = true;
			return;
		}
	}
	else if (field_type == "url") {
		let val = new checkdata(fld_value).isUrl();
		if (!val.valid) {
			let msg = ((field_name === undefined) ? (fld_value + " is not a valid URL.") : (field_name + " is not valid.Please check and re-submit."))
			if (return_errors == false) callback(true, { "status": std.message.NO_REQ_FIELDS.code, "msg": msg, "error_msg": field_key + " is not valid." });
			return_errors = true;
			return;
		}
	}
	else if (field_type == "s3url") {
		let val = new checkdata(fld_value).isS3Url();
		if (!val.valid) {
			let msg = ((field_name === undefined) ? (fld_value + " is not a valid S3 URL.") : (field_name + " is not valid.Please check and re-submit."))
			if (return_errors == false) callback(true, { "status": std.message.NO_REQ_FIELDS.code, "msg": msg, "error_msg": field_key + " is not valid." });
			return_errors = true;
			return;
		}
	}
	else if (field_type == "amount") {
		let val = new checkdata(fld_value).isAmount();
		if (!val.valid) {
			let msg = ((field_name === undefined) ? (fld_value + " is not a valid Amount.") : (field_name + " is not valid.Please check and re-submit."))
			if (return_errors == false) callback(true, { "status": std.message.NO_REQ_FIELDS.code, "msg": msg, "error_msg": field_key + " is not valid." });
			return_errors = true;
			return;
		}
	}
	else if (field_type == "array") {
		let val = new checkdata(fld_value).islng();
		if (!val.valid) {
			let msg = ((field_name === undefined) ? (fld_value + " is not a valid Array.") : (field_name + " is not valid.Please check and re-submit."))
			if (return_errors == false) callback(true, { "status": std.message.NO_REQ_FIELDS.code, "msg": msg, "error_msg": field_key + " is not valid." });
			return_errors = true;
			return;
		}
	}
	else if (field_type == "contactno") {
		let val = new checkdata(fld_value).iscontactno();
		if (!val.valid) {
			let msg = ((field_name === undefined) ? (fld_value + " is not a valid Contact Number.") : (field_name + " is not valid.Please check and re-submit."))
			if (return_errors == false) callback(true, { "status": std.message.NO_REQ_FIELDS.code, "msg": msg, "error_msg": field_key + " is not valid." });
			return_errors = true;
			return;
		}
	}
	else if (field_type == "aadhar") {
		let msg = ((field_name === undefined) ? ("Aadhar is not valid") : (field_name + " is not a valid."))
		let val = new checkdata(fld_value).ds_trim().isAadharNumber();
		if (!val.valid) {
			let msg = ((field_name === undefined) ? ("Aadhar is not valid. Please check and re-submit.") : (field_name + " is not a valid.Please check and re-submit."))
			callback(true, { "status": std.message.NO_REQ_FIELDS.code, "msg": msg, "error_msg": field_key + " is not a valid password." });
			return_errors = true;
			return;
		}
	}

	else if (field_type == "others") {
		console.log("Not in defined data types for validation");
		if (return_errors == false) callback(true, { "status": 1, "msg": null, "data": null });
	}
	else {
		console.log("Not in defined data types for validation");
		if (return_errors == false) callback(false, { "status": 1, "msg": null, "data": null });
	}


	
}
class checkdata {

	constructor(data) {
		this.data = data;
		this.valid = true;
	}
	isSaltedHash() {
		if (this.valid == false) return false;
		else this.valid = /^[a-zA-Z0-9]{32}$/.test(this.data);
		return this;
	}
	isPassword() {
		if (this.valid == false) return false;
		else this.valid = /^(?=.*[0-9])(?=.*[a-zA-Z])(?=.*[!@#$%^_&*])[a-zA-Z0-9!@#$%^_&*]{6,20}$/.test(this.data);
		return this;
	}
	isUserName() {
		if (this.valid == false) return false;
		else this.valid = /^[a-zA-Z0-9!@#-_]{4,20}$/.test(this.data);
		return this;
	}
	isAlpha() {
		if (this.valid == false) return false;
		else this.valid = /^[a-zA-Z]{1,256}$/.test(this.data);
		return this;
	}
	isAlphaWithSpace() {
		if (this.valid == false) return false;
		else if (this.data && this.data.trim().length == 0) return false;
		else this.valid = /^[a-zA-Z ]{1,256}$/.test(this.data);
		return this;
	}
	isAlphaWithSpaceDot() {
		if (this.valid == false) return false;
		else this.valid = /^[a-zA-Z.0-9 ]{1,256}$/.test(this.data);
		return this;
	}
	isSpecialName() {
		if (this.valid == false) return false;
		else this.valid = /^[a-zA-Z0-9 .&_()//-]{1,256}$/.test(this.data);
		return this;
	}
	isAlphanumeric() {
		if (this.valid == false) return false;
		else this.valid = /^[A-Za-z0-9]{1,}$/.test(this.data);
		return this;
	}

	isDescription() {
		if (this.valid == false) return false;
		else this.valid = /^[\na-zA-Z0-9 !@#$%^_&()*.,:;//-]{1,5000}$/.test(this.data);
		return this;
	}
	isHtmlDescription() {
		if (this.valid == false) return false;
		else this.valid = /^[\na-zA-Z0-9 !@#$%^_&*.,:/<>"=/-]{1,5000}$/.test(this.data);
		return this;
	}
	isCapcha() {
		if (this.valid == false) return false;
		else this.valid = /^[A-Za-z0-9]{4}$/.test(this.data);
		return this;
	}
	isOtp() {
		if (this.valid == false) return false;
		else this.valid = /^[0-9]{4}$/.test(this.data);
		return this;
	}
	ds_trim() {
		// console.log(this.data.toString().trim()[0])
		if (this.data == null) return null
		else if (this.data.toString().trim()[0] == "'")
			this.data = this.data.toString().trim().substring(1, this.data.length - 1).trim();
		else
			this.data = this.data.toString().trim();

		return this;
	}
	inValues() {
		this.data = this.data.toString().trim();
		return this;
	}
	isPhoneNo() {
		if (this.valid == false) return false;
		else this.valid = /^[2-9]\d{2}[2-9]\d{2}\d{4}$/.test(this.data);
		return this;
	}
	isEmail() {
		if (this.valid == false) return false;
		else this.valid = /\S+@\S+\.\S+/.test(this.data);
		return this;
	}
	// isDecimal() {
	// 	if (this.valid == false) return false;
	// 	else this.valid = /^-{0,1}\d*\.{0,1}\d+$/.test(this.data);
	// 	return this;
	// }
	isInt() {
		if (this.valid == false) return false;
		else this.valid = /^-{1,12}\d*\+$/.test(this.data);
		return this;
	}
	// var countDecimals = function (value) {
	// 	if(Math.floor(value) === value) return 0;
	// 	return value.toString().split(".")[1].length || 0; 
	// }
	islat() {
		if (this.valid == false) return false;
		else
			this.valid = (isFinite(this.data) && Math.abs(this.data) <= 90);
		return this;
	}
	islng() {
		if (this.valid == false) return false;
		else this.valid = (isFinite(this.data) && Math.abs(this.data) <= 180);
		return this;
	}
	isBase64() {
		if (this.valid == false) return false;
		else this.valid = /^data:image\/([a-zA-Z]*);base64,([^\"]*)$/.test(this.data);
		return this;
	}
	isBase64Pdf() {
		if (this.valid == false) return false;
		else this.valid = /^data:application\/([a-zA-Z]*);base64,([^\"]*)$/.test(this.data);
		return this;
	}
	isBase64Atch() {
		if (this.valid == false) return false;
		else this.valid = /^data:([a-zA-Z]*)\/([a-zA-Z.-]*);base64,([^\"]*)$/.test(this.data);
		return this;
	}
	isBase64_file_type() {
		if (this.valid == false) return false;
		else this.valid = /^[\w,\s-]+\/[A-Za-z]{3,4}$/.test(this.data);
		return this;
	}
	isFilename() {
		if (this.valid == false) return false;
		else this.valid = /^\.[a-zA-Z0-9\s_\\.\-\(\):]$/.test(this.data);
		return this;
	}
	isFileExt() {
		if (this.valid == false) return false;
		else this.valid = /^[A-Za-z]{3,4}$/.test(this.data);
		return this;
	}
	isTime() {
		if (this.valid == false) return false;
		else this.valid = /(?:[01]\d|2[0123]):(?:[012345]\d):(?:[012345]\d)/.test(this.data);
		return this;
	}
	isNull() {
		if (this.valid == false) return false;
		else this.valid = /^null|$/.test(this.data);
		return this;
	}
	isUrl() {
		if (this.valid == false) return false;
		else this.valid = /(https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|www\.[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9]+\.[^\s]{2,}|www\.[a-zA-Z0-9]+\.[^\s]{2,})/.test(this.data);
		return this;
	}
	isS3Url() {
		if (this.valid == false) return false;
		else this.valid = /(s3-|s3\.)?(.*)\.amazonaws\.com([a-zA-Z0-9_./]*)/.test(this.data);
		return this;
	}
	isAccountHead() {
		if (this.valid == false) return false;
		else if (/^0*$/.test(this.data)) return false;
		else this.valid = /^[0-9-]{25}$/.test(this.data);
		return this;
	}
	isAadharNumber() {
		// if (this.valid == false) return false;
		// else if (/^0*$/.test(this.data)) return false;
		// else this.valid = /^[0-9]{12}$/.test(this.data);
		// return this;


		// isValidAadhar() {
		if (this.valid == false) return false;
		else this.valid = validateAadhar(this.data);
		return this;
		// }



	}
	isPanNumber() {
		if (this.valid == false) return false;
		else if (/^0*$/.test(this.data)) return false;
		else this.valid = /^[A-Za-z0-9]{1,12}$/.test(this.data);
		return this;
	}
	isAmount() {
		if (this.valid == false) return false;
		else this.valid = /^\d+(\.\d{1,2})?$/.test(this.data);
		return this;
	}
	isDecimal() {
		if (this.valid == false) return false;
		else this.valid = /^\d+(\.\d{1,10})?$/.test(this.data);
		return this;
	}
	isFileLocalPath() {
		if (this.valid == false) return false;
		else this.valid = /^[\w,/\\\s-]+\.[A-Za-z]{3,4}$/.test(this.data);
		return this;
	}
	iscontactno() {
		if (this.valid == false) return false;
		else this.valid = /^[\n0-9 -]{1,5000}$/.test(this.data);
		return this;
	}
}
ds_trim = function (data) {

	if (data == null) return null
	else if (data.toString().trim()[0] == "'")
		data = data.toString().trim().substring(1, data.length - 1).trim();
	else
		data = data.toString().trim();

	return data;
}
var getInputParams = function (obj) {
	var keys = [];
	obj.forEach(field_obj => {

		if (field_obj.field === undefined) {
			null
		} else
			keys.push(field_obj.field);
	});
	return keys;
}

/**************************************************************************************
* Controller     : validate_nonreq_params
* Parameters     : None
* Description    : Utility function to validate if all the optional fields are passed
* Change History :
* 04/16/2016    - Sunil Mulagada - Initial Function
*
***************************************************************************************/
exports.validate_nonreq_params = function (json_var, fields) {
	var t_fieldArray = fields.split(',');
	for (var i = 0; i < t_fieldArray.length; i++) {

		if (json_var[t_fieldArray[i]] === undefined) {
			return { "status": 0, "msg": t_fieldArray[i] + " is required field.If not value, please send null or an empty string." }
		}
	}
	return { "status": 1, "msg": null };
}

/**************************************************************************************
* Controller     : validate_nonreq_params
* Parameters     : None
* Description    : Utility function to validate if all the optional fields are passed
* Change History :
* 04/16/2016    - Sunil Mulagada - Initial Function
*
***************************************************************************************/
exports.add_optional_feilds = function (json_var, fields) {
	var t_json_var = json_var;
	var t_fieldArray = fields.split(',');
	for (var i = 0; i < t_fieldArray.length; i++) {
		if (json_var[t_fieldArray[i]] === undefined) {
			t_json_var[t_fieldArray[i]] = "";
		}
	}
	return t_json_var;
}

/**************************************************************************************
* Controller     : isValidDate
* Parameters     : None
* Description    : validates a date format
* Change History :
* 04/16/2016    - Sunil Mulagada - Initial Function
*
***************************************************************************************/
var isValidDate = function (date_field) {
	return moment(date_field, "YYYY-MM-DD").isValid();
}
/**************************************************************************************
* Controller     : isValidDateTime
* Parameters     : None
* Description    : validates a date format
* Change History :
* 04/19/2016    - Sravani M - Initial Function
*
***************************************************************************************/
var isValidDateTime = function (date_field) {
	console.log(date_field)
	return moment(date_field, std.STD_DATE_TIME_FORMAT, true).isValid();
}
/**************************************************************************************
* Controller     : isInt
* Parameters     : None
* Description    : validates a  integer
* Change History :
* 04/16/2016    - Sunil Mulagada - Initial Function
*
***************************************************************************************/
var isInt = function (value) {
	// console.log("In isInt ..."+value)
	if (value == null) return null
	else if (value.toString().trim()[0] == "'")
		value = value.toString().trim().substring(1, value.length - 1).trim();
	else
		value = parseInt(value.toString().trim());
	// console.log("value"+value)
	// console.log("!isNaN(value)"+!isNaN(value))
	// console.log("parseInt(Number(value))"+parseInt(Number(value)))
	// console.log("!isNaN(parseInt(value, 10))"+!isNaN(parseInt(value, 10)))
	// console.log("Return Value :: "+(!isNaN(value) && parseInt(Number(value)) == value && !isNaN(parseInt(value, 10))))
	return !isNaN(value) &&
		parseInt(Number(value)) == value &&
		!isNaN(parseInt(value, 10));
}

function isArray(what) {
	return Object.prototype.toString.call(what) === '[object Array]';
}
var getJsonParamsWithArray = function (obj, bse = '') {
	var keys = [];
	for (var key in obj) {
		if (obj[key] === undefined || obj[key] === null) {
			if (bse == '') keys.push(key); else keys.push(bse + "." + key);
			continue;
		} else
			if (typeof (obj[key]) == 'object') {   // categories:[1,2] OR categories:[{"_id":1},{"_id":2}]
				// For data that is coming with out keys in array ex: categories:["Health","Engineering"]
				if (obj[key].length > 0 && typeof (obj[key][0]) != 'object') {
					for (var i = 0; i < obj[key].length; i++) {
						if (bse == '') keys.push(key + "[" + i + "]");
						else keys.push(bse + "." + key + "[" + i + "]");
					}

				} else
					if (bse == '') {
						keys = keys.concat(getJsonParamsWithArray(obj[key], key))
						if (_.isEmpty(obj[key])) {  //ex: categories:[{}]
							keys.push(key);
						}
					} else {
						if (isArray(obj)) {
							keys = keys.concat(getJsonParamsWithArray(obj[key], bse + "[" + key + "]"))
						} else
							keys = keys.concat(getJsonParamsWithArray(obj[key], bse + "." + key))
					}

			} else  // -- If not an object
				if (bse == '')
					keys.push(key);
				else {
					keys.push(bse + "." + key)
				}
	}
	return keys;
}
var getJsonParams = function (obj, bse = '') {
	var keys = [];
	for (var key in obj) {
		if (obj[key] === undefined) {
			if (bse == '') keys.push(key); else keys.push(bse + "." + key);
			continue;
		}
		if (JSON.stringify(obj[key]).startsWith("[")) {
			keys.push(bse + "." + key + '.+')
		}

		if (typeof (obj[key]) == 'object') {
			if (bse == '') {
				keys = keys.concat(getJsonParams(obj[key], key))
			} else {
				if (_.isEmpty(obj[key]) && !JSON.stringify(obj[key]).startsWith("[")) {
					if (!(isArray(obj))) {
						keys.push(bse + "." + key)
					}
				}
				if (isArray(obj)) {
					keys = keys.concat(getJsonParams(obj[key], bse + ".+"));
				} else {
					keys = keys.concat(getJsonParams(obj[key], bse + "." + key));
				}
			}

		} else if (bse == '')
			keys.push(key);
		else {
			keys.push(bse + "." + key)
		}
	}
	return _.union(keys);
}
var getJsonParamValues = function (obj) {
	var keys = [];
	for (var key in obj) {
		if (obj[key] === undefined) {
			keys.push('');
			continue;
		}
		if (typeof (obj[key]) == 'object') {
			if (_.isEmpty(obj[key])) keys.push('');
			keys = keys.concat(getJsonParamValues(obj[key]));
		} else keys.push(replaceQuotesFromStrng(obj[key]));
	}
	return keys;
}

var replaceQuotesFromStrng = (str_val) => {

	if (str_val && typeof str_val == "string") {
		str_val = `${str_val.replace(/["']/g, "")}`;
	}
	return str_val;
}

exports.replaceQuotesFromStrng = replaceQuotesFromStrng;

/**************************************************************************************
* Controller     : SQLInjValidate
* Description    : Returns Sorted Json
* 24/APR/2019    -Sony Angel - Initial Function
* 04/13/2021    - Sunil Mulagada - Added validation for nested body fields
* 04/17/2021    - Sunil Mulagada - Added validation for Query params and Urls params seperately
***************************************************************************************/
exports.SanitizeInputs = function (req, res, callback) {
	try {
		if (!req || !req.body || typeof req.body.frlaa_sctn_bdy_tx === 'undefined') {
			console.log("Skipping validation for missing properties");
			return callback(true);
		}
		
		if (!_.isEmpty(req.query)) {       // Sanitizing the Query Parameters

			for (var key in req.query) {
				req.query[key] = JSON.parse(xss(JSON.stringify(req.query[key])))
			}
		}
		if ((!_.isEmpty(req.params))) {       // Sanitizing the Url Parameters
			for (var key in req.params) {
				req.params[key] = JSON.parse(xss(JSON.stringify(req.params[key])))
			}
		}

		var paramsVld = true, bodyVld = true;
		var t_recvdFieldsDataArray = getJsonParamValues(req.body);
		var t_recvdFieldsKeysArray = getJsonParamsWithArray(req.body);
		var keywrdsArr = ['select ', 'select(', '(select', '* from', "' or '", ' = ', 'and ', ' and', '== '];
		for (var k = 0; k < t_recvdFieldsDataArray.length; k++) {
			if (t_recvdFieldsKeysArray[k])
				if (t_recvdFieldsKeysArray[k].includes(".")) {
					t_l = t_recvdFieldsKeysArray[k].split(".");
					var b_val = req.body;

					for (i = 0; i < t_l.length; i++) {

						if (t_l[i].includes("[")) {
							ky = t_l[i].split("[")[0]
							indx = t_l[i].split("[")[1].split("]")[0]
							b_val = b_val[ky][indx]
						} else {
							b_val = b_val[t_l[i]];
						}
					}
				} else {
					if (req.body[t_recvdFieldsKeysArray[k]])
						req.body[t_recvdFieldsKeysArray[k]] = req.body[t_recvdFieldsKeysArray[k]].toString().replace("'", "\'")
				}
			if (bodyVld == false) break;
		}

		return callback(true);
	} catch (error) {
		console.error("Error in SanitizeInputs:", error);
		return callback(true);
	}
}



const d = [
	[0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
	[1, 2, 3, 4, 0, 6, 7, 8, 9, 5],
	[2, 3, 4, 0, 1, 7, 8, 9, 5, 6],
	[3, 4, 0, 1, 2, 8, 9, 5, 6, 7],
	[4, 0, 1, 2, 3, 9, 5, 6, 7, 8],
	[5, 9, 8, 7, 6, 0, 4, 3, 2, 1],
	[6, 5, 9, 8, 7, 1, 0, 4, 3, 2],
	[7, 6, 5, 9, 8, 2, 1, 0, 4, 3],
	[8, 7, 6, 5, 9, 3, 2, 1, 0, 4],
	[9, 8, 7, 6, 5, 4, 3, 2, 1, 0]
]

// permutation table
const p = [
	[0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
	[1, 5, 7, 6, 2, 8, 3, 0, 9, 4],
	[5, 8, 0, 3, 7, 9, 6, 1, 4, 2],
	[8, 9, 1, 6, 0, 4, 3, 5, 2, 7],
	[9, 4, 5, 3, 1, 2, 6, 8, 7, 0],
	[4, 2, 8, 6, 5, 7, 3, 9, 0, 1],
	[2, 7, 9, 3, 8, 0, 6, 4, 1, 5],
	[7, 0, 4, 6, 9, 1, 3, 2, 5, 8]
]
function validateAadhar(aadharNumber) {
	if (/^(\d)(\1{11})$/.test(aadharNumber)) {
		return false;
	}
	let c = 0
	let invertedArray = aadharNumber.split('').map(Number).reverse()

	invertedArray.forEach((val, i) => {
		c = d[c][p[(i % 8)][val]]
	})

	return (c === 0)
}