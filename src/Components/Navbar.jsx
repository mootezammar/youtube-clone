import React, { useState } from "react"
import MenuIcon from '../assets/menu.png'
import Logo from '../assets/logo.png' 
import SearchIcon from '../assets/Search.png'
import UploadIcon from '../assets/upload.png'
import MoreIcon from '../assets/more.png'
import NotificationIcon from '../assets/notification.png'
import ProfileIcon from '../assets/moo.jpg'
import YoutubeLogo from '../assets/youtube.jpg'
import { Link } from 'react-router-dom';
function Navbar({ setSidebar }) {
   
    
    

    return ( 
        <nav className="flex items-center p-2 px-8  justify-between shadow-md bg-white sticky top-0 z-10">
            <div className="flex items-center">
                <img className="w-[22px] mr-[25px]" onClick={()=>setSidebar(prev=>prev===false?true:false)} src={MenuIcon} alt="" />
               <Link to='/'> <img className="w-[130px]" src={YoutubeLogo} alt="" /></Link>

            </div>
            <div className="flex items-center">
                <div className="flex border border-gray-300 mr-[15px] px-3 py-2 rounded-full">
                     <input   className="w-[400px] border-0 outline-none bg-transparent" type="text" placeholder="Search..." />
                     <img className="w-[20px]" src={SearchIcon} alt="" />

               </div>
            </div>
            <div className="flex items-center">

                <img className="w-[25px] mr-[25px]" src={UploadIcon} alt="" />
                <img className="w-[25px] mr-[25px]" src={MoreIcon} alt="" />
                <img className="w-[25px] mr-[25px]" src={ NotificationIcon} alt="" />
                 <img className="w-[35px] mr-[25px] rounded-[50px] " src={ProfileIcon} alt="" />
            </div>

        </nav>
     );
}

export default Navbar;