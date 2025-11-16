import "../styles/SectionTwo.css";
import image1 from "../assets/image_1.jpg"
import image2 from "../assets/image_2.jpg"
import image3 from "../assets/image_3.jpg"
import { FaSearch } from "react-icons/fa";

const SectionTwo = () => {


    return(
        <section className="SectionTwo font-bold">
            <div style={{display:"flex", justifyContent: "space-between"}}>
                <div className="left">
                    <h1 style={{fontSize:"34px", fontWeight:"200"}}>It is a long established fact a reader be distracted</h1>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Reiciendis, eius mollitia suscipit, quisquam doloremque distinctio perferendis et doloribus unde architecto optio laboriosam porro adipisci sapiente officiis nemo accusamus ad praesentium? Esse minima nisi et. Dolore perferendis, enim praesentium omnis, iste doloremque quia officia optio deserunt molestiae voluptates soluta architecto tempora.</p>
                    <img src={image3} className="thumbs"></img>
                    <p>Molestiae cupiditate inventore animi, maxime sapiente optio, illo est nemo veritatis repellat sunt doloribus nesciunt! Minima laborum magni reiciendis qui voluptate quisquam voluptatem soluta illo eum ullam incidunt rem assumenda eveniet eaque sequi deleniti tenetur dolore amet fugit perspiciatis ipsa, odit. Nesciunt dolor minima esse vero ut ea, repudiandae suscipit!</p>
                    <div className="left-inner">
                        <h2 style={{fontSize:"36px", fontWeight:"300"}}>#2. Creative WordPress Themes</h2>
                        <p>Temporibus ad error suscipit exercitationem hic molestiae totam obcaecati rerum, eius aut, in. Exercitationem atque quidem tempora maiores ex architecto voluptatum aut officia doloremque. Error dolore voluptas, omnis molestias odio dignissimos culpa ex earum nisi consequatur quos odit quasi repellat qui officiis reiciendis incidunt hic non? Debitis commodi aut, adipisci.</p>
                        <p>Quisquam esse aliquam fuga distinctio, quidem delectus veritatis reiciendis. Nihil explicabo quod, est eos ipsum. Unde aut non tenetur tempore, nisi culpa voluptate maiores officiis quis vel ab consectetur suscipit veritatis nulla quos quia aspernatur perferendis, libero sint. Error, velit, porro. Deserunt minus, quibusdam iste enim veniam, modi rem maiores.</p>
                        <p>Odit voluptatibus, eveniet vel nihil cum ullam dolores laborum, quo velit commodi rerum eum quidem pariatur! Quia fuga iste tenetur, ipsa vel nisi in dolorum consequatur, veritatis porro explicabo soluta commodi libero voluptatem similique id quidem? Blanditiis voluptates aperiam non magni. Reprehenderit nobis odit inventore, quia laboriosam harum excepturi ea.</p>
                        <p>Adipisci vero culpa, eius nobis soluta. Dolore, maxime ullam ipsam quidem, dolor distinctio similique asperiores voluptas enim, exercitationem ratione aut adipisci modi quod quibusdam iusto, voluptates beatae iure nemo itaque laborum. Consequuntur et pariatur totam fuga eligendi vero dolorum provident. Voluptatibus, veritatis. Beatae numquam nam ab voluptatibus culpa, tenetur recusandae!</p>
                        <p>Voluptas dolores dignissimos dolorum temporibus, autem aliquam ducimus at officia adipisci quasi nemo a perspiciatis provident magni laboriosam repudiandae iure iusto commodi debitis est blanditiis alias laborum sint dolore. Dolores, iure, reprehenderit. Error provident, pariatur cupiditate soluta doloremque aut ratione. Harum voluptates mollitia illo minus praesentium, rerum ipsa debitis, inventore?</p>
                    </div>
                </div>
                <div className="right">
                    <div className="form-box">
                        <form className="flex justify-between items-center gap-3">
                            <input type="text" placeholder="Type a keyword and hit enter" style={{width:"100%", padding:"18px", borderRadius:"4px", border:"none"}} />
                            <FaSearch size={25} />
                        </form>
                    </div>
                    <div style={{display:"flex", flexDirection:"column", gap:"10px"}}>
                        <h3>Categories</h3>
                        <div className="catty">Interior Design <span>(12)</span></div> <hr />
                        <div className="catty">Exterior Design <span>(22)</span></div> <hr />
                        <div className="catty">Industrial Design <span>(37)</span></div> <hr />
                        <div className="catty">Landscape Design <span>(42)</span></div> <hr />
                    </div>
                    <div style={{display:"flex", flexDirection:"column", gap:"30px"}}>
                        <h3>Recent Blog</h3>
                        <div style={{display:"flex", gap:"25px"}}>
                            <img src={image1}></img>
                            <h4>Even the all-powerful Pointing has no control about the blind texts</h4>
                        </div>
                        <div style={{display:"flex", gap:"25px"}}>
                            <img src={image2}></img>
                            <h4>Even the all-powerful Pointing has no control about the blind texts</h4>
                        </div>
                        <div style={{display:"flex", gap:"25px"}}>
                            <img src={image3}></img>
                            <h4>Even the all-powerful Pointing has no control about the blind texts</h4>
                        </div>
                    </div>
                    <div>
                        <h3 style={{display:"grid"}}>Tag Cloud</h3>
                        <div>
                            <button>house</button>
                            <button>office</button>
                            <button>building</button>
                            <button>land</button>
                            <button>table</button>
                            <button>interior</button>
                            <button>exterior</button>
                            <button>industrial</button>
                        </div>
                    </div>
                    <div>
                        <h3>Paragraph</h3>       
                        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ducimus itaque, autem necessitatibus voluptate quod mollitia delectus aut, sunt placeat nam vero culpa sapiente consectetur similique, inventore eos fugit cupiditate numquam!</p>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default SectionTwo;