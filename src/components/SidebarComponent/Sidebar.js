import'./Sidebar.css'

import { PiVanFill } from "react-icons/pi";
import { CgProfile } from "react-icons/cg";
import { FaIcons } from "react-icons/fa6";
import { RiLogoutCircleFill } from "react-icons/ri";

const Sidebar =()=>(
    <div className='sidebar-div'>
        <div className='sidebar-sub-div'>
            <PiVanFill className='sidebar-icon'/>
            <h1 className='sidebar-head'>My MOVES</h1>
        </div>
        <div className='sidebar-sub-div'>
            <CgProfile className='sidebar-icon'/>
            <h1 className='sidebar-head'>My PROFILE</h1>
        </div>
        <div className='sidebar-sub-div'>
            <FaIcons className='sidebar-icon'/>
            <h1 className='sidebar-head'>GET QUOTE</h1>
        </div>

        <button className='logout-btn'> <RiLogoutCircleFill className='logout-icon'/>LOGOUT</button>
    </div>
)

export default Sidebar;
