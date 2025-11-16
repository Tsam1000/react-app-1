import { FaBars } from "react-icons/fa";
import "../styles/Header.css"; 
import { useState } from "react";
const Header = () => {
    const [ShowMobileMenu, SetShowMobileMenu] = useState(false);

    const handleShowMobileMenu = () => {
        SetShowMobileMenu (!ShowMobileMenu)
    }


    return(
        <div className="Header">
            {/* // desktop view */}
            <div className="hidden lg:flex justify-between items-center px-[75px] py-[20px] text-[20px]">
                <div className="logo">
                    <span>Meet</span><span className="logo-dot">Up.</span>
                </div>
                <div className="Menu">
                    <a>Home</a>
                    <a>About</a>
                    <a>Speakers</a>
                    <a>Schedule</a>
                    <a>Pricing</a>
                    <a>Blog</a>
                    <a>Contact</a>
                    <button className="header-btn">Buy Ticket</button>
                </div>
            </div> 
            {/* mobile view */}
            <div className="lg:hidden flex justify-between px-2 bg-black py-5">
                <div className="text-[26px] text-white font-bold">
                    <span>Meet</span><span className="text-[#FBB901]">Up.</span>
                </div>
                <div className="flex justify-between items-center gap-2 text-[#949090] text-lg">
                    <FaBars size={20} onClick={handleShowMobileMenu} />
                    <span>MENU</span>
                </div>
            </div>
            <div className={ShowMobileMenu?"fixed top-19 w-full h-[70%] bg-black text-white text-lg p-3": "hidden"}>
                <div className="flex flex-col justify-between gap-5">
                    <a>Home</a>
                    <a>About</a>
                    <a>Speakers</a>
                    <a>Schedule</a>
                    <a>Pricing</a>
                    <a>Blog</a>
                    <a>Contact</a>
                    <button className="header-btn">Buy Ticket</button>
                </div>
            </div>
        </div>
        
    )
}
export default Header;







