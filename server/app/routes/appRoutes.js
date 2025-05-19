var express = require('express');
var router = express.Router();
// Standard Inclusions
clientRoot = appRoot + "/client"
publicRoot = appRoot + "/client/public"

router.get('/ds', function (req, res) {
    res.sendFile(path.join(clientRoot + '/home.html'));
});

/****************************************************************
			  Application related Routess
*****************************************************************/
// -- Login page
router.get('/', function (req, res) {
    res.sendFile(path.join(appRoot + '/client/admin/dist/enlink/'));
});

router.get('/invoice/:invoice_id/:invoice_key', function (req, res) {
    res.sendFile(path.join(clientRoot + '/public/home.html'));
});
router.get('/recept/:payment_id/:payment_key', function (req, res) {
    res.sendFile(path.join(clientRoot + '/public/home.html'));
});

module.exports = router
