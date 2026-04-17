const AWS = require('aws-sdk');

// Set your AWS credentials and region
AWS.config.update({
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    region: 'ap-southeast-1' // e.g., 'us-east-1'
});

// Create an instance of the SES service
const ses = new AWS.SES({ apiVersion: '2010-12-01' });
exports.sendEmailsToAcceptAutorepliesCtrl = (datas, clbk) => {
    // Construct the email params
    const params = {
        Destination: {
            ToAddresses: datas.mails // ['nagusivakoti1995@gmail.com', 'nnagesswarrao1995@yahoo.com'] // The recipient email address
        },
        Message: {
            Body: {
                // Text: {
                //     Data: 'This is the body of the email.' // The body of the email
                // },
                Html: {
                    Data: datas.ejsdata
                },
            },
            Subject: {
                Data: `Petition#${datas.cse_id}` // The subject of the email
            }
        },
        Source: 'mailer@dreamstep.info', // The sender email address
        // Attachments: [
        //     {
        //         Filename: 'attachment.pdf', // The name of the attachment
        //         Data: datas.attactcmrnts // Base64 encoded content of the attachment
        //     }
        // ]
    };
    ses.sendEmail(params, (err, data) => {
        if (err) {
            console.error('Error sending email:', err);
            clbk(true, err)
        } else {
            console.log('Email sent successfully:', data);
            clbk(false, data)
        }
    })

}