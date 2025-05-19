// Standard Inclusions
var std = require(appRoot + '/utils/standardMessages');

var df = require(appRoot + '/utils/dflower.utils'); var jsonUtils = require(appRoot + '/utils/json.utils');

var sqldb = require(appRoot + '/config/db.config');

const fs = require('fs');

const zlib = require('zlib');



var cntxtDtls = df.getModuleMetaData(__dirname, __filename);

var dbutil = require(appRoot + '/utils/db.utils');

var AWS = require('aws-sdk');

var _ = require('lodash');

var awsS3 = appRoot + '/config/aws-s3.config.json';

var attachmentUtils = require(__filename);

var FileType = require('file-type');

const axios = require('axios');

// var documentMdl = require('../server/api/modules/documents/models/documentMdl');



/**************************************************************************************

* Controller     : addAttachments

* Parameters     : Array OF attachmentOptions : [{attch_altrntv_ky, attch_ctgry_id, attch_pth,usr_id,attch_lat,attch_lng,asrt_id,clnt_id,tnt_id}]

* Description    : To Add Attachments

* Change History :

* 24/APR/2018    -Raju Dasari - Initial Function

*

***************************************************************************************/

exports.addAttachmentsToTable = function (attachmentOptions, callback) {

    let values = '';

    attachmentOptions.forEach(attach => {

        values += (values == '') ? `(${attach.attch_altrntv_ky},${attach.attch_ctgry_id},'${attach.attch_pth}',${attach.usr_id},${attach.asrt_id},${attach.attch_lat},${attach.attch_lng},${attach.clnt_id},${attach.tnt_id},CURRENT_TIMESTAMP())` : `,(${attach.attch_altrntv_ky},${attach.attch_ctgry_id},'${attach.attch_pth}',${attach.usr_id},${attach.asrt_id},${attach.attch_lat},${attach.attch_lng},${attach.clnt_id},${attach.tnt_id},CURRENT_TIMESTAMP())`

    });

    let QRY_TO_EXEC = `INSERT INTO attchmnt_dtls_t(attch_altrntv_ky,attch_ctgry_id,attch_pth_tx,usr_id,asrt_id,attch_lat,attch_lng,clnt_id,tnt_id,i_ts) VALUES ${values}`

    //EXECUTE QUERY

    console.log(QRY_TO_EXEC);

    dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls, function (err, AttachResults) {

        callback(err, AttachResults);

        return;

    });



}



exports.addAttachments = function (attchArr, callback) {

    var attachmentOptions = [];

    var count = 0;

    attchArr.forEach(attch => {

        AWS.config.loadFromPath(awsS3);

        var s3 = new AWS.S3();

        var imageData = attch.attch_pth;

        var data = imageData.replace(/^data:image\/\w+;base64,/, "");

        var buf = new Buffer(data, 'base64');

        var name = 'wto_log_' + Date.now();

        var imgNm = name + ".jpg";



        var params = {

            Bucket: 'dswms',

            Key: imgNm,

            ACL: 'public-read',

            Body: buf

        };

        s3.upload(params, function (err, data) {

            if (!err || err == null) {

                attachmentOptions.push({ "attch_altrntv_ky": attch.attch_altrntv_ky, "attch_ctgry_id": attch.attch_ctgry_id, "attch_pth": data.Location, "usr_id": attch.usr_id, "attch_lat": attch.attch_lat, "attch_lng": attch.attch_lng, "asrt_id": attch.asrt_id, "clnt_id": attch.clnt_id, "tnt_id": attch.tnt_id })

                count++;



                if (count == attchArr.length) {

                    attachmentUtils.addAttachmentsToTable(attachmentOptions, function (err, attChres) {

                        if (err) { console.log(err); callback(true, err); return; }

                        callback(false, attChres)

                        // df.formatSucessRes(req, res, logbookDtls.trp_rn_id, cntxtDtls, logbookDtls.trp_rn_id, { "success_status": 200, "success_msg": 'Assigned' + logbookDtls.trp_rn_id + ' Created Successfully And  Log Book Entry Added With Attachments' });

                    })

                }

            }

            else {

                console.log(err);

                callback(true, err)

            }

        });

    });

}





/**************************************************************************************

* Controller     : uploadToS3

* Parameters     : [base64 Data Array], s3path

* Description    : upload image to S3

* Change History :

* 24/APR/2018    -Raju Dasari - Initial Function

*

***************************************************************************************/

// exports.uploadToS3 = function (imageDataArr, s3path, callback) {

//     var count = 0;

//     var resArr = [];

//     imageDataArr.forEach(imageData => {

//         AWS.config.loadFromPath(awsS3);

//         var s3 = new AWS.S3();

//         var data = imageData.replace(/^data:image\/\w+;base64,/, "");

//         var buf = new Buffer(data, 'base64');

//         var name = 'wto_img_' + Date.now();

//         var imgNm = name + ".jpg";



//         var params = {

//             Bucket: s3path,

//             Key: imgNm,

//             ACL: 'public-read',

//             Body: buf

//         };

//         s3.upload(params, function (err, data) {

//             if (!err || err == null) {

//                 console.log(data);

//                 resArr[count] = data;

//                 //callback(false, data);

//             } else {

//                 resArr[count] = "null";

//             }

//             count++;

//             if(count>=imageDataArr.length){

//                 callback(false, resArr);

//             }

//         })

//     });



// }



exports.uploadToS3 = function (imageDataArr, s3path, callback) {

    console.log('dunction called uploadToS3')

    var count = 0;

    var resArr = [];

    // console.log(imageDataArr,'image dataaaaaa')

    imageDataArr.forEach(imageData => {



        imageData = imageData.base ? imageData.base : imageData;



        // if (imageData.indexOf("'") == 0) {

        //     imageData = imageData.substring(1, imageData.length - 1);

        // }

        AWS.config.loadFromPath(awsS3);

        var s3 = new AWS.S3();

        var ext = imageData.split(';')[0].match(/xlsx|png|jpeg|jpg|gif|mp4|mp3|wmv|webm|ogg|pdf|xls|doc|docx|sheet/)[0];

        var data = ''

        if (ext == 'mp3') {

            data = imageData.replace(/^data:video\/\w+;base64,/, "");

        }

        else if (ext == 'mp4') {

            data = imageData.replace(/^data:video\/\w+;base64,/, "");

        }

        else if (ext == 'pdf') {

            data = imageData.replace(/^data:application\/\w+;base64,/, "");

        }

        else {

            console.log("xxxxxxxxxxxxxxxxxxx")

            data = imageData.split(',')[1]



        }

        console.log("vvvvvvvvv", data)



        var buf = Buffer.from(data, 'base64');

        var name = 'offr_img_' + Date.now();

        var temp_nm = name + "." + ext;
        var imgNm = imageData.fl_name ? imageData.fl_name + "." + ext : temp_nm;



        var params = {

            Bucket: s3path,

            Key: temp_nm,

            ACL: 'public-read',

            Body: buf

        };

        s3.upload(params, function (err, data) {

            if (!err || err == null) {

                resArr[count] = data;
                resArr[count]['fl_name'] = imgNm;
                console.log("Inppppppppppppppppppppppppp")

                //callback(false, data);

            } else {
                resArr[count] = "null";
            }

            count++;

            if (count >= imageDataArr.length) {

                console.log("ssssssssssss")

                callback(false, resArr);

            }

        })

    });



}





