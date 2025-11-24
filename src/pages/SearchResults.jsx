import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { API_KEY, value_converter } from "../data";
import moment from "moment";
import { Link } from "react-router-dom";

function SearchResults() {
    const { query } = useParams();
    const [searchResults, setSearchResults] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchSearchResults = async () => {
            try {
                const searchUrl = `https://youtube.googleapis.com/youtube/v3/search?part=snippet&maxResults=30&q=${query}&key=${API_KEY}`;
                const response = await fetch(searchUrl);
                const data = await response.json();
                setSearchResults(data.items || []);
            } catch (error) {
                setError("Error fetching search results. Please try again later.");
            } finally {
                setIsLoading(false);
            }
        };

        fetchSearchResults();
    }, [query]);

    if (isLoading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    return (
        <div className="feed grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-x-4 gap-y-7 mt-4">
            {searchResults.map((item, index) => (
                <Link to={`/video/${item.snippet.categoryId}/${item.id.videoId}`} key={index} className="card">
                    <img className="rounded-[5px] w-[100%]" src={item.snippet.thumbnails.medium.url} alt="" />
                    <h2 className="text-[16px] font-[600] text-[#000] m-[5px 0]">{item.snippet.title}</h2>
                    <h3 className="text-[14px] font-[600] text-[#555] m-[6px 0]">{item.snippet.channelTitle}</h3>
                    <p className="text-[14px]">{moment(item.snippet.publishedAt).fromNow()}</p>
                </Link>
            ))}
        </div>
    );
}

export default SearchResults;   