import About from "./About"
import Interest from "./Interests"
import Footer from "./footer"
import { FaLinkedin, FaEnvelope } from 'react-icons/fa';

export default function Info(){
    return(
        <div className="card">
            <img className="card-avatar"src="src\images\card.jpeg" alt="avatar" />
            <h1 className="card-title">Prastuti Pokhrel</h1>
            <h3>Full Stack Developer</h3>
            <p>prastuti.website</p>
            <div className="button-row">
            <button className="button-email "><FaEnvelope  />Email</button>
            <button className="button-linkedin "><FaLinkedin />Linkedin</button>
            </div>

        <About/>
        <Interest/>
        <Footer/>

        </div>
    )
}