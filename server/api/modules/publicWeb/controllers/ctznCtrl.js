var log = require(appRoot + '/utils/logmessages');
var df = require(appRoot + '/utils/dflower.utils');
var cntxtDtls = df.getModuleMetaData(__dirname, __filename);
var attachmentUtils = require(appRoot + '/utils/attachment.utils');
var ctznMdl = require('../models/ctznMdl');
var attachmentUtils = require(appRoot + '/utils/attachment.utils');


/**************************************************************************************
 * Controller     : postIdeaCtrl
 * Parameters     : req,res
 * Description    : Add new idea
 * Change History :
 * 11/11/2022    -  SCRIPT GENERATED  - Initial Function
 *
 ***************************************************************************************/

exports.postVpullCtrl = function (req, res) {
    var fnm = "postVpullCtrl";
    console.log('req.user', req.user);

    var data = req.body.data == undefined ? req.body : req.body.data;
    
    // First save the post to get the post ID
    ctznMdl.postVpullMdl(data,req.user)
        .then(function (results) {
            if (results && results.insertId) {
                console.log('Post created with ID:', results.insertId);
                data.pst_id = results.insertId;
                
                // If there are attachments, process them
                if (data.attachments && data.attachments.length > 0) {
                    attachmentUtils.uploadPostAttachments(data.attachments, (err, atchmntUrls) => {
                        if (err) {
                            console.log("Error uploading attachments:", err);
                            return df.formatErrorRes(res, err, cntxtDtls, fnm, {});
                        }
                        
                        // Update cover image if needed
                        if (atchmntUrls && atchmntUrls.length > 0) {
                            data.cvr_imge_url_tx = atchmntUrls[0];
                            // Update post with cover image URL
                            ctznMdl.updatePostCoverImageMdl(data.pst_id, data.cvr_imge_url_tx)
                                .then(() => {
                                    console.log('Post cover image updated');
                                })
                                .catch(error => {
                                    console.log('Error updating post cover image:', error);
                                });
                        }
                        
                        // Process all attachments recursively
                        let attachmentCounter = 0;
                        processNextAttachment(atchmntUrls[attachmentCounter]);
                        
                        function processNextAttachment(attachment) {
                            ctznMdl.addpostDcmntMdl(attachment, data, req.user)
                                .then((attachmentResult) => {
                                    attachmentCounter++;
                                    if (attachmentCounter < atchmntUrls.length) {
                                        // Process next attachment
                                        processNextAttachment(atchmntUrls[attachmentCounter]);
                                    } else {
                                        // All attachments processed, return success
                                        console.log('All attachments processed successfully');
                                        return df.formatSucessRes(req, res, {
                                            pst_id: data.pst_id,
                                            message: "Post with attachments created successfully"
                                        }, cntxtDtls, fnm, {});
                                    }
                                })
                                .catch((error) => {
                                    console.log("Error processing attachment:", error);
                                    return df.formatErrorRes(res, error, cntxtDtls, fnm, {});
                                });
                        }
                    });
                } else {
                    // No attachments, return success immediately
                    console.log('Post created without attachments');
                    return df.formatSucessRes(req, res, {
                        pst_id: data.pst_id,
                        message: "Post created successfully"
                    }, cntxtDtls, fnm, {});
                }
            } else {
                // No results or insertId
                return df.formatErrorRes(res, "Failed to create post", cntxtDtls, fnm, {});
            }
        })
        .catch(function (error) {
            console.log("Error creating post:", error);
            df.formatErrorRes(res, error, cntxtDtls, fnm, {});
        });
}



/**************************************************************************************
 * Controller     : getVpullPostsCtrl
 * Parameters     : req,res
 * Description    : Get Posts
 * Change History :
 * 11/11/2022    -  SCRIPT GENERATED  - Initial Function
 *
 ***************************************************************************************/


exports.getVpullPostsCtrl = function (req, res) {
    const fnm = "getVpullPostsCtrl";
    log.message("INFO", cntxtDtls, 100, `In ${fnm}`);

    // const usr_id = req.params.usr_id;

    console.log(req.user, "req.user=============");

    ctznMdl.getVpullPostsMdl(req.user.usr_id).then(function (rawData) {
        // Transform flat result into grouped format
        const groupedPosts = [];

        rawData.forEach(row => {
            let post = groupedPosts.find(p => p.pstId === row.pst_id);

            if (!post) {
                post = {
                    pstId: row.pst_id,
                    pstNm: row.tle_tx,
                    pstCnt: row.dscn_tx,
                    pstUsrNm: row.usr_nm,
                    pstUsrImg: row.usr_imge_url_tx,
                    pstUsrId: row.crte_usr_id,
                    pstDttm: row.pst_create_ts,
                    pstCvrImg: row.cvr_imge_url_tx,
                    pstUsrEml: row.eml_tx,
                    attachments: []
                };
                groupedPosts.push(post);
            }

            if (row.dcmnt_id) {
                post.attachments.push({
                    id: row.dcmnt_id,
                    name: row.dcmnt_nm,
                    url: row.dcmnt_url_tx,
                    type: row.dcmnt_type
                });
            }
        });

        df.formatSucessRes(req, res, groupedPosts, cntxtDtls, fnm, {});
    }, function (error) {
        df.formatErrorRes(res, error, cntxtDtls, fnm, {});
    });
};
