var express = require('express');
var cors = require('cors');
var router = express.Router();
var cookieParser = require('cookie-parser');
var expressSession = require('express-session');
var MySQLStore = require('express-mysql-session')(expressSession);
var request = require('request');
var app = express();
const helmet = require("helmet");
var bodyParser = require('body-parser');
var multer = require('multer');
var upload = multer();
var https = require('https');
var fs = require('fs');
var compression = require('compression')
moment = require('moment');
path = require('path');
nconf = require('nconf');
expressValidator = require('express-validator');
util = require('util');
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, './server'))
const PORT = 4901;

appRoot = __dirname;
savedConsole = console;
var settings = require('./utils/settings.utils');
appSettings = settings.getSettings();
var auditRequest = require('./utils/audit.requests');
validate = require('./utils/validate.utils');
// var swachataTckt      = require('./recent_tickets.js')

var banner = require('./utils/banner');
var df = require(appRoot + '/utils/dflower.utils');
var cntxtDtls = df.getModuleMetaData(__dirname, __filename);
var log = require(appRoot + '/utils/logmessages');
var std = require(appRoot + '/utils/standardMessages');
var sqldb = require(appRoot + '/config/db.config');
var connection = sqldb.MySQLConPool;
var logDirectory = appRoot + '/' + appSettings.app.log_dir;
var sch = require(appRoot + '/utils/schedule.utils');
var sqlInjctUtl = require(appRoot + '/utils/stringvalidator')
// var metrics = require(appRoot + '/utils/metrics.utils.js');


// Update CORS configuration at the top of your nodeapp.js file
var corsOptions = {
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'x-access-token', 'Authorization']
};

app.use(cors(corsOptions));

var allowedDomains = ['http://localhost', 'http://localhost:4901', 'http://localhost:8100',
  'https://localhost', 'capacitor://localhost', 'http://localhost:4205',
  'http://localhost:3000', 'http://192.168.0.105:4901',];
// Make sure the OPTIONS method is handled properly for preflight requests
app.options('*', cors(corsOptions));

// app.use(cors({origin: '*'}));
app.use(function (req, res, next) {
  console.log(req.method + ":" + req.url + " Origin :: " + req.headers.origin)
  if (appSettings.app.environment == 'prod' && req.headers.origin.startsWith("chrome-extension")) {

    return df.formatErrorRes(res, null, cntxtDtls, null,
      {
        "error_status": std.varSuccessMsg("SECURITY_ISSUE", []).success_status
        , "err_message": std.varSuccessMsg("SECURITY_ISSUE", []).success_msg
      });


  } else {

    var origin = req.headers.origin || req.headers.host;
    console.log("ORIGIN ---------------", origin)
    if (allowedDomains.includes(origin)) {
      res.setHeader('Access-Control-Allow-Origin', origin);
    }
    // res.setHeader('Access-Control-Allow-Origin', 'http://localhost:3000');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, PATCH, DELETE');
    res.setHeader('Access-Control-Allow-Headers', 'X-Requested-With,content-type');
    res.setHeader('Access-Control-Expose-Headers', 'x-access-token');
    res.setHeader("Access-Control-Allow-Headers", "Access-Control-Allow-Headers,cache-control,Pragma,x-access-token, Origin,Accept, X-Requested-With, Content-Type, Access-Control-Request-Method, Access-Control-Request-Headers");
    res.setHeader('Access-Control-Allow-Credentials', true);
    // -- collect stats for every call
    // metrics.inc_stats(req.url);
    // res.header('Access-Control-Allow-Origin', '*');
    // res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, PATCH, DELETE');
    // res.header('Access-Control-Allow-Headers', 'Content-Type');
    // res.setHeader("Access-Control-Allow-Headers","Access-Control-Allow-Headers")

    if (JSON.stringify(req.body) === JSON.stringify({})) {
      next();
    } else if (req.body && req.body['data']) {
      sqlInjctUtl.sanitizeObject(req.body['data'], (ret) => {
        req.body['data'] = ret;
        //  console.log("Modified Request body 1 ::"+JSON.stringify(req.body['data']))
        next();
      })
    }
    else if (req.body) {
      sqlInjctUtl.sanitizeObject(req.body, (ret) => {
        req.body = ret;
        //   console.log("Modified Request body 2 ::"+JSON.stringify(req.body))
        next();
      })
    } else {
      console.log("No body");
      next();
    }



    // if (req.body && req.body['data']) {
    //   req.body['data'] = sqlInjctUtl.qryString(req.body['data'])
    // }
    // else if (req.body) {
    //   req.body = sqlInjctUtl.qryString(req.body)
    // }

    // next();
  }

});

app.use('/docs', express.static(__dirname + '/server/docs/'));

