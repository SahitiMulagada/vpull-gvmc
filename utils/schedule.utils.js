var schedule = require("node-schedule");

var log = require(appRoot + '/utils/logmessages');
var std = require(appRoot + '/utils/standardMessages');
var df = require(appRoot + '/utils/dflower.utils');
// var finesMdl = require('../server/api/modules/Ulb/models/finesMdl');
var sms_srvc = require(appRoot + '/utils/sms.utils');
//Client Specific Alerts
// var tptMunicipalityAlertsMdl = require(appRoot + '/server/api/modules/alerts/clientSpecific/tptMunicipalityAlertsMdl');
// var meetingMdl=require('../server/api/modules/Meeetings/controllers/meetingCtrl');
const csv = require('csv-parser');
const createCsvWriter = require('csv-writer').createObjectCsvWriter;
const fs = require('fs');

// var appStrMdl = require('../server/api/modules/appstore/models/appstrMdl');


var moduoleNm = "UTIL-SCHEDULER";

exports.scheduleScripts = function (callback) {
	console.log("--------------------------")

	// schedule.scheduleJob('*/1 * * * *', function () {
	// 	log_schedule(0, "Running Every 1 min");
	// 	console.log("Schedules Jobs for every min");
	// });
	schedule.scheduleJob('*/59 * * * *', function () {
		log_schedule(0, "Running Every 59 mins");
		// console.log("Schedules Jobs for every 59 mins");
		// ticketScript.scheduleJob();
	});
	// schedule.scheduleJob('*/15 * * * *', function () {
	// 	log_schedule(0, "Running Every 15 minutes");
	// });



	// captcha records clean last 1 hr
	schedule.scheduleJob('*/59 * * * *', function () {
		log_schedule(0, "Running Every 59 mins captcha records clean");
		// console.log("Schedules Jobs for every 59 mins");
		// cptchCntrl.captchScheduleJob();
	});


	schedule.scheduleJob('*/1 * * * *', function () {
		log_schedule(0, "Running Every 59 mins captcha records clean");
		// console.log("Schedules Jobs for every 59 mins");
		// meetingMdl.createUpcmingMtngInstances();
	});


	// APP STORE APPS UPDATING 
	schedule.scheduleJob('0 0 * * *', function () {
		log_schedule(0, "updating apps every day 12:00 AM");
		console.log("Schedules apps for every 1 min");
		// appStrMdl.upExpAppListsMdl();
	});
};

var log_schedule = function (dtlIn, msg) {
	if (dtlIn == 0 & appSettings.dsUtils.scheduler.log_scheule_run == true)
		log.message("INFO", moduoleNm, 0, msg);
	else if (dtlIn == 1 & appSettings.dsUtils.scheduler.log_detailed_run == true)
		log.message("INFO", moduoleNm, 0, msg);

}