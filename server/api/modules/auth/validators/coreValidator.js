
var loadPerms         = require(appRoot + '/utils/core/app-dev/loadPerms');
var std             = require(appRoot + '/utils/standardMessages');

exports.vldtAcs = (req,res,next) =>{
    try{
        console.log(req.user)
        console.log("Validate the Permissions :: "+req.params['hndlr_tx']);
        const url_perm = (req.params['rltd_hndlr_tx']) ? req.params['rltd_hndlr_tx'] : (req.params['hndlr_tx']) ? req.params['hndlr_tx'] :''
        console.log("For url ::  "+url_perm)
        let perm =loadPerms.RolehasPermission({"clnt_id":5,"hndlr_tx":url_perm,"rle_id":1000047,"prmn_lvl_id":0},"Read")
        console.log("For url ::  "+url_perm+"  Permissions::"+perm)
        if(perm) next();
        else res.status(std.message.UN_AUTH_ACCESS.code).send({ message: std.message.UN_AUTH_ACCESS.message, data: [] });
    
    }catch(e){
        console.warn("Exception in Permission validation");
        console.error(e)
    }

}

// exports.vldDelete = vldDelete;