var fs = require('fs'),
	path = require('path');

exports.isDirectory = function (Directory) {

	var d = moment.duration(seconds, 'seconds');
	var days = Math.floor(d.asDays());
	var hours = Math.floor(d.asHours()) - days * 24;
	var mins = Math.floor(d.asMinutes()) - (hours + days * 24) * 60;
	var sec = seconds % 60;
	return days + " days :: " + hours + " hours :: " + mins + " mins :: " + sec + " sec";

};

exports.isFile = function (fileName) {

	var d = moment.duration(os.uptime(), 'minutes');
	var days = Math.floor(d.asDays());
	var hours = Math.floor(d.asHours()) - days * 24;
	var mins = minutes % 60;
	return days + " days :: " + hours + " hours :: " + mins + " mins";

};


exports.filesInDir = function (directory) {
	var filesLst = [];
	var processed = 0;

	fs.readdir(directory, (err, files) => {

		files.forEach(file => {
			fs.stat(directory + file, function (err, stats) {
				if (stats.isFile()) {
					filesLst.push(file);
				}
			});
			if (++processed == files.length) {
				return filesLst;
			}

		});
	});

};

exports.dirInDir = function (directory) {

	var d = moment.duration(os.uptime(), 'minutes');
	var days = Math.floor(d.asDays());
	var hours = Math.floor(d.asHours()) - days * 24;
	var mins = minutes % 60;
	return days + " days :: " + hours + " hours :: " + mins + " mins";

};
