var bnfcryMdl = require('../server/api/modules/admin/models/bnfcryMdl');
var wtspUtls = require(appRoot + '/utils/whatsapp.utils');

exports.sendWhtspMsg = (tmpltid, mbl_nu, bdy_json, user, clbk) => {
    bnfcryMdl.insertMessageDetailsMdl(tmpltid, mbl_nu, bdy_json, user).then((msg_res) => {
    
        let msg_id = msg_res['insertId'];
        wtspUtls.sendTmplteMessage(tmpltid, mbl_nu, bdy_json, (wh_err, wh_res) => {
            console.log("WHHHHHHHHHHHHHHHHHHH ", wh_res)
            let msg_snd_scs_in = 0;
            if (wh_err) {
                msg_snd_scs_in = 0
            }
            else {
                msg_snd_scs_in = 1;
            }
            bnfcryMdl.updateMessageStatusMdl(msg_snd_scs_in, wh_res, msg_id).then((msg_res) => {
                if(msg_snd_scs_in == 1)
                {
                    clbk(false, "Ok");
                }
                else{
                    clbk(true, "Failed to send whatsapp message.")
                }
            
            }).catch(function (error) {
                clbk(true, error)
            });
        })
    }).catch(function (error) {
        clbk(true, error)
    });

};



