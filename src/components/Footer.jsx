import { FaFacebookSquare, FaGithubSquare, FaTwitterSquare, FaInstagramSquare } from 'react-icons/fa';

export default function Footer(){
    return(
<footer className="footer">
    <div className="footer-icon"><FaTwitterSquare size={22}/></div>
    <div className="footer-icon"><FaFacebookSquare size={22}/></div>
    <div className="footer-icon"><FaInstagramSquare size={22}/></div>
    <div className="footer-icon"><FaGithubSquare size={22}/></div>
</footer>


    )
}