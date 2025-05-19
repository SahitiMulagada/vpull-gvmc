var express = require('express');
var router = express.Router();
// Standard Inclusions
clientRoot = appRoot + "/client"
publicRoot = appRoot + "/client/public"


/****************************************************************
			  Application related Routess
*****************************************************************/

router.get('/', function (req, res) {
    res.sendFile(path.join(clientRoot + '/public/dist/enlink/index.html'));
});

module.exports = router