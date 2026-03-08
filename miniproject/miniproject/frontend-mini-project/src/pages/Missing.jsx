import { Link } from "react-router-dom"
import "./style/Missing.css";


const Missing = () => {
    return (
         <article style={{ padding: "100px" }}>
            <div className="flex justify-center items-center h-screen">
        <div className="bgchange">
        <div className="heading">
            <h1>TOXILENS</h1>
        </div>
        <div className="para">
            <p>ToxiLens is more than just a platform; it's a movement toward cultivating safer and more inclusive online spaces. Founded on the belief that every individual deserves to express themselves freely without fear of toxicity or discrimination, ToxiLens provides a sanctuary where diverse voices converge in mutual respect and understanding. Our mission is clear: to empower individuals to share their thoughts, emotions, and experiences authentically while fostering meaningful connections and promoting positive dialogue. Through innovative technology and a commitment to community well-being, we aim to revolutionize online interactions and pave the way for a more empathetic and compassionate digital world. Join us in our journey toward creating a safer, kinder, and more inclusive online community. Together, we can change the narrative and make the internet a better place for all.</p>
        </div>
            
        <div className="flexGrow">
            <Link to="/">Visit Our Homepage</Link>
        </div>
        </div>
        </div>
         </article>
    )
}

export default Missing
