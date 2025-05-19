var pblcWbRouter = require('express').Router();
var checkUser = require('../../modules/auth/validators/accessCtrl');
var ctznCtrl = require('../../modules/publicWeb/controllers/ctznCtrl')

pblcWbRouter.post('/vpull/post/submit', checkUser.hasToken, ctznCtrl.postVpullCtrl);

pblcWbRouter.get('/vpull/get/posts', checkUser.hasToken, ctznCtrl.getVpullPostsCtrl);




module.exports = pblcWbRouter;
