var nconf 	     =  require('nconf')
	  fs           =  require('fs'),
    path         =  require('path');
var log = require(appRoot + '/utils/logmessages');


  // add multiple files, hierarchically. notice the unique key for each file
  var loadConfigFiles = function(){
    try{
      nconf.file('app',appRoot + '/config/app.config.json');
      nconf.file('ds-services', appRoot + '/config/ds-services.config.json');
      nconf.file('ds-utils', appRoot + '/config/ds-utils.config.json');
      nconf.file('passport', appRoot + '/config/passport.config.js');
    }catch(e){
      console.error("Unable to Loan the configuration file");
      console.error(e)
    }

  }


  
/*****************************************************************************
* Function 		  : getSettings
* Description   : get all the settings
* Arguments		  : callback function
******************************************************************************/
exports.getSettings = function(callback) {
  loadConfigFiles();
  var t_settings= { "app": nconf.get('app'),
					          "dsServices":nconf.get('ds-services'),
					          "dsUtils":nconf.get('ds_utils'),
				            "def":nconf.get('def')}	 

   return t_settings;
};


