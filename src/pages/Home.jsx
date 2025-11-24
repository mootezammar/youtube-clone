import { useState } from "react";
import Feed from "../Components/Feed";
import Sidebar from "../Components/Sidebar";

function Home({ sidebar }) {
    
    const [category,setCategory]=useState(1)

    return (  
        <>
            <Sidebar sidebar={sidebar} category={category} setCategory={ setCategory} />
            <div className={`container ${sidebar ? "bg-[#f9f9f9] pl-[17%] pr-[2%] pt-5 pb-5" : "large-container pl-[7%]"}`}>
                <Feed category={category}/>
            </div>
        </>
    );
}

export default Home;