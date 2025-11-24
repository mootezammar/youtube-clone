import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { API_KEY, value_converter } from "../data";
import moment from "moment";


function Feed({ category }) {
    
    const [data, setData] = useState([])
   useEffect(() => {
    
      const fetchData = async () => {
        try {
            const video_Url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=30&regionCode=US&videoCategoryId=${category}&key=${API_KEY} `;
            console.log("Fetching URL:", video_Url);
            
            const response = await fetch(video_Url);
            const data = await response.json();
            console.log("Fetched data:", data);

            setData(data.items || []);
        } catch (error) {
            console.error("Erreur lors de la récupération des vidéos :", error);
        }
    };

    if (category) fetchData();
}, [category]);

    return ( 
        <div className="feed grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-x-4 gap-y-7 mt-4">
            {data.map((item, index) => {
                return (
                    <Link to={`Video/${item.snippet.categoryId}/${item.id}`} className="card">
                         <img className="rounded-[5px] w-[100%]" src={item.snippet.thumbnails.medium.url} alt="" />
                        <h2 className="text-[16px] font-[600] text-[#000] m-[ 5px 0]"> { item.snippet.title}</h2>
                        <h3 className="text-[14px] font-[600] text-[#555] m-[6px 0]">{ item.snippet.channelTitle}</h3>
                        <p className="text-[14px]">{value_converter(item.statistics.viewCount)} views &bull; {moment(item.snippet.publishedAt).fromNow()}</p>
                    </Link>
                )
            })}
        
        

        </div>
        



     );
}


export default Feed ;