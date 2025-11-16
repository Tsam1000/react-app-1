import { FaFacebookF, FaInstagram, FaLongArrowAltRight, FaPhoneAlt, FaTwitter } from "react-icons/fa";
import "../styles/Footer.css";
import { FaLocationDot } from "react-icons/fa6";
import { CiMail } from "react-icons/ci";
const Footer = () => {

    return(
        <div className="Footer w-full text-[#232931] lg:h-screen ">
            <div className="FooterPage flex flex-col gap-10 lg:flex-row px-5 pt-28 lg:py-28 lg:p-[70px] justify-between lg:w-full lg:h-screen">
                <div className="flex flex-col justify-start gap-12 lg:w-[22%]">
                    <h2>About MeetUp.</h2>
                    <p className="text-[16px]">Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</p>
                    <div className="flex justify-start gap-5 mt-15">
                        <FaTwitter size={38} />
                        <FaFacebookF size={38} />
                        <FaInstagram size={38} />
                    </div>
                </div>
                <div className="flex flex-col justify-start gap-12 text-lg lg:w-[22%]">
                    <h2>Links</h2>
                    <ul>
                        <li><FaLongArrowAltRight />Home</li>
                        <li><FaLongArrowAltRight />About</li>
                        <li><FaLongArrowAltRight />Schedule</li>
                        <li><FaLongArrowAltRight />Speakers</li>
                        <li><FaLongArrowAltRight />Contact</li>
                    </ul>
                </div>
                <div className="flex flex-col justify-start gap-12 text-lg lg:w-[22%]">
                    <h2>Privacy</h2>
                     <ul>
                        <li><FaLongArrowAltRight />Career</li>
                        <li><FaLongArrowAltRight />About Us</li>
                        <li><FaLongArrowAltRight />Contact Us</li>
                        <li><FaLongArrowAltRight />Buy Ticket</li>
                    </ul>
                </div>
                <div className="flex flex-col justify-start gap-12 text-lg lg:w-[22%]">
                    <h2>Have a Questions?</h2>
                    <ul>
                        <li><FaLocationDot size={25} color="white" />203 Fake St. Mountain View, San Francisco, California, USA</li>
                        <li><FaPhoneAlt size={15} />+2 392 3929 210</li>
                        <li><CiMail size={25} /> info@yourdomain.com</li>
                    </ul>
                </div>
            </div>
            <h3 className="mb-[120px] text-center px-10">Copyright ©2025 All rights reserved | This template is made with  by Colorlib</h3>
        </div>
    )
}
export default Footer;