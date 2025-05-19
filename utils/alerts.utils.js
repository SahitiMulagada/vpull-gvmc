var telegramMdl = require(appRoot+'/server/api/modules/telegram/models/telegramMdl');

/*****************************************************************************
* Function      : sendAlert
* Description   : 
* Arguments     : user details, message
* Change History :
* 05/06/2022   -  Sunil Mulagada - Initial Function
******************************************************************************/
exports.sendAlert =function (user,msg){
    console.log(user)
    console.log(user.usr_id)
    if(telegram_alerts){
        console.log("sending Telegram alert .. for user id"+user.usr_id)
        try{
                telegramMdl.sel_TelegraIdByUserIdsMdl(user.usr_id)
                .then(function (results) {
                    if(results && results.length >0){
                        telegramUtils.sendText(results[0].tlgrm_id,msg)
                    }
                });
         }
         catch(e){
             console.log(e)
         }
    }
    
       
}