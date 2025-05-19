const TelegramBot = require('node-telegram-bot-api');
var fs=require("fs");
const path = require('path');
const request = require('request');
// replace the value below with the Telegram token you receive from @BotFather
const token = appSettings.app.prod.telegram_token; // '1739939227:AAHkSZ2baH5P24_oTJo60NXCDCTSLVkThck';

var telegramMdl = require(appRoot+'/server/api/modules/telegram/models/telegramMdl');

// Create a bot that uses 'polling' to fetch new updates

const bot = new TelegramBot(token, {polling: appSettings.app.prod.telegram});



//text, audio, document, photo, sticker, video, voice, contact, location, new_chat_members, left_chat_member, new_chat_title, new_chat_photo, delete_chat_photo, group_chat_created, game, pinned_message, poll, dice, migrate_from_chat_id, migrate_to_chat_id, channel_chat_created, supergroup_chat_created, successful_payment, invoice, video_note
// Matches /photo
bot.onText(/\/photo/, function onPhotoText(msg) {
  // From file path
  const photo = `${__dirname}/../test/data/photo.gif`;
  bot.sendPhoto(msg.chat.id, photo, {
    caption: "I'm a bot!"
  });
});
exports.sendTicketInfo = function (chatId){
  // Send Ticket Creation Information
  // Send Citizen Contact details
  // Send Ticket Location
  // Send Ticket Photos links

}

exports.sendApplink= function (chatId){


}

exports.sendText= function (chatId,msge_tx){
  bot.sendMessage(chatId, msge_tx);
}
exports.sendLocation= function (chatId){
    bot.sendLocation(702155250,44.97108, -104.27719);
}
exports.sendLinks= function (chatId,imgeList){
  for(i=0;i<imgeList.lenght;i++){
      bot.sendMessage(chatId, '',{
        parse_mode: 'Markdown',
        reply_markup: {
            inline_keyboard: [
                [
                    {
                        text: 'Visit us!',
                        url: 'http://dreamstep.in'}
                ]
            ]
        }
      }).catch((error) => {
          console.log(error.code);  // => 'ETELEGRAM'
          console.log(error.response.body); // => { ok: false, error_code: 400, description: 'Bad Request: chat not found' }
        });
  }
}
exports.sendContact= function (chatId){
    bot.sendContact(chatId,'917999999572','Srivalli Mulagada');
}

bot.onText(/\/echo (.+)/, (msg, match) => {
  const chatId = msg.chat.id;
  const resp = match[1]; // the captured "whatever"

  // send back the matched "whatever" to the chat
  bot.sendMessage(chatId, resp);
});


