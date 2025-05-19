var express = require('express');
var router = express.Router();
var std = require(appRoot + '/utils/standardMessages');

// Include Controller
var checkUser = require('../modules/auth/validators/accessCtrl');

/***************************************
 * DREAMSTEP BASE CODE ROUTES
 ***************************************/

// Get current session information
router.get('/session-info', checkUser.hasToken, (req, res) => {
	res.send(req);
});

// Authentication routes for Authentication implementation
router.use('/auth2/ss', require(appRoot + '/server/api/routes/auth2/ssAuthRtr'));
router.use('/public/web', require(appRoot + '/server/api/routes/websiteRoutes/publicWebRtr.js'));



// Catch-all route for invalid paths
router.all('**', (req, res) => {
	res.status(std.message["INVALID_ROUTE"].code).send({ "message": std.message["INVALID_ROUTE"].message, "data": null, "errors": [] });
})

module.exports = router;
