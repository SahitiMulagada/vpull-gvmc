var ssAuthRtr = require('express').Router();
var authCtrl = require('../../modules/auth2/controllers/ssAuth2Ctrl');



ssAuthRtr.post("/vpull/google/login"                 , authCtrl.postGoogleLoginCtrl);


module.exports = ssAuthRtr;