// Listen for any kind of message. There are different kinds of
// messages.
bot.on('message', (msg) => {
  const chatId = msg.chat.id;
  //console.log(msg)
  text_array=msg.text.split(" ")

      if(text_array[0].toLowerCase().trim()=="register"){ // -- register message
        if(text_array.length==4){
              validate_telegram_otp({"id":msg.chat.id
                                  ,"first_name":msg.chat.first_name
                                  ,"last_name" :msg.chat.last_name
                                  ,"type"      :msg.chat.type
                                  ,"date"      :msg.date
                                  ,"text"      :msg.text
                              },text_array[2],text_array[3],text_array[1],(err,res_msg)=>{
                  bot.sendMessage(chatId, res_msg);
                  if(err){
                    // console.log("error application id")
                    //  bot.sendMessage(chatId, 'register <application id> <user id>  <otp>');
                  }
              })
      }else{
        bot.sendMessage(chatId, 'register <application id> <user id> <phone no>');
      }
    }else if(text_array[0].toLowerCase().trim()=="notifications"){ // -- register message
      if(text_array.length==3){
              
                if(text_array[1]==appSettings.app.prod.telegra_app_id){
                      if(text_array[2].toLowerCase().trim()=='on'){
                        telegramMdl.upd_TelegramEnableMdl(chatId)
                            .then(function (results) {

                          if(results && results.length >0){
                            bot.sendMessage(chatId, 'Notifications are activated now'); 
                          }else {
                            bot.sendMessage(chatId, 'Either notifications are already active/Your user id is not active.'); 
                          }
                        });

                      }else if(text_array[2].toLowerCase().trim()=='off'){
                        telegramMdl.upd_TelegramDisableMdl(chatId)
                            .then(function (results) {

                          if(results && results.length >1){
                            bot.sendMessage(chatId, 'Notifications are disabled now'); 
                          }else {
                            bot.sendMessage(chatId, 'Either notifications are already disabled/Your user id is not active.'); 
                          }
                        });
                      }else if(text_array[2].toLowerCase().trim()=='status'){
                        telegramMdl.sel_CheckTelegramStatusMdl(chatId)
                            .then(function (results) {

                          if(results && results.length >0 && results[0].tlgrm_in==1){
                            bot.sendMessage(chatId, 'Telegram Notifications are enabled for your user id'); 
                          }else if(results && results.length >0 && results[0].tlgrm_in==0){
                            bot.sendMessage(chatId, 'Telegram Notifications are disabled for your user id'); 
                          }else {
                            bot.sendMessage(chatId, 'It seems your account for Telegram notifications is not active. Please register for telegram notifications.'); 
                          }
                        });
                      }else {
                        bot.sendMessage(chatId, 'Your last parameter seems to be wrong.\n\nFor enabling/disbling the notifications you can send the following message\nnotifications <application id> ON\n OR \nnotifications <application id> OFF');
                      }
                }else{
                  bot.sendMessage(chatId, 'Application id is wrong. Please check.');
                }

        }else{
          bot.sendMessage(chatId, 'For enabling/disbling the notifications you can send the following message\nnotifications <application id> ON\n OR \nnotifications <application id> OFF');
        }

    }else if(text_array[0].toLowerCase().trim()=="broadcast"){
      console.log("========BROADCAST MESSAGE")
      if(text_array.length>2){
        if(text_array[1].toLowerCase().trim()=="sunil-dreamstep"){
          telegramMdl.sel_AllTelegramIdsMdl()
          .then(function (results) {
            if(results.length>0){
              tel_ids=results[0].tlgrm_ids.split(",");
              var broadcast_message="";
              for(var k=2;k<text_array.length;k++) broadcast_message=broadcast_message+' '+text_array[k]
              for(var i=0;i<tel_ids.length;i++) bot.sendMessage(tel_ids[i],broadcast_message);
            }else{
              console.log("No active users at all")
            }
          });
        }else{
          console.log("Wrong broadcast keyword")
        }

      }
      
    }else if(text_array[0].toLowerCase().trim()=="registration_status"){

      telegramMdl.sel_AllTelegramIdsCountMdl()
      .then(function (results) {
        if(results.length>0){
          
          bot.sendMessage(chatId,"Total Active Telegram Users :: "+results[0].tlgrm_ids_ct);
        }
      });
      

    }else if(text_array[0].toLowerCase().trim()=="registration_list"){

        telegramMdl.sel_AllTelegramUsersMdl()
        .then(function (results) {
          if(results.length>0){
            var reg_usr_list="";
            for(var i=0;i<results.length;i++) reg_usr_list=reg_usr_list+"\n "+results[i].usr_id+"-"+results[i].usr_nm+"-"+results[i].fst_nm+"-"+results[i].lst_nm+"-"+results[i].tlgrm_id+"-"+results[i].tlgrm_in
            bot.sendMessage(chatId,reg_usr_list);
          }
        });

    }
  
//   console.log("register <application id> <user id> <phone no>")
  // send a message to the chat acknowledging receipt of their message

  if(msg.text !== undefined){
    console.log("TELEGRAM MESSAGE TEXT (FROM "+chatId+" ) :: "+msg.text)
    console.log(msg.text)
  }
  
  if(msg.voice !== undefined){
    console.log("voice file shared in Telegram bot");
    console.log(msg.voice.duration)
    console.log(msg.voice.mime_type)
    console.log(msg.voice.file_id)
    console.log(msg.voice.file_unique_id)
    console.log(msg.voice.file_size)
  }
  if(msg.document !== undefined){
      const file = bot.getFile(msg.document.file_id)

        // this is used to download the file from the link
        const download = (url, path, callback) => {
            request.head(url, (err, res, body) => {
            request(url).pipe(fs.createWriteStream(path)).on('close', callback);
          });
        };

      //Produces basic information about the file
      file.then(function(result){
        console.log("received the file")
        console.log(result)
        // downloaded_file = bot.downloadFile(result.file_path)
            // now that we've "file path" we can generate the download link
          const downloadURL = 
            `https://api.telegram.org/file/bot${token}/${result.file_path}`;

          // download the file (in this case it's an image)
          download(downloadURL, path.join(__dirname, `${result.file_unique_id}.jpg`), () =>
            console.log('Done!')
          );
      })

    console.log("document shared in Telegram bot")
    console.log(msg.document.file_name)
    console.log(msg.document.mime_type)
    console.log(msg.document.thumb.file_id)
    console.log(msg.document.thumb.file_unique_id)
    console.log(msg.document.thumb.file_size)
    console.log(msg.document.thumb.width)
    console.log(msg.document.thumb.height)
    console.log(msg.document.file_id)
    console.log(msg.document.file_unique_id)
    console.log(msg.document.file_size)
  }
  if(msg.video !== undefined){
    console.log(msg.video.duration);
    console.log(msg.video.width);
     console.log(msg.video.height);
     console.log(msg.video.file_name);
     console.log(msg.video.mime_type);
       console.log(msg.video.thumb.file_id);
        console.log(msg.video.thumb.file_unique_id);
        console.log(msg.video.thumb.file_size);
        console.log(msg.video.thumb.width);
        console.log(msg.video.thumb.height);
      console.log(msg.video.file_id);
      console.log(msg.video.file_unique_id);
      console.log(msg.video.file_size);
      console.log(msg.caption);
  }
  if(msg.location !== undefined){
    if(msg.venue !== undefined){
      console.log(msg.venue.title)
      console.log(msg.venue.address)
      console.log(msg.venue.foursquare_id)
      console.log(msg.venue.foursquare_type)
    }
    console.log("location")
    console.log(msg.location.latitude)
    console.log(msg.location.longitude)
  }
  if(msg.sticker !== undefined){
    console.log("sticker")
    console.log(msg.sticker.emoji)
    console.log(msg.sticker.set_name)
  }
    if(msg.photo !== undefined){
    console.log("photos ::"+msg.photo.length);
    for(i=0;i<msg.photo.length;i++){
      console.log(msg.photo[i].file_size)
    }
  }
  if(msg.contact !== undefined){
    console.log("Contact details")
    console.log(msg.contact.phone_number)
    console.log(msg.contact.first_name)
    console.log(msg.contact.user_id)
  }


});

