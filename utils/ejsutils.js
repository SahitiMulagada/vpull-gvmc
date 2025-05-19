// var pdf = require('html-pdf-node');
const puppeteer = require('puppeteer');
const fs = require('fs');
var ejs = require('ejs');
var attachmentUtils = require(appRoot + '/utils/attachment.utils');
var pdf = require('html-pdf');

var options = {
    format: 'A4',
    landscape: false,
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


// exports.convertejstopdf = (ejs_fldr, data, pdf_res) => {
//     console.log(ejs_fldr, "ejs_fldrejs_fldrejs_fldr")
//     ejs_fil_pth = `pages/documents/${ejs_fldr}.ejs`;
//     console.log(ejs_fil_pth, "8888")
//     console.log("render ejs file", data)
//     ejs.renderFile(`${appRoot}/server/${ejs_fil_pth}`, { data: data }, {}, function (err, str) {
//         if (err) {
//             console.log("err")
//             console.log(err);
//             // file_upld_clbk(true, { errCode: 'FAILED TO READ TEMP EJS FILE' });
//             console.log('FAILED TO READ TEMP EJS FILE')
//         } else {
//             let lndScpMd = str.match(/landscape/g);
//             if (lndScpMd && lndScpMd.length) {
//                 options["landscape"] = true;
//                 options["height"] = "8.5in";
//                 options["width"] = "14.25in";
//                 console.log("landscape ------------------")
//             }


//             pdf.generatePdf({ content: str }, options).then(pdfBuffer => {
//                 if (pdfBuffer) {
//                     const { Duplex } = require('stream'); // Native Node Module 

//                     function bufferToStream(myBuffer) {
//                         let tmp = new Duplex();
//                         tmp.push(myBuffer);
//                         tmp.push(null);
//                         return tmp;
//                     }

//                     let stream = bufferToStream(pdfBuffer);
//                     writeFileToLocalMchne('stream', stream);
//                 } else {
//                     file_upld_clbk(true, { errCode: 'CONVERT_FAILED_EJST_TO_PDF' });
//                 }
//             })

//         }
//     })
//     async function writeFileToLocalMchne(file_cntnt_type, file_cntnt_data) {
//         if (file_cntnt_type == 'base64') {
//             fs.writeFile(`docs/EJSDOCS`, file_cntnt_data, 'base64', function (err) {
//                 console.log(err);
//                 if (err) {
//                     file_upld_clbk(true, { errCode: 'FAILED TO UPLOAD FILE' })

//                 }
//                 else {
//                     var lcl_pth = `${fldrpath}/${imgNm}`;
//                     var srvr_pth = `${appCnfg.app.host_url}${upld_fldrpath}/${imgNm}`;
//                     filecheck(lcl_pth, srvr_pth);
//                 }
//             });
//         }
//         else if (file_cntnt_type == 'stream') {
//             console.log("STREAM DATAA ______________________________________")
//             let stream = file_cntnt_data;
//             let file_nm = `${ejs_fldr}_${Date.now()}.pdf`;
//             // console.log(stream, file_nm)
//             await stream.pipe(fs.createWriteStream(`${appRoot}/server/docs/EJSDOCS/${file_nm}`))

//             console.log("STREAMMMMMMMMMMMM FIMSHHHHHHHH")
//             var lcl_pth = `docs/EJSDOCS/${file_nm}`;
//             var srvr_pth = `${appRoot}/server/docs/EJSDOCS/${file_nm}`;
//             console.log(lcl_pth, "lcl_pth", srvr_pth, "srvr_pth", "xxxxxxxxxxx");
//             pdf_res(false, lcl_pth)



//         }
//         else if (file_cntnt_type == 'buffer') {
//             const { Duplex } = require('stream'); // Native Node Module 

//             function bufferToStream(myBuffer) {
//                 let tmp = new Duplex();
//                 tmp.push(myBuffer);
//                 tmp.push(null);
//                 return tmp;
//             }

//             let stream = bufferToStream(file_cntnt_data);
//             let file_nm = `${usr_upld_fl_nm}_${Date.now()}.pdf`;
//             await stream.pipe(fs.createWriteStream(`${fldrpath}/${file_nm}`))

//             var lcl_pth = `${fldrpath}/${file_nm}`;
//             var srvr_pth = `${appCnfg.app.host_url}${upld_fldrpath}/${file_nm}`;
//             filecheck(lcl_pth, srvr_pth);
//         }

//     }


// }


async function convertHTMLToPDF(htmlContent, outputPDFPath) {
    let landscape = false;
    let format = 'A4';
    // console.log(htmlContent)
    let lndScpMd = htmlContent.match(/landscape/g);
    if (lndScpMd && lndScpMd.length) {
        landscape = true;
    }

    // const browser = await puppeteer.launch({ headless: true, waitForInitialPage: false, PUPPETEER_DISABLE_HEADLESS_WARNING: true });
    // const page = await browser.newPage();
    // await page.goto('about:blank')
    // await page.setContent(htmlContent, { waitUntil: 'networkidle0' });
    // await page.evaluate(() => matchMedia('screen').matches);

    const browser = await puppeteer.launch({ headless: true, PUPPETEER_DISABLE_HEADLESS_WARNING: true, args: ['--no-sandbox', '--disable-setuid-sandbox', '--PUPPETEER_DISABLE_HEADLESS_WARNING'] });
    const page = await browser.newPage();
    await page.setContent(htmlContent, { waitUntil: 'networkidle0' });
    await page.evaluate(() => matchMedia('screen').matches);

    // Downlaod the PDF
    const pdf = await page.pdf({
        landscape: landscape,
        path: outputPDFPath,
        margin: { top: '2px', right: '2px', bottom: '70px', left: '2px' },
        printBackground: true,
        preferCSSPageSize: true,
        format: format,
        footerTemplate: `
                <div style="width: 100%; font-size: 12px; height: 50px; color:black; -webkit-print-color-adjust: exact; padding: 20px 50px; box-sizing: border-box; border-top: 1px solid #fff;">
                    <div style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
                        <div><span class="date"></span></div>
                        <div><span class="pageNumber"></span>/<span class="totalPages"></span></div>
                    </div>
                </div>`,
        headerTemplate: `<div style="background-color: #021b6e; height: 20px; width: 100%;"></div>`

    });
    console.log(outputPDFPath)
    await browser.close();
}


exports.convertejstopdf = async (ejs_fldr, ejs_rndr_data, pdf_clbk_res) => {
    console.log(ejs_fldr, "ejs_fldrejs_fldrejs_fldr");
    console.log(ejs_rndr_data, "88888888888")
    const ejs_fil_pth = `pages/documents/${ejs_fldr}.ejs`;
    // return;
    try {
        const file_nm = `${ejs_fldr}_${Date.now()}.pdf`;
        const filePath = `${appRoot}/server/docs/EJSDOCS/${file_nm}`;
        const rtrnPath = `/docs/EJSDOCS/${file_nm}`;
        ejs.renderFile(`${appRoot}/server/${ejs_fil_pth}`, { data: ejs_rndr_data }, {}, function (err, str) {
            if (err) {
                calbk(true, { err: err, err_rsn: "FAILED TO READ TEMP EJS FILE" })
            } else {
                convertHTMLToPDF(str, filePath).then((pdf_res) => {
                    console.log(pdf_res, "aaaapdf_respdf_respdf_respdf_res")
                    var fld = {
                        fl_nm: file_nm,
                        filePath: rtrnPath
                    }
                    pdf_clbk_res(false, fld);
                }).catch((pdf_err) => {
                    console.log(pdf_err);
                    pdf_clbk_res(true, { errCode: "FAILED TO CONVERT EJS FILE TO PDF" });
                })

            }
        })
        // EJS Rendering
        // const html = await ejs.renderFile(`${appRoot}/server/${ejs_fil_pth}`, { data });
        // console.log("EJS file rendered successfully!");

        // Puppeteer browser launch and page creation
        // const browser = await puppeteer.launch({ headless: true, PUPPETEER_DISABLE_HEADLESS_WARNING: true, args: ['--no-sandbox', '--disable-setuid-sandbox', '--PUPPETEER_DISABLE_HEADLESS_WARNING'] });
        // const page = await browser.newPage();
        // await page.setContent(htmlContent, { waitUntil: 'networkidle0' });
        // await page.evaluate(() => matchMedia('screen').matches);

        // Define PDF options, including the file path (Puppeteer will save the file)
        // const file_nm = `${ejs_fldr}_${Date.now()}.pdf`;
        // const filePath = `${appRoot}/server/docs/EJSDOCS/${file_nm}`;

        // console.log(filePath, "filePathfilePathfilePathfilePathfilePath")
        // let options = {
        //     path: filePath,  // Puppeteer will save the PDF at this path
        //     landscape: html.includes("landscape"),
        //     margin: { top: '2px', right: '2px', bottom: '70px', left: '2px' },
        //     printBackground: true,
        //     preferCSSPageSize: true,
        //     format: 'A4',
        //     displayHeaderFooter: true,
        //     footerTemplate: `
        //         <div style="width: 100%; font-size: 12px; height: 50px; color:black; -webkit-print-color-adjust: exact; padding: 20px 50px; box-sizing: border-box; border-top: 1px solid #fff;">
        //             <div style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
        //                 <div><span class="date"></span></div>
        //                 <div><span class="pageNumber"></span>/<span class="totalPages"></span></div>
        //             </div>
        //         </div>`,
        //     headerTemplate: `<div style="background-color: #021b6e; height: 20px; width: 100%;"></div>`
        // };

        // const pdf = await page.pdf({
        //     landscape: false,
        //     path: outputPDFPath,
        //     margin: { top: '2px', right: '2px', bottom: '2px', left: '2px' },
        //     printBackground: true,
        //     preferCSSPageSize: true,
        //     format: format,
        // });
        // console.log(outputPDFPath)
        // await browser.close();

        // // Generate PDF
        // await page.pdf(options);
        // console.log("PDF generated successfully and saved at:", filePath);

        // // Close Puppeteer
        // await browser.close();
        // var fld = {
        //     fl_nm: file_nm,
        //     filePath: rtrnPath
        // }
        // pdf_res(false, fld);  // Send the saved file path back as the response
    } catch (err) {
        console.error('Error rendering EJS or generating PDF:', err);  // Log the actual error details
        pdf_res(true, { errCode: 'FAILED_TO_GENERATE_PDF', error: err.message });
    }
};




/**************************************************************************************
* Controller     :convertEJSPDFStreamCtrl
* Parameters     : Pdf Stream Data
* Description    : To Add Attachments
*initiate by Veera nageswararao
12/12/2022
***************************************************************************************/
convertEJSPDFStreamCtrl = async (ejs_fldr, ejs_rndr_data, pdf_clbk_res) => {
    const ejs_fil_pth = ejs_fldr?.tmple_pth_tx;
    const fileName = `${ejs_fldr?.tmple_nm}_${Date.now()}`;
    ejs.renderFile(`${appRoot}/${ejs_fil_pth}`, { data: ejs_rndr_data }, {}, function (ejs_err, ejs_cntnt) {
        // ejs.renderFile(appRoot + `${pathCon}`, { tbl_res: results }, {}, function (ejs_err, ejs_cntnt) {
        if (ejs_err) {
            console.error(ejs_err);
            pdf_clbk_res(true, { errCode: "FAILED TO CONVERT EJS FILE TO PDF" });
        }
        else {
            options = {
                format: 'A4',
                orientation: "portrait",
                "height": "14.25in",
                "width": "8.5in",
                "header": {
                    "height": "1mm"
                },
                "border": {
                    "left": "1cm",
                    "right": "1cm",
                    "top": "1cm",
                    "bottom": "1cm"
                },
                "footer": {
                    "height": "8mm",
                    "contents": {
                        default: `<div style="text-align:right; font-size:10px;">Date&Time : ${new Date().toLocaleString()}</div>`
                    }
                },
                "timeout": 50000
            }

            console.log("ILOVEINDIA EJS CONTENT", ejs_cntnt);
            try {

                pdf.create(ejs_cntnt, options).toStream(function (err, stream) {

                    console.log(err, "ILOVEINDIA", stream);
                    try {
                        if (err) {
                            pdf_clbk_res(true, { errCode: "FAILED TO CONVERT EJS FILE TO PDF" });
                            console.error('PDF Creation Failed-----------jhjj-------------------------', err);
                            // return df.formatErrorRes(res, error, cntxtDtls, fnm, {})
                        }
                        else {
                            // filePath: rtrnPath

                            attachmentUtils.uploadsPdfStreamsToS3(stream, fileName, (err, url_resp) => {
                                if (err) {
                                    pdf_clbk_res(true, { errCode: "FAILED TO UPLOAD PDF TO S3" });
                                }
                                if (!err && url_resp) {
                                    console.log(url_resp, "ILOVEINDIA");
                                    var fld = {
                                        fl_nm: fileName,
                                        filePath: url_resp
                                    }
                                    pdf_clbk_res(false, fld);
                                }
                            });
                        }
                    } catch (e) {
                        console.log(e, "ILOVEINDIA");
                        pdf_clbk_res(true, { errCode: "FAILED TO CONVERT EJS FILE TO PDF" });
                    }
                })

            } catch (e) {
                console.log(e, "ILOVEINDIA");
                pdf_clbk_res(true, { errCode: "FAILED TO CONVERT EJS FILE TO PDF" });
            }
        }

    })
}

exports.convertEJSPDFStreamCtrl = convertEJSPDFStreamCtrl;