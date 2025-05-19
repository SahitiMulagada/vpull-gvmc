var ExpressBrute = require('express-brute');
var store = new ExpressBrute.MemoryStore(); // stores state locally
var df = require(appRoot + '/utils/dflower.utils');
var cntxtDtls = df.getModuleMetaData(__dirname, __filename);
var std = require(appRoot + '/utils/standardMessages');

var failCallback = function (req, res, next, nextValidRequestDate) {
    var msg_txt = `You have made too many failed attempts in a short period of time, please try again ${moment(nextValidRequestDate).fromNow()}`;
    df.formatErrorRes(res, null, cntxtDtls, null, {
        error_status: std.message.API_ATTEMTS_EXCEED.code,
        err_message: msg_txt
    });
};

var handleStoreError = function (error) {
    log.message("BRUTEFORCE STORE ERROR ", cntxtDtls, 100, `${error}`);
    df.formatErrorRes(res, null, cntxtDtls, null, std.varErrorMsg('SYNTAX_ERROR'));
    throw {
        message: error.message,
        parent: error.parent
    };
}

// Start slowing requests after 5 failed attempts
var captchaBruteforce = new ExpressBrute(store, {
    freeRetries: 5,
    minWait: 5 * 60 * 1000, // 5 min
    maxWait: 60 * 60 * 1000, // 1 hour,
    failCallback: failCallback,
    handleStoreError: handleStoreError
});



// Start slowing requests after 5 failed attempts to do something for the same user
var userBruteforce = new ExpressBrute(store, {
    freeRetries: 5,
    minWait: 5 * 60 * 1000, // 5 minutes
    maxWait: 60 * 60 * 1000, // 1 hour,
    failCallback: failCallback,
    handleStoreError: handleStoreError
});


// Start slowing requests after 5 failed attempts
var trackTicketsApiBruteforce = new ExpressBrute(store, {
    freeRetries: 3,
    minWait: 5 * 60 * 1000, // 5 min
    maxWait: 60 * 2 * 60 * 1000, // 2 hour,
    failCallback: failCallback,
    handleStoreError: handleStoreError
});


// No more than 1000 attempts per day per IP
var openRestApiBruteforce = new ExpressBrute(store, {
    freeRetries: 1000,
    attachResetToRequest: false,
    minWait: 25 * 60 * 60 * 1000, // 1 day 1 hour (should never reach this wait time)
    maxWait: 25 * 60 * 60 * 1000, // 1 day 1 hour (should never reach this wait time)
    lifetime: 24 * 60 * 60, // 1 day (seconds not milliseconds)
    failCallback: failCallback,
    handleStoreError: handleStoreError
});

exports.userLoginBruteforce = () => {
    return userBruteforce.getMiddleware({
        key: function (req, res, next) {
            var reqBody;
            if (req.body['data']) {
                reqBody = req.body.data;
            }
            else {
                reqBody = req.body;
            }
            var brtfceUsrIdntyKy = `${reqBody.username}${reqBody.password}`;
            next(brtfceUsrIdntyKy);
        }
    });
}


exports.openRestApiBruteforce = openRestApiBruteforce;
exports.captchaBruteforce = captchaBruteforce;
exports.trackTicketsApiBruteforce = trackTicketsApiBruteforce;