register_user=(new_user_data,usr_id,telegram_otp,done)=>{
  // console.log("In user registration module")
  // console.log(new_user_data)
  telegramMdl.upd_TelegramIdMdl(null,{"tlgrm_id":new_user_data.id, "usr_id":usr_id, "otp_tx": telegram_otp})
  .then(function (results) {
    done(new_user_data)
  });
  
}

validate_telegram_otp=(new_user_data,usr_id,telegram_otp,app_id,done)=>{
  if(app_id==appSettings.app.prod.telegra_app_id){

    telegramMdl.telegrmSts_getMdl(usr_id)
    .then(function (results) {

      if(results && results.length <1){
        done(true,'The application id/user id/OTP send is wrong. Please check and resend'); 
      }else if(results[0].tlgrm_in==1 && results[0].tlgrm_id ){
        done(false,`User  (USER id: ${usr_id}) already active for Telegram updates`); 
      }else if(results[0].otp_active_in==1){
        //  df.formatSucessRes(req, res, results[0], cntxtDtls, fnm, std.varSuccessMsg("TELEGRAM_BOT_ACTIVE"));

        if(results[0].tlgrm_cd == telegram_otp){
          register_user(new_user_data,usr_id,telegram_otp,(user_info)=>{
            done(false,`User ${user_info.first_name} (USER id: ${usr_id}) successfully registered for Telegram updates.`)
          })
        }else{
          done(true,'The application id/user id/OTP send is wrong. Please check and resend'); 
        }
       // df.formatSucessRes(req, res, results[0], cntxtDtls, fnm, std.varSuccessMsg("TELEGRAM_BOT_ACTVE_MSG",[{"k":"USR_ID","v":results[0].usr_id},{"k":"OTP","v":results[0].otp_tx},{"k":"OTP_VALID_TIME","v":results[0].otp_active_tm+" minutes"}]));

      }

    });


      
  }else{
      done(true,'The application id/user id/OTP send is wrong. Please check and resend'); 
  }
}