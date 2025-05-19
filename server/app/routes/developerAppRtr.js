var express = require('express');
var router = express.Router();
// Standard Inclusions
var log = require(appRoot + '/utils/logmessages');
var std = require(appRoot + '/utils/standardMessages');

clientRoot = appRoot + "/client"
publicRoot = appRoot + "/client/public"
/****************************************************************
			  Application related Routess
*****************************************************************/

router.get('/', function (req, res) {
    res.sendFile(path.join(clientRoot + '/public/home.html'));
});
router.get('/pricing', function (req, res) {
    res.sendFile(path.join(clientRoot + '/public/pricing-plan.html'));
});
router.get('/app_downloads', function (req, res) {
    res.sendFile(path.join(clientRoot + '/public/app_downloads.html'));
});

router.get('/about_us', function (req, res) {
    res.sendFile(path.join(clientRoot + '/public/about.html'));
});
router.get('/privacy_policy', function (req, res) {
    res.sendFile(path.join(clientRoot + '/public/privacy-policy.html'));
});
router.get('/contact_us', function (req, res) {
    res.sendFile(path.join(clientRoot + '/public/contact.html'));
});

router.get('/use_case/cable_operators_collection', function (req, res) {
    res.sendFile(path.join(clientRoot + '/public/uc_cable.html'));
});
router.get('/use_case/urban_bodies_collection', function (req, res) {
    res.sendFile(path.join(clientRoot + '/public/uc_ulbs.html'));
});
router.get('/use_case/chit_funds_collection', function (req, res) {
    res.sendFile(path.join(clientRoot + '/public/uc_chits.html'));
});
router.get('/use_case/appartments_collection', function (req, res) {
    res.sendFile(path.join(clientRoot + '/public/uc_appartments.html'));
});
router.get('/use_case/membership_collection', function (req, res) {
    res.sendFile(path.join(clientRoot + '/public/uc_memberships.html'));
});
router.get('/blog/tirupati_user_charges_collection', function (req, res) {
    res.sendFile(path.join(clientRoot + '/public/blog.html'));
});
router.get('/blog/apsfl_cable_operators_collection', function (req, res) {
    res.sendFile(path.join(clientRoot + '/public/blog.html'));
});

// router.get('/ds', function (req, res) {
//     res.sendFile(path.join(clientRoot + '/home.html'));
// });

// router.get('/unauth', function (req, res) {
//     res.sendFile(path.join(clientRoot + '/unauthorised_pgs/index.html'));
// });

// router.get('/rtms', function (req, res) {
//     res.sendFile(path.join(clientRoot + '/rtms_home.html'));
// });

router.get('/tmc/chalan', function (req, res) {
    res.sendFile(path.join(clientRoot + '/tmc_chalan.html'));
});

// router.get('**',function(req, res) {
//     res.sendFile(path.join(clientRoot + '/app/views/common/404.html'));
// });

module.exports = router