var express = require('express');
var router = express.Router();
// Standard Inclusions
clientRoot = appRoot + "/client"
publicRoot = appRoot + "/client/public"

/****************************************************************
			  Application related Routess
*****************************************************************/

router.get('/pricing', function (req, res) {
    res.sendFile(path.join(clientRoot + '/public/partner/pricing-plan.html'));
});
router.get('/app_downloads', function (req, res) {
    res.sendFile(path.join(clientRoot + '/public/partner/app_downloads.html'));
});

router.get('/about_us', function (req, res) {
    res.sendFile(path.join(clientRoot + '/public/partner/about.html'));
});
router.get('/privacy_policy', function (req, res) {
    res.sendFile(path.join(clientRoot + '/public/partner/privacy-policy.html'));
});
router.get('/contact_us', function (req, res) {
    res.sendFile(path.join(clientRoot + '/public/partner/contact.html'));
});

router.get('/use_case/cable_operators_collection', function (req, res) {
    res.sendFile(path.join(clientRoot + '/public/partner/uc_cable.html'));
});
router.get('/use_case/urban_bodies_collection', function (req, res) {
    res.sendFile(path.join(clientRoot + '/public/partner/uc_ulbs.html'));
});
router.get('/use_case/chit_funds_collection', function (req, res) {
    res.sendFile(path.join(clientRoot + '/public/partner/uc_chits.html'));
});
router.get('/use_case/appartments_collection', function (req, res) {
    res.sendFile(path.join(clientRoot + '/public/partner/uc_appartments.html'));
});
router.get('/use_case/membership_collection', function (req, res) {
    res.sendFile(path.join(clientRoot + '/public/partner/uc_memberships.html'));
});
router.get('/blog/tirupati_user_charges_collection', function (req, res) {
    res.sendFile(path.join(clientRoot + '/public/partner/blog.html'));
});
router.get('/blog/apsfl_cable_operators_collection', function (req, res) {
    res.sendFile(path.join(clientRoot + '/public/partner/blog.html'));
});


router.get('/', (req, res) => {
	res.sendFile(clientRoot + '/admin/dist/enlink/');
})

module.exports = router