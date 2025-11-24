import React, { useState, useEffect } from "react";
import { API_KEY, value_converter } from './../data';
import { Link } from "react-router-dom";

function Recommanded({ categoryId }) {
    const [apiData, setApiData] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const recommendedVideoUrl = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&regionCode=US&maxResults=30&videoCategoryId=${categoryId}&key=${API_KEY}`
                
                console.log("Fetching URL:", recommendedVideoUrl);
                
                const response = await fetch(recommendedVideoUrl);
                const data = await response.json();
                console.log("Fetched data:", data);
    
                setApiData(data.items || []);
            } catch (error) {
                console.error("Erreur lors de la récupération des vidéos :", error);
            }
        };
        
        fetchData();
    }, [categoryId]); 

    return (
        <div className="recommanded basis-[30%]">
            {apiData.length > 0 ? (
                apiData.map((item, index) => (
                    <Link to={`/video/${item.snippet.categoryId}/${item.id}`} key={index} className="side-vedio-list flex justify-between mb-[8px]">
                        <img className="basis-[49%] w-[50%]" 
                            src={item.snippet.thumbnails?.medium?.url} 
                            alt={item.snippet.title} 
                        />
                        <div className="video-info basis-[49%]">
                            <h4 className="text-[13px] mb-[5px]">{item.snippet.title}</h4>
                            <p className="text-[11px] mb-[5px] text-[#5a5a5a]">{item.snippet.channelTitle}</p>
                            <p className="text-[11px] mb-[5px] text-[#5a5a5a]">
                                {item.statistics?.viewCount ? value_converter(item.statistics.viewCount) : "500"} Views
                            </p>
                        </div>
                    </Link>
                ))
            ) : (
                <p>Chargement des vidéos...</p>
            )}
        </div>
    );
}

export default Recommanded;