exports.uploadTo_S3_eltn_fclts = function (attchmntDataArr, s3path, nm, callback) {

    var count = 0;

    var resArr = [];

    attchmntDataArr.forEach(atchmntData => {

        AWS.config.loadFromPath(awsS3);

        var s3 = new AWS.S3();

        var ext = atchmntData.f_img.split(';')[0].match(/png|jpeg|jpg|gif|mp4|wmv|webm|ogg|pdf/)[0];

        var data = atchmntData.f_img.replace(/^data:.*;base64,/, '');

        var buf = new Buffer(data, 'base64');

        var atchmntNm = nm + Date.now() + "." + ext;

        var params = {

            Bucket: s3path,

            Key: atchmntNm,

            ACL: 'public-read-write',

            Body: buf

        };

        s3.upload(params, function (err, data) {

            if (!err || err == null) {

                data.atchmntNm = atchmntNm;

                data.f_id = atchmntData.f_id;

                resArr[count] = data;

            } else {

                resArr[count] = "null";

            }

            count++;

            if (count >= attchmntDataArr.length) {

                callback(false, resArr);

            }

        })

    });

}

exports.uploadTo_S3_eltn = function (attchmntDataArr, s3path, nm, callback) {

    var count = 0;

    var resArr = [];

    attchmntDataArr.forEach(atchmntData => {

        AWS.config.loadFromPath(awsS3);

        var s3 = new AWS.S3();

        var ext = atchmntData.split(';')[0].match(/png|jpeg|jpg|gif|mp4|wmv|webm|ogg|pdf/)[0];

        var data = atchmntData.replace(/^data:.*;base64,/, '');

        var buf = new Buffer(data, 'base64');

        var atchmntNm = nm + Date.now() + "." + ext;

        var params = {

            Bucket: s3path,

            Key: atchmntNm,

            ACL: 'public-read-write',

            Body: buf

        };

        s3.upload(params, function (err, data) {

            if (!err || err == null) {

                data.atchmntNm = atchmntNm;

                resArr[count] = data;

            } else {

                resArr[count] = "null";

            }

            count++;

            if (count >= attchmntDataArr.length) {

                callback(false, resArr);

            }

        })

    });

}

exports.uploadTo_S3_pdf = function (pdfData, s3path, nm, callback) {

    var resArr = []

    AWS.config.loadFromPath(awsS3);

    var s3 = new AWS.S3();



    var data = pdfData.replace(/^data:.*;base64,/, '');

    var buf = new Buffer(data, 'base64');

    var atchmntNm = nm + Date.now() + "." + "pdf";

    var params = {

        Bucket: s3path,

        Key: atchmntNm,

        ACL: 'public-read-write',

        Body: buf,

        contentType: 'application/pdf',

        ContentDisposition: 'inline'



    };

    s3.upload(params, function (err, data) {

        if (!err || err == null) {

            data.atchmntNm = atchmntNm;

            resArr[0] = data

            callback(false, resArr);

        } else {

            callback(false, resArr);

        }





    })



}



exports.fleUpld = (fileData, BucketPath, callback) => {

    var count = 0;

    var resArr = [];

    fileData.filter((k) => {

        console.log(k)

        AWS.config.loadFromPath(awsS3);

        var s3 = new AWS.S3();

        var data = k.fileContent.replace(/^data:.*;base64,/, "");

        var buf = new Buffer(data, 'base64');

        var name = "scard_" + Date.now();

        var imgNm = name + "." + k.extnsn;



        var params = {

            Bucket: BucketPath,

            Key: imgNm,

            ACL: 'public-read',

            Body: buf

        };

        s3.upload(params, function (err, data) {

            if (!err || err == null) {

                resArr[count] = data;

                //callback(false, data);

            } else {

                resArr[count] = "null";

            }

            count++;

            if (count >= fileData.length) {

                callback(false, resArr);

            }

        })

    });

}



/**************************************************************************************

* Controller     : addAttachments

* Parameters     : Array OF attachmentOptions : [{attch_altrntv_ky, attch_ctgry_id, attch_pth,usr_id,attch_lat,attch_lng,asrt_id,clnt_id,tnt_id}]

* Description    : To Add Attachments

* Change History :

* 24/APR/2018    -Raju Dasari - Initial Function

*

***************************************************************************************/

exports.addAttachmentsToTableTckt = function (attachmentOptions, callback) {

    console.log('addAttachmentsToTableTcktttttttt', attachmentOptions)

    let values = '';

    attachmentOptions.forEach(attach => {

        values += (values == '') ? `('${attach.atcht_url_tx}','${attach.fl_nm || null}',${attach.tckt_id},${attach.stg_id || null},'${attach.fl_type || null}',${attach.lat || null},${attach.lng || null},${attach.usr_id},${attach.ctzn_in || 0},${attach.tckt_stg_rel_ky || null},1,CURRENT_TIMESTAMP(),${attach.cmnt_id || null})` : `,('${attach.atcht_url_tx}','${attach.fl_nm}',${attach.tckt_id},${attach.stg_id || null},'${attach.fl_type}',${attach.lat || null},${attach.lng || null},${attach.usr_id},${attach.ctzn_in || 0},${attach.tckt_stg_rel_ky || null},1,CURRENT_TIMESTAMP(),${attach.cmnt_id || null})`

    });

    let QRY_TO_EXEC = `INSERT INTO sprt_tkt_atcht_dtl_t(atcht_url_tx,atcht_lbl_nm,tckt_id,stg_id,fl_type,lat,lng,crte_usr_id,ctzn_in,tckt_stg_rel_ky,a_in,i_ts,cmnt_id) VALUES ${values};`

    //EXECUTE QUERY

    console.log(QRY_TO_EXEC);

    dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls, function (err, AttachResults) {

        callback(err, AttachResults);



        return;

    });



}





exports.audioFile_Upload_to_S3 = function (attchArr, callback) {

    var attachmentOptions = [];

    var count = 0;

    attchArr.forEach(attch => {

        AWS.config.loadFromPath(awsS3);

        var s3 = new AWS.S3();

        var fileName = attch.fl_name;

        var imageData = attch.base64;

        var name = fileName.split('.');

        let len = name.length;

        let lst_itm = len - 1;

        console.log(lst_itm, fileName.split('.'))

        var fl_nm = fileName.split('.')[lst_itm].match(/mp3/)

        console.log(fl_nm)

        var data = '';

        if (fl_nm != null) {

            var ext = imageData.split(';')[0].match(/mp3|mpeg/);

            console.log(ext);

            if (ext != null) {

                if (ext[0] == 'mp3' || ext[0] == 'mpeg') {

                    data = imageData.replace(/^data:.*;base64,/, "");

                }

                else {

                    callback(true, null)

                    return

                }

                var buf = new Buffer(data, 'base64');

                var newname = 'audio_file_' + Date.now();

                var imgNm = attch.fl_name || (newname + "." + ext);

                var params = {

                    Bucket: 'dswms',

                    Key: imgNm,

                    ACL: 'public-read',

                    Body: buf

                };

                s3.upload(params, function (err, data) {

                    if (!err || err == null) {

                        filecheck(data.Location);

                        // return

                    } else {

                        console.log(err);

                        callback(true, null)

                    }

                });

                async function filecheck(i) {

                    console.log('********* in filecheck ***********')

                    // console.log(ext)

                    const stream = axios.get(i, { responseType: 'stream' });

                    var file_typ = await FileType.fromStream(stream).catch(err => {

                        console.log('err', err);

                        callback(true, null);

                        return;

                    });

                    if (file_typ != undefined) {

                        if (attch.fl_type == file_typ.mime) {

                            attachmentOptions.push({ "atcht_url_tx": i, fl_nm: imgNm, "fl_type": attch.fl_type })

                            count++;

                            if (count == attchArr.length) {

                                callback(false, attachmentOptions);

                            }

                        }

                        else {

                            callback(true, null)

                        }

                    } else {

                        attachmentOptions.push({ "atcht_url_tx": i, fl_nm: imgNm, "fl_type": attch.fl_type })

                        count++;

                        if (count == attchArr.length) {

                            callback(false, attachmentOptions);

                        }

                    }



                }

            } else {

                callback(true, null)

                return

            }

        }

        else {

            callback(true, null)

            return

        }

    });

}



