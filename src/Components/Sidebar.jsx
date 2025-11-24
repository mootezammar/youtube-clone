import React from "react";
import HomeImage from '../assets/home.png'
import GameIcon from '../assets/game_icon.png'
import Automobiles from '../assets/automobiles.png'
import Sports from '../assets/sports.png'
import Entertainment from '../assets/entertainment.png'
import Tech from '../assets/tech.png'
import Music from '../assets/music.png'
import Blogs from '../assets/blogs.png'
import News from '../assets/news.png'
import Jack from '../assets/jack.png'
import Simon from '../assets/simon.png'
import Tom from '../assets/tom.png'
import Megan from '../assets/megan.png'
import Cameron from '../assets/cameron.png'



function Sidebar({ sidebar,category,setCategory }) {
    return (
        <div className={`${sidebar ? "bg-white w-[15%] h-screen fixed top-0 pl-[2%] pt-20" : "w-[5%] h-screen fixed top-0 pl-[2%] pt-20"}`}>
            <div className="sortccut-links mt-2">
                <div className={`side-link ${category===1?"active" :""}`} onClick={()=>setCategory(1)}>
                    <img className={`${category===1?"pb-[2px] border-b-[3px] border-red-500 w-[20px] mr-[20px] " :"w-[20px] mr-[20px]"} `} src={HomeImage} alt="" /><p className={`${sidebar ?"":"hidden"}`}>Home</p>
                </div>
                <div className={`side-link ${category===20?"active" :""}`} onClick={()=>setCategory(20)}>
                    <img className={`${category===20?"pb-[2px] border-b-[3px] border-b-red-500 w-[20px] mr-[20px] " :"w-[20px] mr-[20px]"} `} src={GameIcon} alt="" /><p  className={`${sidebar ?"":"hidden"}`}>Gaming</p>
                </div>
                <div className={`side-link ${category===2?"active" :""}`} onClick={()=>setCategory(2)}>
                    <img className={`${category===2?"pb-[2px] border-b-[3px] border-b-red-500 w-[20px] mr-[20px] " :"w-[20px] mr-[20px]"} `} src={Automobiles} alt="" /><p  className={`${sidebar ?"":"hidden"}`}>Automobiles</p>
                </div>
                <div className={`side-link ${category===17?"active" :""}`} onClick={()=>setCategory(17)}>
                    <img className={`${category===17?"pb-[2px] border-b-[3px] border-b-red-500 w-[20px] mr-[20px] " :"w-[20px] mr-[20px]"} `} src={Sports} alt="" /><p  className={`${sidebar ?"":"hidden"}`}>Sports</p>
                </div>
                <div className={`side-link ${category===24?"active" :""}`} onClick={()=>setCategory(24)}>
                    <img className={`${category===24?"pb-[2px] border-b-[3px] border-b-red-500 w-[20px] mr-[20px] " :"w-[20px] mr-[20px]"} `} src={Entertainment} alt="" /><p  className={`${sidebar ?"":"hidden"}`}>Entertainment</p>
                </div>
                <div className={`side-link ${category===28?"active" :""}`} onClick={()=>setCategory(28)}>
                    <img className={`${category===28?"pb-[2px] border-b-[3px] border-b-red-500 w-[20px] mr-[20px] " :"w-[20px] mr-[20px]"} `} src={Tech} alt="" /><p  className={`${sidebar ?"":"hidden"}`}>Tecknology</p>
                </div>
                <div className={`side-link ${category===10?"active" :""}`} onClick={()=>setCategory(10)}>
                    <img className={`${category===10?"pb-[2px] border-b-[3px] border-b-red-500 w-[20px] mr-[20px] " :"w-[20px] mr-[20px]"} `} src={Music} alt="" /><p  className={`${sidebar ?"":"hidden"}`}>Music</p>
                </div>
                <div className={`side-link ${category===22?"active" :""}`} onClick={()=>setCategory(22)}>
                    <img className={`${category===22?"pb-[2px] border-b-[3px] border-b-red-500 w-[20px] mr-[20px] " :"w-[20px] mr-[20px]"} `} src={Blogs} alt="" /><p  className={`${sidebar ?"":"hidden"}`}>Blogs</p>
                </div>
                <div className={`side-link ${category===25?"active" :""}`} onClick={()=>setCategory(25)}>
                    <img className={`${category===25?"pb-[2px] border-b-[3px] border-b-red-500 w-[20px] mr-[20px] " :"w-[20px] mr-[20px]"} `} src={News} alt="" /><p  className={`${sidebar ?"":"hidden"}`}>New</p>
                </div>
                <hr className={`${sidebar ? "border-0 h-px bg-gray-300 w-[85%]":"w-[50%] mb-[25px]"}`} />
            </div>
            <div className="subscribed-list">
                <h3 className={`${sidebar ?"text-[13px] my-5 text-[#5a5a5a]":"hidden"}`}>Subscribed</h3>
                <div className="side-link">
                    <img className="w-[20px] rounded-[50px] mr-[20px]" src={Jack} alt="" /><p  className={`${sidebar ?"":"hidden"}`}>PewDiePie</p>
                </div>
                 <div className="side-link">
                    <img className="w-[20px] rounded-[50px] mr-[20px]" src={Simon} alt="" /><p  className={`${sidebar ?"":"hidden"}`}>MrBeast</p>
                </div>
                 <div className="side-link">
                    <img className="w-[20px] rounded-[50px] mr-[20px]" src={Tom} alt="" /><p  className={`${sidebar ?"":"hidden"}`}>Justin Bieber</p>
                </div>
                 <div className="side-link">
                    <img className="w-[20px] rounded-[50px] mr-[20px]" src={Megan} alt="" /><p  className={`${sidebar ?"":"hidden"}`}>5-minutes-crafts</p>
                </div>
                 

            </div>


        </div>
     );
}

export default Sidebar;