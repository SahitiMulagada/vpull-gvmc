var nodemailer = require('nodemailer');

// var ses = require('nodemailer-ses-transport');
// var awstransporter = nodemailer.createTransport(ses({
//     accessKeyId: 'AWSACCESSKEY',
//     secretAccessKey: 'AWS/Secret/key'
// }));


// create reusable transporter object using the default SMTP transport 
var transporter = nodemailer.createTransport('smtps://user%40gmail.com:pass@smtp.gmail.com');

// setup e-mail data with unicode symbols 
var mailOptions = {
    from: '"Sunil Mulagada 👥" <sunil.mulagada@dreamstep.in>', // sender address 
    to: 'msunilkumar@gmail.com, baz@blurdybloop.com', // list of receivers 
    subject: 'Testing nodemailer ✔', // Subject line 
    text: 'Hello world 🐴', // plaintext body 
    html: '<b>Hello world 🐴</b>' // html body 
};

// send mail with defined transport object 
// transporter.sendMail(mailOptions, function (error, info) {
//     if (error) {
//         return console.log(error);
//     }
//     console.log('Message sent: ' + info.response);
// });


//=================If Use Aws============================


// // send mail with defined transport object 
// awstransporter.sendMail(mailOptions, function (error, info) {
//     if (error) {
//         return console.log(error);
//     }
//     console.log('Message sent: ' + info.response);
// });






/**************************************************************************************
* Controller     : sendEmailNodeMailer
* Parameters     : req,res()
* Description    : 
* Change History : 29-07-2024 TrinathSai
***************************************************************************************/

const auth = {
    eml: process.env.EMAIL_USER || 'dselection.dontreply@gmail.com',
    pwd: process.env.EMAIL_PASSWORD
}

const mailTransport = nodemailer.createTransport(`smtps://${auth.eml}:${auth.pwd}@smtp.gmail.com`);

exports.sendEmailNodeMailer = (data) => {

    const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Support Ticket</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 5px; }
        .header { background-color: #f5f5f5; padding: 10px; text-align: center; border-bottom: 1px solid #ddd; }
        .content { padding: 20px; }
        .footer { text-align: center; padding: 10px; border-top: 1px solid #ddd; font-size: 12px; color: #777; }
        .attachments { margin-top: 20px; }
        .attachment-item { margin-bottom: 5px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h2>Support Ticket</h2>
        </div>
        <div class="content">
          <p>Dear Support Team,</p>
          <p>Please find below the details of the support ticket:</p>
          <p><strong>Category:</strong> ${data.tckt_ctgry_nm}</p>
          <p><strong>Subcategory:</strong> ${data.tckt_sb_ctgry_nm}</p>
          <p><strong>Description:</strong></p>
          <p>${data.shrt_dscn_tx}</p>
         <p><strong>Request:</strong></p>
          <p>${data.lng_dscn_tx}</p>
         <p><strong>Status:</strong> ${data.tckt_sts_nm}</p>
          <p><strong>Created On:</strong> ${data.i_ts}</p>

          <div class="attachments" *ngIf="data.url_tx">

            <p><strong>Attachments:</strong></p>
            ${data.url_tx && data.fle_type_id == 1 ? `
            <div>
              <img class="img-attachment" style="cursor:pointer; width: 200px;height: auto;" src="${data.url_tx}" alt="Attached Image">
            </div>` : ''}
            ${data.url_tx && data.fle_type_id != 1 ? `
            <div>
              Attached File: 
              <a href="${data.url_tx}" style="text-decoration: none">
                <div class="atch_fl">${data.atcht_nm}</div>
              </a>
            </div>` : ''}


          </div>
          <p>Thank you for your assistance.</p>
          <p>Best regards,</p>
          <p>${data.usr_nm}</p>
        </div>
        <div class="footer">
          <p>This email was generated automatically. Please do not reply directly to this email.</p>
        </div>
      </div>
    </body>
    </html>`;

    const mailOptions = {
        from: 'dselection.dontreply@gmail.com', // sender address
        to: 'wms.support@dreamstep.in', // list of receivers
        // to: 'trinadh.gullapudi@dreamstep.in',
        subject: `Support Ticket #${data.tckt_nu}`,
        html: htmlContent
    };

    return new Promise((resolve, reject) => {
        try {
            mailTransport.sendMail(mailOptions).then((info) => {
                resolve(info)
            }).catch(error => {
                reject(error)

            })
        } catch (e) {
            reject(e)
        }
    })


}


/**************************************************************************************
* Controller     : sendEmail
* Parameters     : req,res()
* Description    :  CUSTOM FUNCTION
* Change History : 31-08-2024  NNAGESSWARARO
***************************************************************************************/

var sendEmail = (data) => {
  try {
    const mailOptions = {
      from:data.frMail ? data.frMail : 'dselection.dontreply@gmail.com', // sender address
      to: data.toMail, // list of receivers
      subject:data.subject ? data.subject : 'INTIMATION',
      text: data.text ? data.text : 'data'
    };
    console.log(mailOptions);
    return new Promise((resolve, reject) => {
      try {
        mailTransport.sendMail(mailOptions).then((info) => {
          resolve(info)
        }).catch(error => {
          console.log(error)
          reject(error)
        });
      } catch (e) {
        console.log(e)
        reject(e)
      }
    })
  } catch (e) {
    console.log(e)
  }
}
exports.sendEmail = sendEmail;