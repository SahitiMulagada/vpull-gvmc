const { google } = require("googleapis");
const axios = require("axios");
var moment = require('moment');
var youtubeSearch = async (candidateDeytails, chnnelIn, calback) => {
    try {
        const YOUR_DEVELOPER_KEY_HERE = candidateDeytails.ggle_v3_ky; // 
        console.log('Entered', "====================");
        const youtube = google.youtube({
            version: "v3",
            auth: YOUR_DEVELOPER_KEY_HERE,
        });
        let searchOptions = {};
        if (candidateDeytails.lctn_in && candidateDeytails.lctn_in == 1) {
            searchOptions[`part`] = 'id,snippet';
            searchOptions[`q`] = candidateDeytails.als_tg_nm;
            searchOptions[`order`] = "date";
            searchOptions[`publishedBefore`] = `2024-06-03T23:59:59.000Z`;
            searchOptions[`publishedAfter`] = `2024-06-01T00:00:00.000Z`;
            searchOptions[`maxResults`] = 25;
            searchOptions[`location`] = `16.116667, 81.016667`;
            searchOptions[`locationRadius`] = `50km`;
            searchOptions[`type`] = `video`;
        } else {
            if (chnnelIn == 2) {
                searchOptions[`part`] = 'snippet';
                searchOptions[`q`] = candidateDeytails.videoUrl;
                searchOptions[`maxResults`] = 1;
            } else if (chnnelIn == 1) {
                searchOptions[`part`] = 'id,snippet';
                searchOptions[`q`] = candidateDeytails.als_tg_nm;
                // searchOptions[`channelId`] = candidateDeytails.chnl_ytb_id;
                searchOptions[`order`] = "date";
                searchOptions[`publishedBefore`] = `2024-06-03T23:59:59.000Z`;
                searchOptions[`publishedAfter`] = `2024-06-01T00:00:00.000Z`;
                searchOptions[`maxResults`] = 25;
            } else if (chnnelIn == 3) {
                searchOptions[`part`] = 'id,snippet';
                searchOptions[`q`] = candidateDeytails.als_tg_nm;
                searchOptions[`channelId`] = candidateDeytails.chnl_ytb_id;
                searchOptions[`publishedBefore`] = `2024-06-03T23:59:59.000Z`;
                searchOptions[`publishedAfter`] = `2024-06-01T00:00:00.000Z`;
                searchOptions[`maxResults`] = 25;
            } else if (chnnelIn == 4) {
                searchOptions[`part`] = 'id,snippet';
                // searchOptions[`q`] = candidateDeytails.als_tg_nm; lat	lng
                searchOptions[`order`] = "date";
                searchOptions[`publishedBefore`] = `2024-06-03T23:59:59.000Z`;
                searchOptions[`publishedAfter`] = `2024-06-01T00:00:00.000Z`;
                searchOptions[`maxResults`] = 30;
                searchOptions[`location`] = `${candidateDeytails.lat},${candidateDeytails.lng}`;
                searchOptions[`locationRadius`] = `50km`;
                searchOptions[`type`] = `video`;
            }

        }
        var serachItems = [];
        console.log(searchOptions)
        try {
            let searchResponse = await youtube.search.list(searchOptions);
            serachItems = searchResponse.data.items;
        } catch (e) {
            console.log(e)
            calback(true, e)
        }
        console.log(serachItems, "===================fdsgfd===")

        let videos = [];
        let videoMetadata = [];
        let searchcount = 0;
        let youTubeData = [];
        var searchResponseItems = (searchResult) => {

            if (searchcount == serachItems.length) {
                try {
                    let metacount = 0;
                    console.log(serachItems.length, videoMetadata.length);
                    var videoMeatadata = async (metadata) => {
                        if (metacount == videoMetadata.length) {
                            calback(false, youTubeData);
                            console.log(youTubeData);
                        } else {
                            try {
                                metacount++;
                                const specificVideoId = metadata;
                                const specificVideoUrl = `https://www.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&id=${specificVideoId}&key=${YOUR_DEVELOPER_KEY_HERE}`;
                                const response = await axios.get(specificVideoUrl);
                                const videos = response.data.items;
                                let videoCount = 0;
                                var videosItems = (video) => {
                                    console.log(video, "testing", videos.length)
                                    if (videoCount == videos.length) {
                                        videoMeatadata(videoMetadata[metacount])
                                    } else {

                                        videoCount++;

                                        let youTubeStatistics = {
                                            ytd_pblshdAt_dt: "",
                                            ytd_vw_cnt: 0,
                                            ytd_lke_cnt: 0,
                                            ytd_dslke_cnt: 0,
                                            ytd_fav_cnt: 0,
                                            ytd_cmnts_cnt: 0,
                                            nwsclp_img_url_txt: '',
                                            video_url: '',
                                            vdeos_id: ''
                                        };


                                        if (video.kind === "youtube#video") {
                                            youTubeStatistics.vdeos_id = video.id && video.id.length > 0 ? video.id : '';
                                            if ("publishedAt" in video.snippet) {
                                                // console.log("Upload date:        " + video.snippet.publishedAt);
                                                youTubeStatistics.ytd_pblshdAt_dt = moment(new Date(video.snippet.publishedAt)).format('YYYY-MM-DD HH:mm:ss');
                                                youTubeStatistics.description = video.snippet.description;
                                                youTubeStatistics.title = video.snippet.title;
                                                youTubeStatistics.channelId = video.snippet.channelId;
                                                youTubeStatistics.channelName = video.snippet.channelTitle;
                                            }
                                            if ("viewCount" in video.statistics) {
                                                // console.log("Number of views:    " + video.statistics.viewCount);
                                                youTubeStatistics.ytd_vw_cnt = video.statistics.viewCount;
                                            }
                                            if ("likeCount" in video.statistics) {
                                                // console.log("Number of likes:    " + video.statistics.likeCount);
                                                youTubeStatistics.ytd_lke_cnt = video.statistics.likeCount;
                                            }
                                            if ("dislikeCount" in video.statistics) {
                                                // console.log("Number of dislikes: " + video.statistics.dislikeCount);
                                                youTubeStatistics.ytd_dslke_cnt = video.statistics.dislikeCount;
                                            }
                                            if ("favoriteCount" in video.statistics) {
                                                // console.log("Number of favorites:" + video.statistics.favoriteCount);
                                                youTubeStatistics.ytd_fav_cnt = video.statistics.favoriteCount;
                                            }
                                            if ("commentCount" in video.statistics) {
                                                // console.log("Number of comments: " + video.statistics.commentCount);
                                                youTubeStatistics.ytd_cmnts_cnt = video.statistics.commentCount;
                                            }
                                            youTubeStatistics.nwsclp_img_url_txt = `https://i2.ytimg.com/vi/${metadata}/hqdefault.jpg`;
                                            youTubeStatistics.video_url = `https://www.youtube.com/embed/${metadata}?rel=0&amp;showinfo=0`;
                                            youTubeStatistics.cndt_id = candidateDeytails && candidateDeytails.cndt_id && candidateDeytails.cndt_id > 0 ? candidateDeytails.cndt_id : 0;
                                            youTubeStatistics.cnsty_id = candidateDeytails.cnsty_id && candidateDeytails.cnsty_id && candidateDeytails.cnsty_id > 0 ? candidateDeytails.cnsty_id : 0;
                                            youTubeStatistics[`dsrtct_id`] = candidateDeytails.dstrct_id && candidateDeytails.dstrct_id > 0 ? candidateDeytails.dstrct_id : 0;
                                            youTubeStatistics.chnl_id = candidateDeytails && candidateDeytails.chnl_id && candidateDeytails.chnl_id > 0 ? candidateDeytails.chnl_id : 0;
                                            youTubeStatistics[`src_tg_id`] = candidateDeytails.tg_id && candidateDeytails.tg_id && candidateDeytails.tg_id > 0 ? candidateDeytails.tg_id : 0;
                                            youTubeStatistics[`ggle_v3_ky`] = candidateDeytails.ggle_v3_ky;
                                            youTubeStatistics[`prty_id`] = candidateDeytails.prty_id && candidateDeytails.prty_id > 0 ? candidateDeytails.prty_id : null;
                                            youTubeStatistics[`clnt_id`] = candidateDeytails.clnt_id && candidateDeytails.clnt_id > 0 ? candidateDeytails.clnt_id : null
                                            youTubeData.push(youTubeStatistics);
                                            console.log(youTubeStatistics, "===============hscshcsdkhbs======");
                                            videosItems(videos[videoCount]);
                                        } else {
                                            // console.log(youTubeStatistics, "===========fbfghf====hscshcsdkhbs======");
                                            videosItems(videos[videoCount]);
                                        }
                                    }
                                }
                                videosItems(videos[videoCount]);
                            } catch (e) {
                                calback(true, e)
                            }
                        }
                    }
                    videoMeatadata(videoMetadata[metacount]);
                } catch (e) {
                    calback(true, e)
                }

            } else {
                try {
                    searchcount++;
                    // console.log("==========1==")
                    if (searchResult.id.kind === "youtube#video") {
                        videos.push(`${searchResult.snippet.title} (${searchResult.id.videoId})`);
                        videoMetadata.push(searchResult.id.videoId);
                        searchResponseItems(serachItems[searchcount]);
                    } else {
                        searchResponseItems(serachItems[searchcount]);
                    }
                } catch (e) {
                    console.log(e);
                    calback(true, e)
                }
            }
        }
        searchResponseItems(serachItems[searchcount]);
    } catch (e) {
        console.log(e, "=========xscs==");
        calback(true, e);

    }
}
exports.youtubeSearch = youtubeSearch
// youtubeSearch({
//     chnl_nm: 1,
//     chnl_ytb_id: 'UCDKjhgRoPF1CQk7HluMz23A',
//     ggle_v3_ky: 'AIzaSyD4jssVU97Qw3jlClAVoCMpqMDAfZxMgAg',
//     als_tg_nm: 'ysrcp',
//     cndt_id: 1000009,
//     cndt_nm: 'nnagesswararo', cnsty_id: 56, prty_id: 2, dstrct_id: 13, cnsty_typ_id: 2
// }, "", (e,respobse) => { console.log(respobse)})