exports.addAttachmentstckt = function (attchArr, callback) {

    var attachmentOptions = [];

    var count = 0;

    attchArr.forEach(attch => {

        console.log('attchArrrrrrrrrrrrrrrrrrrr', attch.tckt_stg_rel_ky);



        AWS.config.loadFromPath(awsS3);

        var s3 = new AWS.S3();

        var fileName = attch.fl_name;

        var imageData = attch.base64;

        var name = fileName.split('.')

        let len = name.length

        let lst_itm = len - 1

        var fl_nm = fileName.split('.')[lst_itm].match(/xlsx|png|jpeg|jpg|pdf|PDF|xls|csv|docx|doc/)

        var data = '';

        if (fl_nm != null) {

            var ext = imageData.split(';')[0].match(/xlsx|png|jpeg|jpg|gif|mp4|wmv|webm|ogg|pdf|PDF|xls|msword|vnd.ms-excel|\.sheet|\.document/);

            if (ext != null) {

                if (ext[0] == 'mp4') {

                    data = imageData.replace(/^data:video\/\w+;base64,/, "");

                }

                else if (ext[0] == 'pdf' || ext[0] == 'PDF') {

                    data = imageData.replace(/^data:application\/\w+;base64,/, "");

                }

                else if (ext[0] == 'jpeg' || ext[0] == 'png' || ext[0] == 'jpg') {

                    data = imageData.replace(/^data:image\/\w+;base64,/, "");

                }

                else if (ext[0] == '.sheet' || ext[0] == 'vnd.ms-excel') {

                    data = imageData.replace(/^data:image\/\w+;base64,/, "");

                    ext = 'xlsx'

                }

                else if (ext[0] == '.document') {

                    data = imageData.replace(/^data:application\/[a-zA-Z0-9.+-]+;base64,/, "");

                    ext = 'docx'

                }

                else if (ext[0] == 'msword') {

                    data = imageData.replace(/^data:application\/[a-zA-Z0-9.+-]+;base64,/, "");

                    ext = 'doc'

                }

                else {

                    callback(true, { errCode: 'INVALID_FILE_FORMAT' })

                    return

                }



                var buf = new Buffer(data, 'base64');

                var newname = 'city_app_' + Date.now();

                var imgNm = attch.fl_name || (newname + "." + ext);

                var params = {

                    Bucket: 'dswms',

                    Key: imgNm,

                    ACL: 'public-read',

                    Body: buf

                };

                s3.upload(params, function (err, data) {

                    if (!err || err == null) {

                        filecheck(data.Location);

                        // return

                    } else {

                        console.log(err);

                        callback(true, { errCode: 'INVALID_FILE_FORMAT' })

                    }

                });

                async function filecheck(i) {

                    console.log('********* in filecheck ***********')

                    // console.log(ext)

                    const stream = axios.get(i, { responseType: 'stream' });

                    var file_typ = await FileType.fromStream(stream).catch(err => {

                        console.log('err', err);

                        callback(true, { errCode: 'INVALID_FILE_FORMAT' });

                        return;

                    });



                    let attchProp = {

                        "tckt_id": attch.tckt_id, "stg_id": attch.stg_id, "atcht_url_tx": i,

                        fl_nm: imgNm, "usr_id": attch.sndr_id, "fl_type": attch.fl_type, "lat": attch.lat,

                        "lng": attch.lng, "sndr_id": attch.sndr_id, "cht_dt": attch.cht_dt, "cht_tm": attch.cht_tm,

                        "cmnt_tx": attch.cptn_tx, "ctzn_in": attch.ctzn_in, "cmnt_id": attch.cmnt_id

                    };



                    if (attch && attch.tckt_stg_rel_ky) {

                        attchProp[`tckt_stg_rel_ky`] = attch.tckt_stg_rel_ky;

                    }



                    if (file_typ != undefined) {

                        if (attch.fl_type == file_typ.mime) {

                            attachmentOptions.push(attchProp)

                            count++;

                            if (count == attchArr.length) {

                                attachmentUtils.addAttachmentsToTableTckt(attachmentOptions, function (err, attChres) {

                                    if (err) { console.log(err); callback(true, { errCode: 'DB_QUERY_ISSUE' }); return; }

                                    callback(false, attChres, attachmentOptions);

                                })

                            }

                        }

                        else {

                            callback(true, { errCode: 'INVALID_FILE_FORMAT' })

                        }

                    }

                    else {

                        //  let attchProps =  { "tckt_id": attch.tckt_id, "stg_id": attch.stg_id, "atcht_url_tx": i, fl_nm: imgNm, "usr_id": attch.sndr_id, "fl_type": attch.fl_type, "lat": attch.lat, "lng": attch.lng, "sndr_id": attch.sndr_id, "cht_dt": attch.cht_dt, "cht_tm": attch.cht_tm, "cmnt_tx": attch.cptn_tx, "ctzn_in": attch.ctzn_in }

                        attachmentOptions.push(attchProp)

                        count++;



                        if (count == attchArr.length) {

                            attachmentUtils.addAttachmentsToTableTckt(attachmentOptions, function (err, attChres) {

                                if (err) { console.log(err); callback(true, { errCode: 'DB_QUERY_ISSUE' }); return; }

                                callback(false, attChres, attachmentOptions);

                            })

                        }

                    }



                }

            }

            else {

                callback(true, { errCode: 'INVALID_FILE_FORMAT' })

                return

            }

        }

        else {

            callback(true, { errCode: 'INVALID_FILE_FORMAT' })

            return

        }

    });

}





/**************************************************************************************

* Controller     : addSurveyImgs

* Parameters     : Array OF attachmentOptions : [{attch_altrntv_ky, attch_ctgry_id, attch_pth,usr_id,attch_lat,attch_lng,asrt_id,clnt_id,tnt_id}]

* Description    : To Add Attachments

* Change History :

* 24/APR/2018    -Raju Dasari - Initial Function

*

***************************************************************************************/

exports.addSurveyImgsToTable = function (attachmentOptions, callback) {

    let values = '';

    attachmentOptions.forEach(attach => {

        values += (values == '') ? `('${attach.atcht_url_tx}',${attach.srvy_id},${attach.lat},${attach.lng},${attach.clnt_id},${attach.tnt_id},${attach.usr_id},1,CURRENT_TIMESTAMP())` : `,('${attach.atcht_url_tx}',${attach.srvy_id},${attach.lat},${attach.lng},${attach.clnt_id},${attach.tnt_id},${attach.usr_id},1,CURRENT_TIMESTAMP())`

    });

    let QRY_TO_EXEC = `insert into ctpt_crtkr_srvy_imge_lst_t(imge_url_tx,srvy_id,lat,lng,clnt_id,tnt_id,crte_usr_id,a_in,i_ts) VALUES ${values};`

    //EXECUTE QUERY

    console.log(QRY_TO_EXEC);

    dbutil.execQuery(sqldb.MySQLConPool, QRY_TO_EXEC, cntxtDtls, function (err, AttachResults) {

        callback(err, AttachResults);



        return;

    });



}



