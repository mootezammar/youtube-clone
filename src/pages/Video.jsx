import { useParams } from "react-router-dom";
import PlayVideo from "../Components/PlayVideo";
import Recommanded from "../Components/Recommanded";

function Video() {
const {videoId,categoryId}=useParams()

    return (  
        <div className="play-container bg-[#f9f9f9] px-[2%] py-5 flex justify-between flex-wrap">
            <PlayVideo videoId={videoId} />
            <Recommanded categoryId={categoryId} />
            
        
        </div>
    );
}

export default Video; 