const axios = require('axios');
const token = process.env.WHATSAPP_WATI_TOKEN
const whasapp_base_url = 'https://live-mt-server.wati.io/306700'
// import FormData from 'form-data';
var FormData = require('form-data');

sendTmplteMessage = function (tmplte, fwd_ph, param_data, callback) {
  console.log("***********************************************")
 
  let data = JSON.stringify({
    "parameters": param_data,
    "template_name": tmplte,
    "broadcast_name": tmplte,
  });


  const url = `${whasapp_base_url}/api/v1/sendTemplateMessage?whatsappNumber=91${fwd_ph}`;
  const options = {
    method: 'POST',
    headers: {
      'content-type': 'application/json-patch+json',
      Authorization:  token
    },
    body: data
  };

  fetch(url, options)
    .then(res => res.json())
    .then(json => {
      console.log(json);
      if(json && json['contact'] && json['contact']['contactStatus'] == "VALID")
      {
        callback(false,  json);
      }
      else{
        callback(true,  json);
      }
    })
    .catch(err => {
      console.error(err);
      callback(true, err);
    });


}

async function downloadFile(url, destination) {
  const response = await axios({
    method: 'GET',
    url: url,
    responseType: 'stream'
  });

  const writer = fs.createWriteStream(destination);

  response.data.pipe(writer);

  return new Promise((resolve, reject) => {
    writer.on('finish', resolve);
    writer.on('error', reject);
  });
}

sendFileMessage = async function (fwd_ph, param_data, callback) {
  console.log("In sendFileMessage")

  try {
    // await form.append('file', fs.readFileSync('server/docs/ELECTION_APP_PDF/ELCTN_APP_1710572829104.pdf'), 'test123123.pdf');
    // form.append('my_field', 'my value');
    // form.append('my_buffer', new Buffer(10));
    const form = new FormData();

    const destinationFilePath = 'DS_LOCAL_WHATSAPP.pdf'; // Destination file path where the downloaded file will be saved
    if (param_data['fle_nm'] === undefined || param_data['fle_nm'] == null) {
      callback(true, "File name not provided")
    } else {
      console.log("sending file--->" + param_data['fle_nm'])
      if (param_data['fle_nm'].includes("amazonaws.com")) {
        console.log("sending AWS file")
        await downloadFile(param_data['fle_nm'], destinationFilePath);
        form.append('file', fs.createReadStream(destinationFilePath));

      } else {
        form.append('file', fs.createReadStream(param_data['fle_nm']));

      }

      const response = await axios.post(
        whasapp_base_url + '/api/v1/sendSessionFile/91' + fwd_ph,
        form,
        {
          params: {
            'caption': param_data.caption
          },
          headers: {
            ...form.getHeaders(),
            'accept': '*/*',
            'Authorization': token,
            'Content-Type': 'multipart/form-data'
          }
        }
      );

      if (response['status'] == 200) {
        callback(false, response)
      } else {
        callback(true, "WHATSAPP Non 200 response");
        console.log(response)
      }

    }

    //form.append('file', fs.createReadStream('https://wetrackon.s3.ap-southeast-1.amazonaws.com/image_upload/171066341663717106570157771710586397077ELCTN_APP_1710310739377%20%282%29%20%281%29.pdf'));


  } catch (e) {
    console.log(e);
    callback(true, e)
  }

}

//  console.log("Before calling sendFileMessage");
//   let wapp_data ={ caption:'Complaint Summary form'
//       ,fle_nm:'https://wetrackon.s3.ap-southeast-1.amazonaws.com/image_upload/171066341663717106570157771710586397077ELCTN_APP_1710310739377%20%282%29%20%281%29.pdf'
//   }
// sendFileMessage('7999999571',wapp_data,(err,data)=>{
//   console.log("In call back for sendFileMessage")
// })

// axios.request(config)
// .then((response) => {
//   console.log(JSON.stringify(response.data));
//   callback(false,JSON.stringify(response.data))
// })
// .catch((error) => {
//   console.log(error);
//   callback(true,error)

// });

exports.sendFileMessage = sendFileMessage;
exports.sendTmplteMessage = sendTmplteMessage;

// sendTmplteMessage('tmplte_fwd_msg_eng','8688443192',[
//   {"name": "name","value": "hema (EDT)"},
//   {"name": "url","value": "https://easypoll.dreamstep.in/docs/public/election_cmplnt.html?id=1000021"},
//   {"name": "cl_nm","value": "hemalatha"},
//   {"name": "cl_ph","value": "7386458852"},
//   {"name": "cl_id", "value": "2000006"},
//   { "name": "gr_eml_tx", "value": "wgcv.2024elections@gmail.com"},
//   { "name": "dstrt_nm", "value": "WEST GODAVARI"}
// ],(err,data)=>{

// })


// sendTmplteMessage('bc_corporation_vendor_confirmation_link','7999999571',[
//   {"name": "firm_nm","value": "Krishna Industries"},
//   {"name": "ln_nm","value": "4 wheeler car loan"},
//   {"name": "ln_nu","value": "78445"},
//   {"name": "ln_at","value": "754121"},
//   {"name": "aplcnt_nm", "value": "Krishna"},
//   {"name": "cnfrmn_url", "value": "https://apbccfcuat.dreamstep.in/vendor/confrimation/link?=4774574457414"}
// ],(err,data)=>{
//   console.log("WHTSP RES", data)
//   console.log(err)
// })

// sendTmplteMessage('tmplte_ctsn01_msg_eng','7999999571',[
//   {"name": "smry_url","value": "https://easypoll.dreamstep.in/docs/public/election_cmplnt.html?id=1000021"},
//   {"name": "cl_nm","value": "hemalatha"},
//   {"name": "cl_id", "value": "2000006"},
//   { "name": "dstrt_nm", "value": "WEST GODAVARI"}
// ],(err,data)=>{
//   console.log(err)
// })


var sendWhtspFldMsgsToForwardUsrs = () => {

  let db_rc = {
    "RECORDS": [

    ]
  }

  db_rc.RECORDS.filter((k) => {
    let wapp_data = [
      { "name": "name", "value": k.frwrd_usr_nm },
      { "name": "url", "value": k.wb_lnk },
      { "name": "cl_nm", "value": k.cl_nm },
      { "name": "cl_ph", "value": k.cl_ph },
      { "name": "cl_id", "value": k.cmplnt_id },
      { "name": "gr_eml_tx", "value": k.elctn_eml_tx },
      { "name": "dstrt_nm", "value": k.dstrct_nm }
    ];

    console.log("INIT---")
    let wp_mble_ph = k.frw_usr_mble_ph;
    sendTmplteMessage('tmplte_fwd_msg_eng', wp_mble_ph, wapp_data, (err, wtp_res) => {
      console.log(wtp_res)
    })
  })

}

// sendWhtspFldMsgsToForwardUsrs()