app.all('*', function (req, res, next) {
  auditRequest.auditAllUrls(req, res, appSettings.app.audit_dir, appSettings.app.app_cd);
  auditRequest.isMobile(req, res, (e, r) => {
    req.isMobile = r;
    validate.SanitizeInputs(req, res, (result) => {
      if (result) { next(); }
      else {
        res.setHeader('Access', 'Denied')
        return df.formatErrorRes(res, null, cntxtDtls, null, { "error_status": std.message.UN_AUTH_ACCESS.code, "err_message": std.message.UN_AUTH_ACCESS.message });
      }
    })

  })
});



app.use(bodyParser.json()); // support json encoded bodies

var sqlstoreOptions = {
  clearExpired: false,
  acquireTimeout: 5000,
  connectionLimit: 10,
  endConnectionOnClose: false,
  schema: {
    tableName: 'user_session_dtl_t',
    columnNames: {
      session_id: 'session_id',
      expires: 'expires',
      data: 'token'
    }
  }
}


function makeSesstionStoreConnect() {
  sessionStore = new MySQLStore(sqlstoreOptions, connection, (error) => {
    if (error) {
      session_try_ct = session_try_ct + 1;
      retry_interval = (session_try_ct < appSettings.app.session_options.retry_count) ? appSettings.app.session_options.retry_interval : (session_try_ct < appSettings.app.session_options.long_interval_count) ? appSettings.app.session_options.long_retry_interval : appSettings.app.session_options.dly_ct
      console.error(session_try_ct + ' Error in connecting to session store ::' + error.code + ". We will retry after :: " + retry_interval + " (seconds)", session_try_ct);
      console.error(error);
      log.db.conError(cntxtDtls, '', error.code, error.fatal);
      setTimeout(function () {
        return makeSesstionStoreConnect();
      }, retry_interval);
      return error;
    }
    console.log('Database connected established for Session Store')
  });
}
session_try_ct = 0
makeSesstionStoreConnect()



appSettings.app.session_options.store = sessionStore;
appSettings.app.session_options.cookie.secure = (appSettings.app.environment == 'prod' ? true : false);

var sessionConnection = expressSession(appSettings.app.session_options)
app.use(sessionConnection);
// app.use(cors({ origin: appSettings.app.origin, credentials: true }));
app.use(cookieParser());
app.use(compression());
const nocache = require('nocache');
const { Console } = require('console');
app.use(nocache());

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    cntxtDtls.mod_name = 'JSON_ERROR'
    console.error(err.message.replace(/\n/g, " "), req.url, cntxtDtls)
    return df.formatErrorRes(res, [{ "message": err.message.replace(/\n/g, " ") }], cntxtDtls, null, { "error_status": std.message.INVALID_DATA_FORMAT.code, "err_message": std.message.INVALID_DATA_FORMAT.message });
  }
  next();
});


// Serve static files from the "out" folder
app.use(express.static(path.join(__dirname, 'out')));

// Serve Next.js static assets from the "_next" subdirectory
app.use('/_next', express.static(path.join(__dirname, 'out/_next')));

function setLongTermCache(res) {
  const date = new Date();
  date.setFullYear(date.getFullYear() + 1);
  res.setHeader("Expires", date.toUTCString());
  res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
}
app.use('/apiv1', require('./server/api/routes/apiRoutes'));

const allowedExt = ['.js', '.ico', '.css', '.png', '.jpg', '.woff2', '.woff', '.ttf', '.svg'];

app.get('*', function (req, res) {
  // Remove leading slash and clean the URL
  let cleanUrl = req.url.replace(/^\/+/, '');
  // Remove special characters from the end of the URL
  cleanUrl = cleanUrl
    // Remove query parameters
    .split('?')[0]
    // Remove trailing slashes and special characters
    .replace(/[^a-zA-Z0-9/._-]+$/, '')
    .replace(/\/+$/, '');

  console.log('cleanUrl', cleanUrl);

  console.log('cleanUrl', cleanUrl);
  // Check if this is a static file request
  if (allowedExt.some(ext => cleanUrl.endsWith(ext))) {
    const staticPath = path.join(__dirname, 'out', cleanUrl);
    console.log('serving static file:', staticPath);
    if (fs.existsSync(staticPath)) {
      setLongTermCache(res);
      return res.sendFile(staticPath);
    }
  }

  // Try to find the HTML file
  let htmlPath;
  if (cleanUrl === '') {
    // For root path
    htmlPath = path.join(__dirname, 'out', 'index.html');
  } else {
    // Try direct .html file first
    htmlPath = path.join(__dirname, 'out', `${cleanUrl}.html`);

    // If not found, try with /index.html
    if (!fs.existsSync(htmlPath)) {
      htmlPath = path.join(__dirname, 'out', cleanUrl, 'index.html');
    }
  }

  console.log('trying to serve:', htmlPath);

  if (fs.existsSync(htmlPath)) {
    return res.sendFile(htmlPath);
  }

  // If no specific page found, serve 404.html
  res.status(404).sendFile(path.join(__dirname, 'out', '404.html'));
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
