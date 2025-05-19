
const axios = require('axios').default;

const Meetinconfig = require('../config/vcmeeting.config.json');

/**************************************************************************************
* Controller     :createvideocall Sending Function
* Parameters     : None
* Description    : To check if session with user details created or not
* Change History :
* 08/08/2024    -SVN RAO - Initial Function
***************************************************************************************/
var replaceQuotesFromStrng = (body) => {
    Object.keys(body).filter((k) => {
        if (body[k] && typeof body[k] == "string") {
            body[k] = `${body[k].replace(/["']/g, '')}`;
        }
        else if (body[k] && Array.isArray(body[k])) {
            let counter = 0;
            body[k].filter((a) => {
                if (a && typeof a == "string") {
                    a = `${a.replace(/["']/g, '')}`;
                    body[k][counter] = a;
                }
                else if (a && typeof a == "object") {
                    replaceQuotesFromStrng(a)
                }
                counter++;
            });
        }
        else if (body[k] == null) {
            body[k] = '';
        }
    })

    return body;
}


var createvideocall = function (meetingdetails) {
    try {
        return new Promise((resolve, reject) => {
            try {
                const projectId = Meetinconfig.api_id;
                const AppKey = Meetinconfig.api_ky;
                let bearerString = btoa(projectId + ":" + AppKey);
                let data = JSON.stringify({
                    "projectId": projectId,
                    "sessionName": meetingdetails.meetingName ? meetingdetails.meetingName : 'TESTMEETING',
                    "meetingDetails": {
                        "meetingName": meetingdetails.meetingName ? meetingdetails.meetingName : 'TESTMEETING',
                        "meetingId": meetingdetails.meetingId ? meetingdetails.meetingId : 'TESTMEETING',
                        "hostUid": meetingdetails.email ? meetingdetails.email : 'TESTUSER'
                    },
                    "entryTime": meetingdetails.mtng_str_epch_frmt ? meetingdetails.mtng_str_epch_frmt : new Date().valueOf(),
                    "expirationTime": meetingdetails.mtng_end_epch_frmt ? meetingdetails.mtng_end_epch_frmt : new Date().valueOf() + 10000000
                });
                let config = {
                    method: 'post',
                    maxBodyLength: Infinity,
                    url: 'https://api.inapi.vc/publicuser/v2/session',
                    headers: {
                        'Content-Type': 'application/json, application/json',
                        'Authorization': `Basic ${bearerString}`
                    },
                    data: data
                };
                axios(config)
                    .then(function (response) {
                        if (response.data && response.data.data && response.data.data.sessionId) {
                            const sessionId = response.data.data.sessionId;
                            const sessionDetails = {
                                sessionId: sessionId,
                                projectId: projectId,
                            }
                            resolve(sessionDetails);
                        } else {
                            reject({ error: true, error_message: 'Session Not Created' });
                        }
                    }).catch(function (error) {
                        reject(error);
                    });
            } catch (e) {
                reject(e);
            }

        })
    } catch (e) {
        console.log(e)
    }


}
exports.createvideocall = createvideocall;

var updateVcCall = (meetingDetails) => {
    return new Promise((resolve, reject) => {
        try {
            const projectId = Meetinconfig.api_id;
            const AppKey = Meetinconfig.api_ky;
            let bearerString = btoa(projectId + ":" + AppKey);
            let data = JSON.stringify({
                "meetingDetails": { "meetingName": meetingDetails.meetingName },
                "entryTime": meetingDetails.mtng_str_epch_frmt,
                "expirationTime": meetingDetails.mtng_end_epch_frmt
            });
            var config = {
                method: 'put',
                maxBodyLength: Infinity,
                url: `https://api.inapi.vc/publicuser/v2/session/${meetingDetails.sessn_id_tx}`,
                headers: {
                    'Authorization': `Basic ${bearerString}`,
                    'Content-Type': 'application/json, application/json, application/json',
                },
                data: data
            };
            axios(config)
                .then(function (response) {
                    if (response && response.data) {
                        resolve(response.data)
                    } else {
                        reject({ error: 'session Id Required' })
                    }

                })
                .catch(function (error) {
                    console.log(error);
                    reject(error);
                });
        } catch (e) {
            console.log(e)
            reject(e)
        }
    });
}

exports.updateVcCall = updateVcCall
// projectID = "66b79ec50278ab5e04bcde98", appKey = "gI2ke0qLhx5wQdq"
var deleteCall = (meetingDetails) => {
    return new Promise((resolve, reject) => {
        try {
            const projectId = Meetinconfig.api_id;
            const AppKey = Meetinconfig.api_ky;
            let bearerString = btoa(projectId + ":" + AppKey);
            var config = {
                method: 'delete',
                maxBodyLength: Infinity,
                url: `https://api.inapi.vc/publicuser/v2/session/${meetingDetails.sessn_id_tx}`,
                headers: {
                    'Authorization': `Basic ${bearerString}`,
                    'Content-Type': 'application/json, application/json'
                },
            };
            axios(config)
                .then(function (response) {
                    if (response && response.data) {
                        resolve(response.data)
                    } else {
                        reject({ error: 'session Id Required' })
                    }
                })
                .catch(function (error) {
                    console.log(error);
                    reject(error)
                });
        } catch (e) {
            reject(e)
        }
    });
}

exports.deleteCall = deleteCall



var getsessionVcDetails = (meetingDetails) => {

    return new Promise((resolve, reject) => {
        try {
            const projectId = Meetinconfig.api_id;
            const AppKey = Meetinconfig.api_ky;
            let bearerString = btoa(projectId + ":" + AppKey);
            var config = {
                method: 'get',
                maxBodyLength: Infinity,
                url: `https://api.inapi.vc/publicuser/v2/session/${meetingDetails.sessn_id_tx}`,
                headers: {
                    'Authorization': `Basic ${bearerString}`,
                    'Content-Type': 'application/json, application/json'
                },
            };
            axios(config)
                .then(function (response) {
                    if (response && response.data) {
                        resolve(response.data)
                    } else {
                        reject({ error: 'session Id Required' })
                    }
                })
                .catch(function (error) {
                    console.log(error);
                    reject(error)
                });
        } catch (e) {
            reject(e)
        }
    });
}
exports.getsessionVcDetails = getsessionVcDetails;



