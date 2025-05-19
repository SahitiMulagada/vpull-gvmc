
var jwt = require('jsonwebtoken');


/**
 * Checks for presence of token and that token hasn't expired.
 */
exports.isExpired = (token) => {

  let result = false;
  let iat = new Date(0); // The 0 here is the key, which sets the date to the epoch
  let exp = new Date(0); // The 0 here is the key, which sets the date to the epoch

  let decoded = jwt.decode(token);

  iat.setUTCSeconds(decoded.iat);
  exp.setUTCSeconds(decoded.exp);

  if (!exp) {
    return false;
  }

  result = exp.valueOf() < new Date().valueOf();

  console.log('Is old token expired to generate new token ? ' + result);

  return result;
}

/**
* Will refresh the given token.  The token is expected to be decoded and valid. No checks will be
* performed on the token.  The function will copy the values of the token, give it a new
* expiry time based on the given 'expiresIn' time and will return a new signed token.
*
* @param token
* @param secretOrPrivateKey
* @return New signed JWT token
*/
exports.generateNewToken = (token, ignoreExp) => {
  //TODO: check if token is not good, if so return error ie: no payload, not required fields, etc.
  var verifyOptions = { audience: appSettings.app.jwt_options.audience, subject: appSettings.app.jwt_options.subject, ignoreExpiration: ignoreExp };

  var verified;
  var payload = jwt.decode(token);

  try {
    verified = jwt.verify(token, appSettings.app.session_sec_key, verifyOptions);
  }
  catch (error) {
    verified = null;
  }

  if (verified) {

    delete payload.sub;
    delete payload.aud;
    delete payload.iat;
    delete payload.exp;
    delete payload.nbf;
    delete payload.jti; //We are generating a new token, if you are using jwtid during signing, pass it in refreshOptions

    newToken = jwt.sign(payload, appSettings.app.session_sec_key, appSettings.app.jwt_options);

    return newToken;
  }
  else {
    return null;
  }
}
