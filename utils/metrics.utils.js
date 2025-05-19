var fs = require('fs');
var _ = require('lodash');

ds_fs_stats_temp={"0":0,"1":0,"2":0,"3":0,"4":0,"5":0,"6":0,"7":0,"8":0,"9":0,"10":0,"11":0,"12":0,"13":0,"14":0,"15":0,"16":0,"17":0,"18":0,"19":0,"20":0,"21":0,"22":0,"23":0}
ds_stats={};
ds_metrics=[];
ds_metric_dt=[];
ds_call_stats=[[]];
ds_req_url_stats={};
exports.init_stats = function(){
    // var now = new Date();
    // dt_in_format=now.getDay()+"-"+now.getMonth()+"-"+now.getFullYear();
    //if(ds_call_stats[dt_in_format] === undefined ) ds_call_stats[dt_in_format]=[]
    for(var k=1;k<25;k++) {
      ds_call_stats[k]=[]
      for(var i=1;i<61;i++) ds_call_stats[k][i]=0
    }
  }
  
  // console.log(ds_call_stats)
exports.print_hourly_stats = function (audit_dir,app_name){
    if (!fs.existsSync(audit_dir)){
        fs.mkdirSync(audit_dir);
    }
    var now = new Date();
    var hourly_logfile_name = audit_dir+'/hourly_stats_'+process.pid+"_"+app_name+"_" + now.getFullYear() + "_"+ now.getMonth() + "_" + now.getDay() +'_'+now.getHours()+'.txt'
   
    print_stats_string=""
    print_stats_string_html="<head></head><body><ul>"
    ejs_data_json=[]
    for(var k=1;k<25;k++) {
        hr_json={"hr":k,"mn_data":[]}
      print_stats_string_html+="<li><b>"+(("00"+k).slice(-2))+"</b>    "
      print_stats_string+="\n "+(("00"+k).slice(-2))
      for(var i=1;i<61;i++) {
        hr_json.mn_data.push({"mt":i,"ct":ds_call_stats[k][parseInt(i)]})
          print_stats_string_html=print_stats_string_html+"|"+((ds_call_stats[k][parseInt(i)]<=99) ? (("00"+ds_call_stats[k][parseInt(i)]).slice(-2)) : ds_call_stats[k][parseInt(i)])
          print_stats_string=print_stats_string+"|"+ds_call_stats[k][parseInt(i)] 
      }
      ejs_data_json.push(hr_json);
      print_stats_string_html+="</li>"
    }
    print_stats_string_html+="</ul></body>"
  //  console.log(print_stats_string);

    fs.writeFile(hourly_logfile_name, print_stats_string, function (err) {
    });

    //console.log(process.pid)
    return ejs_data_json;
}
exports.print_url_stats = function (audit_dir,app_name){
    if (!fs.existsSync(audit_dir)){
        fs.mkdirSync(audit_dir);
    }
    var now = new Date();
    //var hourly_logfile_name = audit_dir+'/hourly_stats_'+process.pid+"_"+app_name+"_" + now.getFullYear() + "_"+ now.getMonth() + "_" + now.getDay() +'_'+now.getHours()+'.txt'
    var url_logfile_name = audit_dir+'/url_stats_'+process.pid+"_"+app_name+"_" + now.getFullYear() + "_"+ now.getMonth() + "_" + now.getDay() +'_'+now.getHours()+'.txt'

    ds_req_url_stats_html="<head></head><body><ul>"
    ejs_data_json=[]
    var i=1;
    _.forIn(ds_req_url_stats, (val, key) => {
        ds_req_url_stats_html=ds_req_url_stats_html+"<li><b>"+key+"</b>    "+val
        ejs_data_json.push({"id":i,"url":key ,"ct":val});
        i++;
    })

    ds_req_url_stats_html+="</ul></body>"
    //console.log(ds_req_url_stats);

    fs.writeFile(url_logfile_name, JSON.stringify(ds_req_url_stats), function (err) {
    });
    //console.log(process.pid)
    return ejs_data_json;
}
exports.inc_stats = function (url){
    const d = new Date();
    let hour = d.getHours();
    let minutes = d.getMinutes()+1;
    ds_call_stats[parseInt(hour)][parseInt(minutes)]++;

    // Increment URL stats
    if(ds_req_url_stats[url] === undefined) ds_req_url_stats[url]=1
    else ds_req_url_stats[url]++;
    //console.log(ds_req_url_stats)
}

exports.define = function(metric) {
    ds_metrics.push({id:ds_metrics.length+1,nm:metric,ts:Date()})
}

exports.print = function() {
    for (i=0;i<ds_metrics.length;i++){
        console.log(ds_metrics[i].nm)
    }
}

exports.print_data = function(metric) { 
    console.log(`Mertics data for :: ${metric}`)
    if(!(ds_metric_dt[metric] == undefined)){
        console.log("   DATE   | 01 | 02 | 03 | 04 | 05 | 06 | 07 | 08 | 09 | 10 | 11 | 12 | 13  | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 ")
        dt_print=""
        for (ky in ds_metric_dt[metric]){
            //process.stdout.write(ky)
            dt_print=ky
           // console.log(ds_metric_dt[metric][ky])
            for(ky2 in ds_metric_dt[metric][ky]){
                dt_print=dt_print+' | '+ds_metric_dt[metric][ky][ky2]
            }
            console.log(dt_print)
              //  process.stdout.write(ky2)
        }
    }
    
}
exports.incriment = function(metric) {
    var currentDate=new Date();
    var l_hr=currentDate.getHours();
    var dd=currentDate.getDate();
    var mm=currentDate.getMonth();
    var yy=currentDate.getFullYear();
    if(ds_metric_dt[metric]==undefined || ds_metric_dt[metric][dd+"-"+mm+"-"+yy]==undefined){
        ds_metric_dt[metric]=[]
        ds_metric_dt[metric][dd+"-"+mm+"-"+yy]=ds_fs_stats_temp;
        ds_metric_dt[metric][dd+"-"+mm+"-"+yy][l_hr+1]+=1
    }else {
        ds_metric_dt[metric][dd+"-"+mm+"-"+yy][l_hr+1]+=1
    }
   // console.log(ds_metric_dt); 
}
