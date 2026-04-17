// Standard Inclusions
var log = require(appRoot + '/utils/logmessages');
var df = require(appRoot + '/utils/dflower.utils');
var jsonUtils = require(appRoot + '/utils/json.utils');
var cntxtDtls = df.getModuleMetaData(__dirname, __filename);

//Test Account
var API_KEY = process.env.EXOTEL_API_KEY;
var SID = process.env.EXOTEL_SID || "dreamstep5";
var API_TOKEN = process.env.EXOTEL_API_TOKEN;
var EXOPHONE = process.env.EXOTEL_EXOPHONE || "04045208037";


var request = require('request');
var parseString = require('xml2js').parseString;


/**************************************************************************************
* Controller     : sendSMS
* Parameters     : req,res()
* Description    : To connet call
* Change History :
* 07/09/2016    - Sony Angel - Initial Function
*
***************************************************************************************/
exports.sendSMS = function (toNumber, message, callback) {
    var fnm = "sendSMS";
    log.message("INFO", cntxtDtls, 100, `In ${fnm}`);
    var url = 'https://' + API_KEY + ':' + API_TOKEN + '@twilix.exotel.in/v1/Accounts/' + SID + '/Sms/send';

    var params = {
        From: EXOPHONE,
        To: toNumber,
        Body: message,
    }

    makeRequest(url, params, function (error, response) {
        if (error) {
            callback(error, null);
        } else {
            callback(null, response.TwilioResponse.SMSMessage);
        }
    });
}

/**************************************************************************************
* Controller     : connectCall
* Parameters     : req,res()
* Description    : To connet call
* Change History :
* 07/09/2016    - Sony Angel - Initial Function
*
***************************************************************************************/
exports.connectCall = function (firstNumber, secondNumber, callback) {
    var fnm = "connectCall";
    log.message("INFO", cntxtDtls, 100, `In ${fnm}`);
    var url = 'https://' + API_KEY + ':' + API_TOKEN + '@twilix.exotel.in/v1/Accounts/' + SID + '/Calls/connect';
    var params = {
        From: firstNumber,
        To: secondNumber,
        CallerId: EXOPHONE,
        CallType: 'trans',
    }
    console.log(url, params)
    makeRequest(url, params, function (error, response) {
        console.log(response)
        if (error) {
            callback(error, null);
        } else {

            if (response.TwilioResponse.RestException && response.TwilioResponse.RestException.Status == 403) {
                var url = 'https://' + API_KEY + ':' + API_TOKEN + '@twilix.exotel.in/v1/Accounts/' + SID + '/CustomerWhitelist/';
                var params = {
                    VirtualNumber: EXOPHONE,
                    Number: secondNumber,
                    Language: 'en'
                }

                makeRequest(url, params, function (error1, response1) {
                    console.log(response1)
                    if (error1) {
                        callback(error1, null);
                    } else {
                        callback(null, response.TwilioResponse.Call);
                    }
                });
            } else
                callback(null, response.TwilioResponse.Call);
        }
    });
}

/**************************************************************************************
* Controller     : getCallDetails
* Parameters     : req,res()
* Description    : To connet call
* Change History :
* 07/09/2016    - Sony Angel - Initial Function
*
***************************************************************************************/
exports.getCallDetails = function (id, callback) {
    var fnm = "getCallDetails";
    log.message("INFO", cntxtDtls, 100, `In ${fnm}`);
    var url = 'https://' + API_KEY + ':' + API_TOKEN + '@twilix.exotel.in/v1/Accounts/' + SID + '/Calls/' + id;
    request.get(url, function (error, response, body) {
        if (error) {
            callback(error, response);
        } else {
            parseString(response.body, { explicitArray: false }, function (err, result) {
                callback(null, result.TwilioResponse.Call);
            });
        }
    });

}

function makeRequest(url, params, callback) {
    request.post(url, { form: params }, function (error, response, body) {
        // console.log(response.body)
        if (error) {
            callback(error, response);
        } else {
            parseString(response.body, { explicitArray: false }, function (err, result) {
                callback(null, result);
            });
        }
    });
}

exports.createCampaign = function (data, callback) {
    var encoding = Buffer.from(API_KEY + ':' + API_TOKEN).toString('base64')
    var options = {
        method: 'GET',
        url: 'https://api.exotel.com/v2/accounts/' + SID + '/campaigns',
        headers:
        {
            Authorization: 'Basic ' + encoding
        }
    };

    request(options, function (error, response, body) {
        if (error) throw new Error(error);

        console.log(body);

    });
}
exports.createCampaign1 = function (data, callback) {
    var fnm = "createCampaign1";
    console.log(fnm);
    var encoding = Buffer.from(API_KEY + ':' + API_TOKEN).toString('base64');
    var options = {
        method: 'POST',
        url: 'https://api.exotel.com/v2/accounts/' + SID + '/campaigns',
        headers: {
            Authorization: 'Basic ' + encoding,
            'Content-Type': 'application/json'
        },
        body: {
            campaigns:
                [{
                    caller_id: EXOPHONE,
                    name: data.cmpgn_nm,
                    type: 'trans',
                    url: 'http://my.exotel.com/' + SID + '/exoml/start_voice/' + data.extl_app_id,
                    from: [data.numbers],
                    retries: {
                        "number_of_retries": 1,
                        "interval_mins": 2,
                        "mechanism": "Exponential",
                        "on_status": ["failed"]
                    },
                    schedule: {
                        send_at: data.strt_ts,
                        end_at: data.end_ts
                    }
                }]
        },
        json: true
    };
    console.log(JSON.stringify(options.body));

    request(options, function (error, response, body) {
        console.log(error, body)
        if (error) {
            callback(error, response);
        } else {
            if (body.status == 200) {
                callback(null, body);
            } else {
                callback(body.response || body, null);
            }
        }
    });
}
exports.getAudioStringFromS3URL = (audioURL, callback) => {
    var options = {
        method: 'GET',
        url: audioURL
    }
    request(options, function (error, response, body) {
        // console.log(error, response, body)
        if (error) {
            callback(error, response);
        } else {
            callback(null, body);

        }
    });
}