var pdf = require('html-pdf');
var attchMntUtls = require('../utils/attachment.utils');
var templatesMdl = require('../server/api/modules/admin/models/templatesMdl');
var moment = require('moment');

const options = {
    format: 'A4',
    orientation: "portrait",
    "header": {
        "height": "0mm",
        "contents": {
            default: ``
        }
    },
    "border": {
        "top": "0mm",
        "right": "2mm",
        "bottom": "0mm",
        "left": "2mm"
    },
    "footer": {
        "height": "0mm",
        "contents": {
            default: `<div style="text-align:right; font-size:8px;">Date&Time : ${new Date().toLocaleString()}</div>`
        }
    },
    "timeout": 50000
}; 

var getUserDetails = (ctx, usr_dtls_clbk) => {

    templatesMdl.getUserDeatilsMdl(ctx.meta.usr_id).then((result) => {
        if (result && result.length > 0) {
            usr_dtls_clbk(result[0]);
        }
        else {
            usr_dtls_clbk(null);
        }
    }).catch((error) => {
        usr_dtls_clbk(null);
    });
}

var replaceVariables = (key, vale, ctx, vrbl_clbk) => {
    var_val = vale;
    // System Variables
    switch (key) {
        case key == "$$CURRENT_DATE$$":
            var_val = moment(new Date()).format("DD/MM/YYYY");
            vrbl_clbk(var_val);
            break;
        case key == "$$CURRENT_TIMESTAMP$$":
            var_val = moment(new Date()).format("DD/MM/YYYY HH:mm:ss a");
            vrbl_clbk(var_val);
            break;
        case key == "$$CURRENT_MONTH$$":
            var_val = moment(new Date()).format("MM");
            vrbl_clbk(var_val);
            break;
        case key == "$$CURRENT_YEAR$$":
            var_val = moment(new Date()).format("YYYY");
            vrbl_clbk(var_val);
            break;
        case key == "$$CURRENT_DAY$$":
            var_val = moment(new Date()).format("DD");
            vrbl_clbk(var_val);
            break;
        case key == "$$CURRENT_LOGIN_USER_SIGN$$":
            getUserDetails(ctx, (usr_dtls) => {
                if (usr_dtls) {
                    var_val = `<img style="width: 25%; height: 25%; float: left;" src="${usr_dtls['sgntr_url_tx']}">`;
                }
                vrbl_clbk(var_val);
            });
            break;
        default:
            var_val = vale;
            vrbl_clbk(var_val);
            break;
    }
}

var prepareHTML = (html, json, ctx) => {
    if (json && json.length > 0) {
        json.filter((j) => {
            let keys = Object.keys(j);
            keys.filter((k) => {
                replaceVariables(k, j[k], ctx, (vrbl_res) => {
                    html = html.split(k).join(vrbl_res);
                });
            });
        });
    }
    return html;
}

exports.pdfMake = (html, json, fle_nm, ctx, data ,clbk) => {
    pdf.create(prepareHTML(html, json, ctx), options).toStream(function (err, stream) {
        if (err) {
            console.log(err)
            clbk(true, err)
        }
        if (stream) {
            attchMntUtls.uploadPDF(stream, 'dswms', fle_nm, (err, imgUrl) => {
                if (err) {
                    console.log(err)
                    clbk(true, err)
                }
                else {
                    console.log(imgUrl)
                    clbk(false, imgUrl['Location'])
                }
            })
        }
    });
}


exports.pdfTemplateExport = (tmplt_id, json, ctx,data, clbk) => {
    templatesMdl.getTemplateEditorSampleFormatLstMdl({ tmple_id: tmplt_id }, null).then((result) => {
        if (result && result.length > 0) {
            let tmpl_dtls = result[0];
            let html = `${tmpl_dtls['tmple_hdr_tx'] || ''}${tmpl_dtls['tmple_bdy_tx'] || ''}${tmpl_dtls['tmple_ftr_tx'] || ''}`;
            let file_nm = `${data.dcmnt_nm}`;
            exports.pdfMake(html, json, file_nm, ctx,data, (pdf_err, pdf_res) => {
                if (pdf_err) {
                    clbk(true, "failed to create pdf.");
                }
                else {
                    clbk(false, pdf_res);
                }
            })
        }
        else {
            clbk(true, "invalid template id.")
        }
    }).catch((error) => {
        clbk(true, "failed to get template or invalid template id.")
    });

}


// export pdf file to aws server
exports.exportPDFToAWS = (pdf_cnt, file_nm, callback) => {
    pdf.create(pdf_cnt, options).toStream(function (err, stream) {
        if (err) {
            callback(err, [])
            console.log(err)
        }
        if (stream) {
            attchMntUtls.uploadPDF(stream, 'dswms', file_nm, (err, imgUrl) => {
                console.log("success")
                if (err) {
                    callback(err, null);
                }
                else {
                    // console.log(imgUrl)
                    callback(false, imgUrl['Location'])
                }

            })
        }
    })
}