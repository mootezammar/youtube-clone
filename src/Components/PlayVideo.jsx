import Video1 from '../assets/video.mp4'
import Like from '../assets/like.png'
import Dislike from '../assets/dislike.png'
import Share from '../assets/share.png'
import Save from '../assets/save.png'
import Jack from '../assets/jack.png'
import UserImage from '../assets/user_profile.jpg'
import { useState,useEffect } from 'react'
import { API_KEY, value_converter } from '../data'
import moment from 'moment'
import { comment } from 'postcss'
import { useParams } from 'react-router-dom'

function PlayVideo({ }) {
    
    const {videoId}=useParams()
    
    const [apiData, setApiData] = useState(null)
    const [channelData, setChannelData] = useState(null)
       const [commentData, setCommentData] = useState([])
    
    
    useEffect(() => {
        console.log("Fetching videos for category:", videoId);
        console.log("Using API Key:", API_KEY);
    
        const fetchVedioData = async () => {
            //fetching vedio data
            try {
                const videoDetails_Url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&id=${videoId}&key=${API_KEY} `;
                console.log("Fetching URL:", videoDetails_Url);
                
                const response = await fetch(videoDetails_Url);
                const data = await response.json();
                console.log("Fetched data:", data);
    
                setApiData(data.items[0]);
            } catch (error) {
                console.error("Erreur lors de la récupération des vidéos :", error);
            }
        };
         
    
        fetchVedioData();
       
    }, [videoId]);
    useEffect(() => {
        const fetchOthersData = async () => {
            //fetching channel data
            try {
                const channelDetails_Url = ` https://youtube.googleapis.com/youtube/v3/channels?part=snippet%2CcontentDetails%2Cstatistics&id=${apiData.snippet.channelId}&key=${API_KEY} `;
                console.log("Fetching URL of channel:", channelDetails_Url);
                
                const response = await fetch(channelDetails_Url);
                const data = await response.json();
                console.log("Fetched data channel:", data);
    
                setChannelData(data.items[0]);
            } catch (error) {
                console.error("Erreur lors de la récupération des vidéos :", error);
            }

            //fetching comments data

             try {
                const commentDetails_Url = ` https://youtube.googleapis.com/youtube/v3/commentThreads?part=snippet%2Creplies&maxResults=22&videoId=${videoId}&key=${API_KEY} `;
                console.log("Fetching URL of comment:", commentDetails_Url);
                
                const response = await fetch(commentDetails_Url);
                const data = await response.json();
                console.log("Fetched data comments:", data);
    
                setCommentData(data.items);
            } catch (error) {
                console.error("Erreur lors de la récupération des vidéos :", error);
            }

        };
        
         fetchOthersData()
        
    },[apiData])
    
    
    return ( 
        <div className='play-video basis-[69%] '>
           
           <iframe className='w-[100%] h-[37vw]' src={`https://www.youtube.com/embed/${videoId}?autoplay=1`} frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe> 
            <h3 className='mt-[10px] font-[600] text-[22px]'>{ apiData?apiData.snippet.title:"title here"}</h3>
            <div className='play-vedio-info  items-center justify-between flex-wrap mt-[10 px] text-[14px] text-[#5a5a5a]'>
                <div className='flex '>
                    <p className="mr-[500px]">
                        {apiData && apiData.statistics?.viewCount 
                             ? value_converter(apiData.statistics.viewCount) 
                            : "16k"}   views &bull; 
                        {apiData && apiData.snippet?.publishedAt 
                             ? moment(apiData.snippet.publishedAt).fromNow() 
                            : "Date inconnue"}
                    </p>
                <div className=' flex'>
                        <span className='inline-flex items-center ml-[15px]'><img className='w-[20px] mr-[8px]' src={Like} alt="" />{apiData?value_converter(apiData.statistics.likeCount):155}</span>
                    <span className='inline-flex items-center ml-[15px]'><img  className='w-[20px] mr-[8px]' src={Dislike} alt="" />50</span>
                    <span className='inline-flex items-center ml-[15px]'><img  className='w-[20px] mr-[8px]' src={Share} alt="" />Share</span>
                    <span className='inline-flex items-center ml-[15px]'><img  className='w-[20px] mr-[8px]' src={Save} alt="" />Save</span>

                    </div>
                </div>
                <hr className='border-[0] h-[1px] bg-[#ccc] mt-[10px]' />
                <div className="publisher flex items-center mt-[20px]">
                    <img className='w-[40px] rounded-[50%] mr-[15px]'  src={channelData ? channelData.snippet.thumbnails.default.url:""} alt="" />
                    <div className=' leading-[18px]'>
                        <p className='text-[#000] font-[600] text-[18px]'>{apiData ? apiData.snippet.channelTitle : ""}</p>
                        <span className='text-[13px] text-[#5a5a5a]'>{channelData?value_converter(channelData.statistics.subscriberCount):"1M"} Subscribers</span>
                        <button className='ml-3 outline-none cursor-pointer border bg-red-700 text-white rounded-[5px] p-1'>Subscribe</button>
                    </div>
                   
                </div>
                <div className="vid-description pl-[55px] mt-[15px] ">
                    <p className='text-[14px] mb-[5px] text-[#5a5a5a]'>{ apiData ? (apiData.snippet.description).slice(0,400):"Description Here"}</p>
                    
                    <hr />
                    <h4 className='text-[14px] text-[#5a5a5a] mt-[15px] mb-[10px]'>{apiData ? value_converter(apiData.statistics.commentCount) : 103} comment</h4>
                    {commentData.map((item, index) => {
                        return (
                              <div key={index} className='comment flex items-start mt-[20px] '>
                        <img className='w-[35px] rounded-[50%] mr-[15px]' src={item.snippet.topLevelComment.snippet.authorProfileImageUrl} alt="" />
                        <div>
                            <h3 className='text-[14px] mb-[2px]'>{item.snippet.topLevelComment.snippet.authorDisplayName} <span className='text-[12px] text-[#5a5a5a] font-[500] ml-[8px]'>1 day ago</span></h3>
                            <p> {item.snippet.topLevelComment.snippet.textDisplay.slice(0,100)} </p>
                            <div className='comment-action flex items-center mt-[8px] text-[14px]'>
                                <img  className='w-[20px] mr-[8px]' src={Like} alt="" />
                                <span className='mr-[20px] text-[#5a5a5a]'>{value_converter(item.snippet.topLevelComment.snippet.likeCount)} </span>
                                 <img  className='w-[20px] mr-[8px]' src={Dislike} alt="" />
                                <span className='mr-[20px] text-[#5a5a5a]'>4</span>
                            </div>
                        </div>
                    </div>

                        )
                    })}
                  
                  
                </div>
            </div>
            

        </div>
     );
}

export default PlayVideo;