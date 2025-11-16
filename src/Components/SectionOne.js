import "../styles/SectionOne.css"
import bg from "../assets/bg_3.jpg"
import { FaGreaterThan } from "react-icons/fa"

const SectionOne = () => {
    const backgroungStyle = {
        backgroundImage: `url(${bg})`,
        backgroundPosition: "center",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        width: "100vw",
        height: "100vh",
        
    }

    return(
        <div style={backgroungStyle} className="SectionOne-page ">
            <div className="bg-white/30 lg:bg-white/60 w-full h-screen">
                <div className="Our-Blog ">
                    <p>Our Blog</p>
                    <div className="Our-Blog-inner">
                        <a>Home<FaGreaterThan size={15} /></a>
                        <a>Blog<FaGreaterThan size={15} /></a>
                        <a>Blog Single<FaGreaterThan size={15} /></a>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default SectionOne;