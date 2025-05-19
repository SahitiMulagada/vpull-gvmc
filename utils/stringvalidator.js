var _ = require('lodash');
var sqldb = require(appRoot + '/config/db.config');
 
var parseObject = (object) => {
    _.forIn(object, (val, key) => {
        if (val && typeof val == "string") {
            object[key] = val.replace("'", "''");
        }
        else if (val && typeof val == "object") {  
            object[key] = parseObject(val);
        }
        else if (val && Array.isArray(val)) {
            object[key] = parseArray(val);
        }
    })
    return object;
}
var sanitizeObject = (object,callback) => {
    var i=0;
    // console.log("Sanitizing the object")
    // console.log(JSON.stringify(object))
    _.forIn(object, (val, key) => {
        if (typeof val == "string" && val.trim()==="") {
            object[key] = null
            i++;
        }else
        if (val && typeof val == "string") {
            // console.log( "Beore object[key] "+object[key])

            // object[key]=object[key].replace(/\\n/g, "\\n")
            //                           .replace(/\\'/g, "\\'")
            //                           .replace(/\\"/g, '\\"')
            //                           .replace(/\\&/g, "\\&")
            //                           .replace(/\\r/g, "\\r")
            //                           .replace(/\\t/g, "\\t")
            //                           .replace(/\\b/g, "\\b")
            //                           .replace(/\\f/g, "\\f");
            //                           object[key]="'"+ object[key]+"'"
            object[key] = sqldb.MySQLConPool.escape(object[key])
           // object[key] = object[key].substring(1,object[key].length-1)

            i++;
        }
        else if (val && typeof val == "object") { 
              if(val.length==0) i++
              else
              sanitizeObject(val,(ret)=>{
                object[key]=ret;
                i++;
              });
        }
        else if (val && Array.isArray(val)) {
            sanitizeObject(val,(ret)=>{
                object[key]=ret;
                i++;
              });
        }else{
            i++;
        }
        
        // console.log()
        // console.log(i)
        if(i==(Object.keys(object).length)){
            callback(object);
        }
    })
    
}
exports.sanitizeObject =sanitizeObject;

var parseArray = (data) => {
    data.filter((k) => {
        _.forIn(k, (val, key) => {
            if (val && typeof val == "string") {
                k[key] = val.replace("'", "''");
            } else if (val && typeof val == "object") {
                object[key] = parseObject(val);
            }
            else if (val && Array.isArray(val)) {
                object[key] = parseArray(val);
            }
        })
    })
    return data
}

exports.qryString = function (data) {
    
    if (typeof data == 'object' && data) {
        return parseObject(data);
    }
    else if (Array.isArray(data)) {
        if (data && data.length > 0) {
           return parseArray(data)
        }
    }
    else {
        return data
    }

};