exports.addSurveyImgs = function (attchArr, callback) {

    var attachmentOptions = [];

    var count = 0;

    attchArr.forEach(attch => {

        // console.log(attch)

        AWS.config.loadFromPath(awsS3);

        var s3 = new AWS.S3();

        var imageData = attch.base64;

        var ext = imageData.split(';')[0].match(/xlsx|png|jpeg|jpg|gif|mp4|wmv|webm|ogg|pdf|xls|doc|docx|sheet/)[0];

        var data = '';

        if (ext == 'mp4') {

            data = imageData.replace(/^data:video\/\w+;base64,/, "");

        }

        else if (ext == 'pdf' || ext == 'doc' || ext == 'docx') {

            data = imageData.replace(/^data:application\/\w+;base64,/, "");

        }

        else {

            data = imageData.replace(/^data:image\/\w+;base64,/, "");

        }



        var buf = new Buffer(data, 'base64');

        var name = 'ctpt_' + Date.now();

        var imgNm = attch.fl_nm || (name + "." + ext);



        var params = {

            Bucket: 'dswms',

            Key: imgNm,

            ACL: 'public-read',

            Body: buf

        };

        s3.upload(params, function (err, data) {

            if (!err || err == null) {

                attachmentOptions.push({ "srvy_id": attch.srvy_id, "atcht_url_tx": data.Location, "usr_id": attch.usr_id, "clnt_id": attch.clnt_id, "tnt_id": attch.tnt_id, "lat": attch.lat, "lng": attch.lng })

                count++;



                if (count == attchArr.length) {

                    attachmentUtils.addSurveyImgsToTable(attachmentOptions, function (err, attChres) {

                        if (err) { console.log(err); callback(true, err); return; }

                        callback(false, attChres, attachmentOptions);

                        // console.log(attChres)

                    })

                }

            }

            else {

                console.log(err);

                callback(true, err)

            }

        });

    });

}





/**************************************************************************************

* Controller     : uploadToS3Base64

* Parameters     : [base64 Data Array], s3path

* Description    : upload image to S3

* Change History :

* 24/APR/2018    -Raju Dasari - Initial Function

*

***************************************************************************************/

