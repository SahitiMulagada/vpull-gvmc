const puppeteer = require('puppeteer');
let ejs = require('ejs');
const fs = require('fs');
let rnrDate = new Date();

var writeEJSPDFRndrLog = function (msg) {
    let lg_fl = `${appRoot}/server/docs/EJS_RENDER_LOG`;
    let fl_nm = '';
    let prst_dt = new Date();
    if (`${rnrDate.getDate()}-${rnrDate.getMonth()}-${rnrDate.getFullYear()}` == `${prst_dt.getDate()}-${prst_dt.getMonth()}-${prst_dt.getFullYear()}`) {
        fl_nm = `LOG_${rnrDate.getDate()}_${rnrDate.getMonth()}_${rnrDate.getFullYear()}.txt`;
    }
    else {
        rnrDate = new Date();
        fl_nm = `LOG_${rnrDate.getDate()}_${rnrDate.getMonth()}_${rnrDate.getFullYear()}.txt`;
    }

    checkFileExist(lg_fl, (pth_exst, pth) => {
        if (pth_exst) {
            fs.appendFile(`${lg_fl}/${fl_nm}`, `${msg}\n`, () => {

            })
        }
        else {
            createDirectory(lg_fl, (res) => {
                fs.appendFile(`${lg_fl}/${fl_nm}`, `${msg}\n`, () => {

                })
            });
        }
    })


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
    // console.log(filepth)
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

async function convertHTMLToPDF(htmlContent, outputPDFPath) {
    let landscape = false;
    let format = 'A4';
    // console.log(htmlContent)
    // writeEJSPDFRndrLog(htmlContent)
    let lndScpMd = htmlContent.match(/landscape/g);
    if (lndScpMd && lndScpMd.length) {
        landscape = true;
    }

    const browser = await puppeteer.launch({ headless: true, PUPPETEER_DISABLE_HEADLESS_WARNING: true, args: ['--no-sandbox', '--disable-setuid-sandbox', '--PUPPETEER_DISABLE_HEADLESS_WARNING'] });
    const page = await browser.newPage();
    await page.setContent(htmlContent, { waitUntil: 'networkidle0' });
    await page.evaluate(() => matchMedia('screen').matches);

    // Downlaod the PDF
    const pdf = await page.pdf({
        landscape: landscape,
        path: outputPDFPath,
        margin: { top: '2px', right: '2px', bottom: '2px', left: '2px' },
        printBackground: true,
        preferCSSPageSize: true,
        format: format,
    });
    console.log(outputPDFPath)
    await browser.close();
}

// async function convertHTMLToPDF(htmlContent, outputPDFPath) {
//     let landscape = false;
//     let format = 'A4';
//     // console.log(htmlContent)
//     // writeEJSPDFRndrLog(htmlContent)
//     let lndScpMd = htmlContent.match(/landscape/g);
//     if (lndScpMd && lndScpMd.length) {
//         landscape = true;
//     }

//     const browser = await puppeteer.launch({ headless: true, PUPPETEER_DISABLE_HEADLESS_WARNING: true, args: ['--no-sandbox', '--disable-setuid-sandbox', '--PUPPETEER_DISABLE_HEADLESS_WARNING'] });
//     const page = await browser.newPage();
//     await page.setContent(htmlContent, { waitUntil: 'networkidle0' });
//     await page.evaluate(() => matchMedia('screen').matches);

//     // Downlaod the PDF
//     const pdf = await page.pdf({
//         landscape: landscape,
//         path: outputPDFPath,
//         displayHeaderFooter: true,
//         // headerTemplate: `<div id="header-template" style="font-size:10px !important; color:#808080; padding-left:10px">
//         // <span class="date"></span><span class="title"></span><span class="pageNumber"></span>/
//         // <span class="totalPages"></span></div>`,
//         // footerTemplate: `<div id="header-template" style="font-size:10px !important; color:#808080; padding-left:10px">
//         // <span class="date"></span><span class="title"></span><span class="pageNumber"></span>/
//         // <span class="totalPages"></span></div>`,
//         // margin: { top: '10px',
//         // bottom: '10px',
//         // right: '10px',
//         // left: '10px', },
//         printBackground: true,
//         preferCSSPageSize: true,
//         format: format,
//     });
//     console.log(outputPDFPath)
//     await browser.close();
// }


var exprtEJSPDF = (ejs_fil_pth, ejs_rndr_data, calbk) => {
    try{
        console.log(`Renderring file ${appRoot}/server/${ejs_fil_pth}`)
        ejs.renderFile(`${appRoot}/server/${ejs_fil_pth}`, { data: ejs_rndr_data }, {}, function (err, str) {
            if (err) {
                calbk(true, { err: err, err_rsn: "FAILED TO READ TEMP EJS FILE" })
            } else {
                let file_nm = `ELCTN_APP_${Date.now()}.pdf`;
                let outpt_fldr_pth = `${appRoot}/server/docs/ELECTION_APP_PDF`;
                let pptr_fl_pth = `${outpt_fldr_pth}/${file_nm}`;
                let srv_dwn_ld_pth = `docs/ELECTION_APP_PDF/${file_nm}`;
                checkFileExist(outpt_fldr_pth, (pth_exst, pth) => {
                    if (pth_exst) {
                        convertHTMLToPDF(str, pptr_fl_pth).then((pdf_res) => {
                            calbk(false, srv_dwn_ld_pth)
                        }).catch((pdf_err) => {
                            console.log(pdf_err)
                            calbk(true, { err: err, err_rsn: "FAILED TO CONVERT EJS FILE TO PDF" })
                        })
    
                    }
                    else {
                        createDirectory(outpt_fldr_pth, () => {
                            convertHTMLToPDF(str, pptr_fl_pth).then((pdf_res) => {
                                calbk(false, srv_dwn_ld_pth)
                            }).catch((pdf_err) => {
                                console.log(pdf_err)
                                calbk(true, { err: err, err_rsn: "FAILED TO CONVERT EJS FILE TO PDF" })
                            })
                        });
                    }
                })
    
            }
        })
    }catch(e){
        console.log(e)
    }

}

exports.exprtEJSPDF = exprtEJSPDF;