exports.uploadToS3Base64 = function (imageDataArr, s3path, callback) {

    var count = 0;

    var resArr = [];

    imageDataArr.forEach(attch => {

        AWS.config.loadFromPath(awsS3);

        var s3 = new AWS.S3();

        var imageData = attch.base64.replace(/["']/g, "");

        var ext = imageData.split(';')[0].match(/xlsx|png|jpeg|jpg|gif|mp4|mp3|wmv|webm|ogg|pdf|xls|doc|docx|sheet/)[0];

        var data = ''

        if (ext == 'mp3') {

            data = imageData.replace(/^data:video\/\w+;base64,/, "");

        }

        else if (ext == 'mp4') {

            data = imageData.replace(/^data:video\/\w+;base64,/, "");

        }

        else if (ext == 'pdf') {

            data = imageData.replace(/^data:application\/\w+;base64,/, "");

        }

        else {

            data = imageData.replace(/^data:image\/\w+;base64,/, "");

        }



        var buf = new Buffer(data, 'base64');

        var name = 'offr_img_' + Date.now();

        var imgNm = name + "." + ext;



        var params = {

            Bucket: s3path,

            Key: imgNm,

            ACL: 'public-read',

            Body: buf

        };

        s3.upload(params, function (err, data) {

            if (!err || err == null) {

                resArr[count] = data;

                //callback(false, data);

            } else {

                resArr[count] = "null";

            }

            count++;

            if (count >= imageDataArr.length) {

                callback(false, resArr);

            }

        })

    });



}



var createDirectory = (dir_path, fcb) => {

    var dir = dir_path;

    if (!fs.existsSync(dir)) {

        fs.mkdirSync(dir, { recursive: true });

        fcb(dir);

    }

    else {

        fcb(dir);

    }

}



var checkFileExist = (filepth, fcb) => {

    try {



        if (fs.existsSync(filePath)) {

            fcb(true, filepth);

        }

        else {

            fcb(false, filepth);

        }

    } catch (err) {

        fcb(false, filepth);

    }



}

exports.addAttachmentsInLocalServer = (attchArr, upld_fldrpath, callback) => {



    var attachmentOptions = [];

    var atch_count = 0;

    console.log(upld_fldrpath, 'upld_fldrpath', attchArr, 'attchArr')

    var fldrpath = `${appRoot}/server/${upld_fldrpath}`;

    console.log("LOCAL SAVE -------------------------")

    var fileUpload = (attch, file_upld_clbk) => {



        var fileName = attch.fl_name;

        var imageData = attch.base64;

        var name = fileName.split('.')

        let len = name.length

        let lst_itm = len - 1

        let inv = fileName.split('.').length



        var fl_nm = fileName.split('.')[lst_itm].match(/xlsx|png|PNG|jpeg|JPEG|jpg|JPG|gif|pdf|bmp|xls|csv|docx|doc|kml|shp|ejs|msword|zip/)



        var data = '';



        if (fl_nm != null && inv == 2) {

            console.log(fl_nm, 'fl_nm', inv, 'inv')

            var usr_upld_fl_nm = name[0].replace(/'/g, "");

            console.log(usr_upld_fl_nm, 'usr_upld_fl_nm')

            var ext = imageData.split(';')[0].match(/xlsx|png|PNG|jpeg|JPEG|jpg|JPG|gif|mp4|wmv|webm|ogg|pdf|xls|bmp|msword|vnd.ms-excel|\.sheet|\.document|kml|shp|zip|octet-stream/);

            console.log("ext--------------", ext)

            if (ext != null) {

                if (ext[0] == 'mp4') {

                    data = imageData.replace(/^data:video\/\w+;base64,/, "");

                }

                else if (ext[0] == 'pdf') {

                    data = imageData.split('base64,')[1]

                    ext = 'pdf';

                    ext = 'pdf'

                }

                else if (ext[0] == 'png') {

                    data = imageData.split('base64,')[1]

                }

                else if (ext[0] == 'jpg' || ext[0] == 'gif' || ext[0] == 'bmp') {

                    data = imageData.replace(/^data:image\/\w+;base64,/, "").replace(/'/g, "");

                } else if (ext[0] == 'jpeg') {

                    data = imageData.replace(/'/g, "").replace(/^data:image\/jpeg;base64,/, "");

                }



                else if (ext[0] == '.sheet' || ext[0] == 'vnd.ms-excel') {

                    data = imageData.split('base64,')[1]

                    ext = 'xlsx';

                    // // console.log(data)

                }

                else if (ext[0] == '.document') {

                    data = imageData.split('base64,')[1]

                    ext = 'xlsx';

                    ext = 'docx'

                }

                else if (ext[0] == 'msword') {

                    data = imageData.split('base64,')[1]

                    ext = 'xlsx';

                    ext = 'doc'

                }

                else if (fl_nm[0] == 'kml' && ext[0] == 'octet-stream') {

                    data = imageData.replace('data:application/octet-stream;base64,', "");

                    ext = 'kml'

                }

                else if (fl_nm[0] == 'zip' && ext[0] == 'zip' && attch.fl_type == 'application/zip') {

                    data = imageData.replace('data:application/zip;base64,', "");

                    ext = 'zip'

                }

                else if (fl_nm[0] == 'zip' && ext[0] == 'zip' && attch.fl_type == 'application/x-zip-compressed') {

                    data = imageData.replace('data:application/x-zip-compressed;base64,', "");

                    ext = 'zip'

                }

                else if (fl_nm[0] == 'shp' && ext[0] == 'octet-stream') {

                    data = imageData.replace('data:application/octet-stream;base64,', "");

                    ext = 'shp'

                }

                else if (fl_nm[0] == 'kml') {

                    data = imageData.replace(/^data:application\/vnd.google-earth.kml+xml\/\w+;base64,/, "");

                    ext = 'kml'

                }

                else if (fl_nm[0] == 'ejs' || ext[0] == 'octet-stream') {

                    data = imageData.replace('data:application/octet-stream;base64,', "");

                    ext = 'ejs'

                }



                else {

                    file_upld_clbk(true, { errCode: 'INVALID_FILE_FORMAT--' })

                    return

                }

                var name = `sac_${atch_count}_` + Date.now();

                var imgNm = `${usr_upld_fl_nm}_${Date.now()}.${ext}`;

                console.log(imgNm);

                if (imgNm) {

                    imgNm = imgNm.split(" ").join("");

                }

                async function writeFileToLocalMchne(file_cntnt_type, file_cntnt_data) {

                    if (file_cntnt_type == 'base64') {

                        // console.log(file_cntnt_data)

                        fs.writeFile(`${fldrpath}/${imgNm}`, file_cntnt_data, 'base64', function (err) {

                            // // console.log(err);

                            if (err) {

                                file_upld_clbk(true, { errCode: 'FAILED TO UPLOAD FILE' })



                            }

                            else {

                                var lcl_pth = `${fldrpath}/${imgNm}`;

                                var srvr_pth = `${upld_fldrpath}/${imgNm}`;

                                filecheck(lcl_pth, srvr_pth);

                            }

                        });

                    }

                    else if (file_cntnt_type == 'stream') {

                        // // console.log("STREAM DATAA ______________________________________")

                        let stream = file_cntnt_data;

                        let file_nm = `${usr_upld_fl_nm}_${Date.now()}.pdf`;

                        // // // console.log(stream,file_nm)

                        await stream.pipe(fs.createWriteStream(`${fldrpath}/${file_nm}`))



                        // // console.log("STREAMMMMMMMMMMMM FIMSHHHHHHHH")

                        var lcl_pth = `${fldrpath}/${file_nm}`;

                        var srvr_pth = `${upld_fldrpath}/${file_nm}`;

                        filecheck(lcl_pth, srvr_pth);





                    }

                    else if (file_cntnt_type == 'buffer') {

                        const { Duplex } = require('stream'); // Native Node Module 



                        function bufferToStream(myBuffer) {

                            let tmp = new Duplex();

                            tmp.push(myBuffer);

                            tmp.push(null);

                            return tmp;

                        }



                        let stream = bufferToStream(file_cntnt_data);

                        let file_nm = `${usr_upld_fl_nm}_${Date.now()}.pdf`;

                        await stream.pipe(fs.createWriteStream(`${fldrpath}/${file_nm}`))



                        var lcl_pth = `${fldrpath}/${file_nm}`;

                        var srvr_pth = `${upld_fldrpath}/${file_nm}`;

                        filecheck(lcl_pth, srvr_pth);

                    }



                }



                let ejs_fil_pth = null;

                if (ext == "ejs") {





                    var options = {

                        format: 'A4',

                        landscape: false,

                        // orientation: "landscape",

                        "height": "14.25in",

                        "width": "8.5in",

                        "header": {

                            "height": "1mm"

                        },

                        "border": {

                            "top": "1cm",            // default is 0, units: mm, cm, in, px

                            "right": "1cm",

                            "bottom": "1cm",

                            "left": "1cm"

                        },





                        "footer": {

                            "height": "8mm",

                            "contents": {

                                default: `<div style="text-align:right; font-size:8px;">Date&Time : ${new Date().toLocaleString()}</div>`

                            }

                        },

                        "timeout": 50000

                    };



                    ejs_fil_pth = `/ejs_doc_files/EJS/${usr_upld_fl_nm}_${Date.now()}.ejs`;

                    fs.writeFile(`${appRoot}/server/${ejs_fil_pth}`, data, 'base64', function (err) {

                        // // console.log(err);

                        if (err) {

                            file_upld_clbk(true, { errCode: 'FAILED TO CREATE TEMP EJS FILE' })



                        }

                        else {

                            // // console.log("render ejs file")

                            ejs.renderFile(`${appRoot}/server/${ejs_fil_pth}`, { data: "" }, {}, function (err, str) {

                                if (err) {

                                    // // console.log("err")

                                    // // console.log(err);

                                    file_upld_clbk(true, { errCode: 'FAILED TO READ TEMP EJS FILE' });

                                } else {

                                    let lndScpMd = str.match(/landscape/g);

                                    if (lndScpMd && lndScpMd.length) {

                                        options["landscape"] = true;

                                        options["height"] = "8.5in";

                                        options["width"] = "14.25in";

                                        // // console.log("landscape ------------------")

                                    }

                                    // pdf.create(str, options).toStream(function (err, stream) {

                                    //     if (err) {

                                    //         file_upld_clbk(true, { errCode: 'CONVERT_FAILED_EJST_TO_PDF' });

                                    //         // // console.log(err)

                                    //     }

                                    //     if (stream) {

                                    //         writeFileToLocalMchne('stream', stream);

                                    //     }

                                    // })



                                    pdf.generatePdf({ content: str }, options).then(pdfBuffer => {

                                        if (pdfBuffer) {

                                            const { Duplex } = require('stream'); // Native Node Module 



                                            function bufferToStream(myBuffer) {

                                                let tmp = new Duplex();

                                                tmp.push(myBuffer);

                                                tmp.push(null);

                                                return tmp;

                                            }



                                            let stream = bufferToStream(pdfBuffer);

                                            writeFileToLocalMchne('stream', stream);

                                        } else {

                                            file_upld_clbk(true, { errCode: 'CONVERT_FAILED_EJST_TO_PDF' });

                                        }

                                    })



                                }

                            })



                        }

                    });

                }

                else {

                    writeFileToLocalMchne('base64', data);

                }



                async function filecheck(lcl_pth, srvr_pth) {

                    // var file_typ = await FileType.fromFile(lcl_pth).catch(err => {

                    //     // // console.log('err', err);

                    //     file_upld_clbk(true, { errCode: 'INVALID_FILE_FORMAT -1' });

                    //     return;

                    // });



                    // if (file_typ != undefined) {

                    // if (attch.fl_type == file_typ.mime) {

                    attachmentOptions.push({

                        "id": attch.id || null, "dcmnt_id": attch.dcmnt_id || null, "atcht_url_tx": srvr_pth, "dcmnt_url_tx": srvr_pth, "fl_nm": imgNm, "fl_name": imgNm,

                        "ejs_fil_pth": ejs_fil_pth

                    })



                    if (atch_count == attchArr.length) {

                        file_upld_clbk(false, attachmentOptions);

                    }

                    else {

                        fileUpload(attchArr[atch_count++], file_upld_clbk);

                    }

                    // }

                    // else {

                    //     file_upld_clbk(true, { errCode: 'INVALID_FILE_FORMAT - 2' })

                    // }

                    // }

                    // else {

                    //     attachmentOptions.push({

                    //         "id": attch.id || null, "atcht_url_tx": srvr_pth, "dcmnt_url_tx": srvr_pth, "fl_nm": imgNm, "fl_name": imgNm,

                    //         "ejs_fil_pth": ejs_fil_pth

                    //     })

                    //     if (atch_count == attchArr.length) {

                    //         file_upld_clbk(false, attachmentOptions);

                    //     }

                    //     else {

                    //         fileUpload(attchArr[atch_count++], file_upld_clbk);

                    //     }

                    // }

                }

            }

            else {

                file_upld_clbk(true, { errCode: 'INVALID_FILE_FORMAT - 3' })

                return

            }

        }

        else {



            file_upld_clbk(true, { errCode: 'INVALID_FILE_FORMAT - 4' })

            return

        }



    }



    var readAttachments = () => {

        fileUpload(attchArr[atch_count++], (file_upld_err, file_upld_res) => {

            if (file_upld_err) {

                callback(file_upld_err, file_upld_res);

            }

            else {

                callback(false, attachmentOptions);

            }

        });

    }



    checkFileExist(fldrpath, (pth_exst, pth) => {

        if (pth_exst) {

            readAttachments();

        }

        else {

            createDirectory(fldrpath, () => {

                readAttachments();

            });

        }

    })







}







/**************************************************************************************

* Controller     : uploadTicketAttachments

* Parameters     : Array OF attachmentOptions : [{attch_altrntv_ky, attch_ctgry_id, attch_pth,usr_id,attch_lat,attch_lng,asrt_id,clnt_id,tnt_id}]

* Description    : To Add Attachments

* Change History :

*

***************************************************************************************/

exports.uploadTicketAttachments = function (attchArr, user, callback) {

    var attachmentOptions = [];

    var count = 0;



    attchArr.forEach(attch => {

        var fle_type_id = '';

        AWS.config.loadFromPath(awsS3);

        var s3 = new AWS.S3();

        var fileName = attch.fl_name;

        var imageData = attch.base64;

        var namesplit = fileName.split('.');

        var name;

        var dcmnt_type_id = 0;

        var dcmnt_in = 0;

        console.log("kkkk")

        if (namesplit.length > 0) {

            name = namesplit[namesplit.length - 1].toLowerCase().match(/xlsx|png|jpeg|jpg|pdf|xls|csv|docx|doc/)

        } else {

            callback(true, { errCode: 'INVALID_FILE_FORMAT' })

            return

        }

        var data = '';

        if (name != null) {

            var ext = imageData.split(';')[0].match(/xlsx|png|jpeg|jpg|gif|mp4|wmv|webm|ogg|pdf|xls|msword|vnd.ms-excel|\.sheet|\.document/);

            if (ext != null) {

                if (ext[0] == 'mp4') {

                    data = imageData.replace(/^data:video\/\w+;base64,/, "");

                }

                else if (ext[0] == 'pdf') {

                    data = imageData.replace(/^data:application\/\w+;base64,/, "");

                    fle_type_id = 3;

                    dcmnt_type_id = 3;

                    dcmnt_in = 1;

                }

                else if (ext[0] == 'jpeg' || ext[0] == 'png' || ext[0] == 'jpg') {

                    data = imageData.replace(/^data:image\/\w+;base64,/, "");

                    fle_type_id = 1;

                    dcmnt_type_id = 1;

                    dcmnt_in = 0

                }

                else if (ext[0] == '.sheet' || ext[0] == 'vnd.ms-excel') {

                    data = imageData.replace(/^data:application\/\w+;base64,/, "");

                    ext = 'xlsx';

                    fle_type_id = 2;

                    dcmnt_type_id = 4;

                    dcmnt_in = 1;

                }



                else if (ext[0] == '.document') {

                    data = imageData.replace(/^data:application\/[a-zA-Z0-9.+-]+;base64,/, "");

                    ext = 'docx';

                    fle_type_id = 4;

                    dcmnt_type_id = 2;

                    dcmnt_in = 1;

                }

                else if (ext[0] == 'msword') {

                    data = imageData.replace(/^data:application\/[a-zA-Z0-9.+-]+;base64,/, "");

                    ext = 'doc';

                    fle_type_id = 4;

                    dcmnt_type_id = 2;

                    dcmnt_in = 1;

                }

                else {

                    callback(true, { errCode: 'INVALID_FILE_FORMAT' })

                    return

                }

                // var buf = new Buffer(data, 'base64');

                var buf = Buffer.from(data, 'base64');

                var name = 'WMS_' + Date.now();

                var imgNm = attch.dcmnt_nm ? attch.dcmnt_nm : attch.fl_name;

                var params = {

                    Bucket: 'dswms',

                    Key: attch.dcmnt_nm ? attch.dcmnt_nm + "." + ext : attch.fl_name,

                    ACL: 'public-read',

                    Body: buf

                };

                s3.upload(params, function (err, data) {

                    if (!err || err == null) {

                        filecheck(data.Location);

                        // return

                    } else {

                        console.log(err);

                        callback(true, { errCode: 'INVALID_FILE_FORMAT' })

                    }

                });

                async function filecheck(i) {

                    const stream = axios.get(i, { responseType: 'stream' });

                    var file_typ = await FileType.fromStream(stream).catch(err => {

                        console.log('err', err);

                        callback(true, { errCode: 'INVALID_FILE_FORMAT' });

                        return;

                    });

                    if (attch.lat && attch.lng) {

                        console.log(attch.lat, attch.lng)

                    }

                    else {

                        console.log(attch.lat, attch.lng, "else")

                        attch.lat = null

                        attch.lng = null

                    }

                    if (file_typ != undefined) {

                        if (attch.fl_type == file_typ.mime) {



                            attachmentOptions.push({

                                "tckt_id": attch.tckt_id,

                                "stg_id": attch.stg_id,

                                "atcht_url_tx": i, fl_nm: imgNm,

                                "usr_id": attch.sndr_id,

                                "fl_type": fle_type_id,

                                "sndr_id": attch.sndr_id,

                                "clnt_id": attch.clnt_id,

                                "tnt_id": attch.tnt_id,

                                "crte_usr_type_id": attch.crte_usr_type_id,

                                "dcmnt_in": dcmnt_in,

                                "dcmnt_url_tx": i,

                                "dcmnt_nm": imgNm,

                                "dcmnt_type_id": dcmnt_type_id,

                                "lat": attch.lat,

                                "lng": attch.lng



                            })

                            count++;

                            if (count == attchArr.length) {

                                callback(false, attachmentOptions);

                            }

                        }

                        else {

                            callback(true, { errCode: 'INVALID_FILE_FORMAT' })

                        }

                    }

                    else {

                        attachmentOptions.push(

                            {

                                "tckt_id": attch.tckt_id,

                                "stg_id": attch.stg_id,

                                "atcht_url_tx": i, fl_nm: imgNm,

                                "usr_id": attch.sndr_id,

                                "fl_type": fle_type_id,

                                "sndr_id": attch.sndr_id,

                                "clnt_id": attch.clnt_id,

                                "tnt_id": attch.tnt_id,

                                "crte_usr_type_id": attch.crte_usr_type_id,

                                "dcmnt_in": dcmnt_in,

                                "dcmnt_url_tx": i,

                                "dcmnt_nm": imgNm,

                                "dcmnt_type_id": dcmnt_type_id

                            })

                        count++;

                        if (count == attchArr.length) {

                            callback(false, attachmentOptions);

                        }

                    }

                }

            }

            else {

                callback(true, { errCode: 'INVALID_FILE_FORMAT' })

                return

            }

        }

        else {

            callback(true, { errCode: 'INVALID_FILE_FORMAT' })

            return

        }

    });

}

/**************************************************************************************

* Controller     : uploadPDF

* Parameters     : pdfStream, s3path, fileName,callback

* Description    : upload pdf to S3

* Change History :

* 24/APR/2021    -Murali Krishna - Initial Function

*

***************************************************************************************/

exports.uploadPDF = function (pdfStream, s3path, fileName, callback) {

    AWS.config.loadFromPath(awsS3);

    var s3 = new AWS.S3();

    var params = {

        Bucket: s3path,

        Key: `${fileName}.pdf`,

        ACL: 'public-read',

        Body: pdfStream

    };

    s3.upload(params, function (err, data) {

        if (err) {

            console.log(err)

            callback(true, err);

        }

        else {

            callback(false, data);

        }

    });

}



/**************************************************************************************

* Controller     : updateUploadDocVndrID

* Parameters     : pdfStream, s3path, fileName,callback

* Description    : upload pdf to S3

* Change History :

* 24/APR/2021    -Murali Krishna - Initial Function

*

***************************************************************************************/

// exports.updateUploadDocVndrID = function (user, atchmnt_doc_ids, updt_vndr_id, callback) {

//     documentMdl.updateUploadVndrIDMdl(user, atchmnt_doc_ids, updt_vndr_id).then(function (results) {

//         callback(false, results)

//     }).catch((error) => {

//         callback(true, error);

//     })

// }







exports.addAttachmentsInLocalServers = (attchArr, callback) => {

    console.log(attchArr, 'ggggggggggggg', appRoot);

    var attachmentOptions = [];

    var atch_count = 0;

    var fldrpath = `${appRoot}/server/docs/DataExporter`;



    // Function to handle file upload

    var fileUpload = (attch, file_upld_clbk) => {

        console.log('------------------in fileUploadfileUpload')

        var fileName = attch.fl_name;

        var imageData = attch.base64;

        // Get the file extension

        var extMatch = fileName.split(';')[0].match(/xlsx|xls/); // Match only 'xlsx' or 'xls' file types

        var ext = extMatch ? extMatch[0] : null;  // Extract the first match



        // Only allow Excel files

        const supportedFileTypes = ['xlsx', 'xls'];



        if (supportedFileTypes.includes(ext)) {  // Compare using ext[0]

            // Remove base64 prefix and prepare data

            var data = imageData.split(',')[1]; // Split and use only base64 part



            // var name = `wms_${atch_count}_` + Date.now();

            var name = `wms_${atch_count}`



            var imgNm = `${name}.${ext}`;



            fs.writeFile(`${fldrpath}/${imgNm}`, data, 'base64', function (err) {

                if (err) {

                    console.log(err);

                    file_upld_clbk(true, { errCode: 'FAILED TO UPLOAD FILE' });

                } else {

                    console.log(`File successfully written: ${imgNm}`);

                    var lcl_pth = `${fldrpath}/${imgNm}`;

                    console.log(lcl_pth, 'lcl_pth');

                    var srvr_pth = `/docs/DataExporter/${imgNm}`;

                    // filecheck(lcl_pth, srvr_pth);

                    attachmentOptions.push({

                        "id": attch.id || null,

                        "atcht_url_tx": srvr_pth

                    });

                    file_upld_clbk(false, attachmentOptions);

                }

            });



            // Function to check file type after saving

            async function filecheck(lcl_pth, srvr_pth) {



                try {

                    const fileType = await FileType.fromFile(lcl_pth);



                    if (fileType) {

                        console.log('Detected MIME type:----------------', fileType.mime);

                    } else {

                        console.log('FileType could not detect the file type.');

                    }



                    // Validate MIME type and extension

                    if (fileType && ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.ms-excel'].includes(fileType.mime)) {



                        console.log('in fileType.mime')

                        attachmentOptions.push({

                            "id": attch.id || null,

                            "atcht_url_tx": srvr_pth

                        });

                        if (atch_count === attchArr.length) {

                            console.log('eeeeeeeeeeeeeeeeee');

                            file_upld_clbk(false, attachmentOptions);

                        } else {



                            console.log('33333333333333333333');





                            fileUpload(attchArr[atch_count++], file_upld_clbk);

                        }

                    } else if (ext === 'xlsx') {

                        console.log('in ext === xlsx')

                        // Fallback: Check if it's a ZIP file (XLSX files are ZIP archives)

                        const fileData = fs.readFileSync(lcl_pth);

                        try {

                            zlib.gunzipSync(fileData);

                            console.log('Valid XLSX ZIP file');

                            attachmentOptions.push({

                                "id": attch.id || null,

                                "atcht_url_tx": srvr_pth

                            });

                        } catch (zipErr) {

                            console.log('Error unzipping XLSX file:', zipErr);

                            file_upld_clbk(true, { errCode: 'INVALID_FILE_FORMAT' });

                        }

                    } else {

                        console.log('in elseeeeeeeeeee block')

                        file_upld_clbk(true, { errCode: 'INVALID_FILE_FORMAT' });

                    }

                } catch (err) {

                    console.log('Error during file type check:', err);

                    file_upld_clbk(true, { errCode: 'INVALID_FILE_FORMAT' });

                }

            }

        } else {

            console.log('nnnnnnnnnnnnnnnnnnnnnnnnnnnnn');

            file_upld_clbk(true, { errCode: 'INVALID_FILE_FORMAT' });

        }

    };



    // Function to start reading and uploading attachments

    var readAttachments = () => {

        console.log('Starting upload...');

        fileUpload(attchArr[atch_count++], (file_upld_err, file_upld_res) => {

            console.log('-----------------in fileUpload--------------', file_upld_err)

            if (file_upld_err) {



                callback(file_upld_err, file_upld_res);

            } else {



                callback(false, attachmentOptions);

            }

        });

    };



    readAttachments(); // Start processing attachments

};









exports.uploadToPdfBufferToS3 = function (pdfData, s3path, callback) {

    console.log("=========================", pdfData.length)



    var LocationUrls = [];

    var counter = 0;

    var uploads = (mp) => {

        AWS.config.loadFromPath(awsS3);

        var s3 = new AWS.S3();



        if (mp && mp.isbase64) {

            // console.log(mp.buffer)

            var ext = mp.buffer.split(';')[0].match(/xlsx|png|jpeg|jpg|gif|mp4|wmv|webm|ogg|pdf|xls|doc|csv|docx|sheet/)[0];

            if (ext == 'mp4') {

                mp.buffer = mp.buffer.replace(/^data:video\/\w+;base64,/, "");

            }

            else if (ext == 'pdf') {

                mp.buffer = mp.buffer.replace(/^data:application\/\w+;base64,/, "");

            }

            else if (ext == '.sheet' || ext == 'vnd.ms-excel') {

                mp.buffer = mp.buffer.replace(/^data:application\/\w+;base64,/, "");

                ext = 'xlsx';

            }

            else {

                mp.buffer = mp.buffer.replace(/^data:image\/\w+;base64,/, "");

            }

            mp.buffer = new Buffer(mp.buffer, 'base64');



        }

        if (counter == pdfData.length) {

            console.log("dnsbdv")

            callback(false, LocationUrls)

        } else {

            counter++;

            var params = {

                Bucket: s3path,

                Key: Date.now() + mp.filename,

                ACL: 'public-read',

                Body: mp.buffer,

            };

            s3.upload(params, function (err, data) {

                if (!err || err == null) {

                    let newsPropers = {

                        locationdata: data.Location,

                        pageno: mp.pageno ? mp.pageno : null,

                        districtid: mp && mp.districtid && mp.districtid > 0 ? mp.districtid : 0,

                        pageId: mp && mp.pageId && mp.pageId > 0 ? mp.pageId : null,

                        ctgryId: mp.ctgryId && mp.ctgryId > 0 ? mp.ctgryId : null

                    }

                    LocationUrls.push(newsPropers);

                    uploads(pdfData[counter]);

                } else {

                    console.log(err)

                    callback(true, err);

                }

            })

        }

    }

    uploads(pdfData[counter]);

}



/**************************************************************************************
* Controller     :uploadsPdfStreamsToS3
* Parameters     : Pdf Stream Data
* Description    : To Add Attachments
*initiate by Veera nageswararao
12/12/2022
***************************************************************************************/
exports.uploadsPdfStreamsToS3 = function (data, ids, calbk) {
    AWS.config.loadFromPath(awsS3);
    var s3 = new AWS.S3();
    var File_name = ids + ".pdf";
    var params = {
        Bucket: 'wetrackon/p-tasks-manager',
        Key: File_name,
        ACL: 'public-read',
        ContentType: 'application/pdf',
        Body: data
    };
    s3.upload(params, function (err, data) {
        if (err) {
            calbk(err, null);
        }
        else {
            calbk(false, data.Location);
        }
    });

}


/**************************************************************************************
* Controller     : uploadPostAttachments
* Parameters     : Array OF attachmentOptions : [{attch_altrntv_ky, attch_ctgry_id, attch_pth,usr_id,attch_lat,attch_lng,asrt_id,clnt_id,tnt_id}]
* Description    : To Add Attachments
* Change History :
*
***************************************************************************************/

exports.uploadPostAttachments = function (attchArr, callback) {

    var attachmentOptions = [];

    var count = 0;

console.log('uploadPostAttachments attchArr -1', attchArr.length,'attchArr length');

    attchArr.forEach(attch => {
console.log('attch.fl_name', attch.name);
        var fle_type_id = '';

        AWS.config.loadFromPath(awsS3);

        var s3 = new AWS.S3();

        var fileName = attch.name;

        var imageData = attch.data;
        console.log('imageData', imageData);

        var namesplit = fileName.split('.');

        var name;

        var dcmnt_type_id = 0;

        var dcmnt_in = 0;

        console.log("kkkk");
        console.log('namesplit', namesplit);
        console.log('name', name);


        if (namesplit.length > 0) {
            console.log('namesplit.length > 0');
            name = namesplit[namesplit.length - 1].toLowerCase().match(/xlsx|png|jpeg|jpg|pdf|xls|csv|docx|doc/);
            console.log('name', name);

        } else {

            callback(true, { errCode: 'INVALID_FILE_FORMAT' })

            return

        }

        var data = '';

        if (name != null) {

            console.log('name != null');
            // console.log('imageData', imageData);


            var ext = imageData.split(';')[0].match(/xlsx|png|jpeg|jpg|gif|mp4|wmv|webm|ogg|pdf|xls|msword|vnd.ms-excel|\.sheet|\.document/);

            // console.log('ext', ext);

            if (ext != null) {
                console.log('ext != null');
                if (ext[0] == 'mp4') {

                    data = imageData.replace(/^data:video\/\w+;base64,/, "");

                }

                else if (ext[0] == 'pdf') {

                    data = imageData.replace(/^data:application\/\w+;base64,/, "");

                    fle_type_id = 3;

                    dcmnt_type_id = 3;

                    dcmnt_in = 1;

                }

                else if (ext[0] == 'jpeg' || ext[0] == 'png' || ext[0] == 'jpg') {
                    console.log('jpeg------------------------------------');
                    data = imageData.replace(/^data:image\/\w+;base64,/, "");

                    fle_type_id = 1;

                    dcmnt_type_id = 1;

                    dcmnt_in = 0

                }

                else if (ext[0] == '.sheet' || ext[0] == 'vnd.ms-excel') {

                    data = imageData.replace(/^data:application\/\w+;base64,/, "");

                    ext = 'xlsx';

                    fle_type_id = 2;

                    dcmnt_type_id = 4;

                    dcmnt_in = 1;

                }



                else if (ext[0] == '.document') {

                    data = imageData.replace(/^data:application\/[a-zA-Z0-9.+-]+;base64,/, "");

                    ext = 'docx';

                    fle_type_id = 4;

                    dcmnt_type_id = 2;

                    dcmnt_in = 1;

                }

                else if (ext[0] == 'msword') {

                    data = imageData.replace(/^data:application\/[a-zA-Z0-9.+-]+;base64,/, "");

                    ext = 'doc';

                    fle_type_id = 4;

                    dcmnt_type_id = 2;

                    dcmnt_in = 1;

                }

                else {

                    callback(true, { errCode: 'INVALID_FILE_FORMAT' })

                    return

                }

                // var buf = new Buffer(data, 'base64');

                var buf = Buffer.from(data, 'base64');

                var name = 'WMS_' + Date.now();

                var imgNm = attch.dcmnt_nm ? attch.dcmnt_nm : attch.name;

                var params = {

                    Bucket: 'dswms',

                    Key: attch.dcmnt_nm ? attch.dcmnt_nm + "." + ext : attch.name,

                    ACL: 'public-read',

                    Body: buf

                };

                s3.upload(params, function (err, data) {

                    if (!err || err == null) {

                        filecheck(data.Location);

                        // return

                    } else {

                        console.log(err);

                        callback(true, { errCode: 'INVALID_FILE_FORMAT' })

                    }

                });

                async function filecheck(i) {

                    const stream = axios.get(i, { responseType: 'stream' });

                    var file_typ = await FileType.fromStream(stream).catch(err => {

                        console.log('err', err);

                        callback(true, { errCode: 'INVALID_FILE_FORMAT' });

                        return;

                    });

                    if (attch.lat && attch.lng) {

                        console.log(attch.lat, attch.lng)

                    }

                    else {

                        console.log(attch.lat, attch.lng, "else")

                        attch.lat = null

                        attch.lng = null

                    }

                    if (file_typ != undefined) {

                        if (attch.fl_type == file_typ.mime) {



                            attachmentOptions.push({

                                "tckt_id": attch.tckt_id,

                                "stg_id": attch.stg_id,

                                "atcht_url_tx": i, fl_nm: imgNm,

                                "usr_id": attch.sndr_id,

                                "fl_type": fle_type_id,

                                "sndr_id": attch.sndr_id,

                                "clnt_id": attch.clnt_id,

                                "tnt_id": attch.tnt_id,

                                "crte_usr_type_id": attch.crte_usr_type_id,

                                "dcmnt_in": dcmnt_in,

                                "dcmnt_url_tx": i,

                                "dcmnt_nm": imgNm,

                                "dcmnt_type_id": dcmnt_type_id,

                                "lat": attch.lat,

                                "lng": attch.lng



                            })

                            count++;

                            if (count == attchArr.length) {

                                callback(false, attachmentOptions);

                            }

                        }

                        else {

                            callback(true, { errCode: 'INVALID_FILE_FORMAT' })

                        }

                    }

                    else {

                        attachmentOptions.push(

                            {

                                "tckt_id": attch.tckt_id,

                                "stg_id": attch.stg_id,

                                "atcht_url_tx": i, fl_nm: imgNm,

                                "usr_id": attch.sndr_id,

                                "fl_type": fle_type_id,

                                "sndr_id": attch.sndr_id,

                                "clnt_id": attch.clnt_id,

                                "tnt_id": attch.tnt_id,

                                "crte_usr_type_id": attch.crte_usr_type_id,

                                "dcmnt_in": dcmnt_in,

                                "dcmnt_url_tx": i,

                                "dcmnt_nm": imgNm,

                                "dcmnt_type_id": dcmnt_type_id

                            })

                        count++;

                        if (count == attchArr.length) {

                            callback(false, attachmentOptions);

                        }

                    }

                }

            }

            else {

                callback(true, { errCode: 'INVALID_FILE_FORMAT' })

                return

            }

        }

        else {
            console.log('els INVALID_FILE_FORMATe');
            callback(true, { errCode: 'INVALID_FILE_FORMAT' })

            return

        }

    });

}
