import {footerLinks} from "../constants/index.js";

const Footer = () => {
    return (
        <footer>
            <div className="info">
                <p> <a href="https://portfolio-syntora.vercel.app/" target="_blank" rel="noopener noreferrer" className="underline text-blue-500 hover:text-blue-700 transition-all">Developed by Santiago Moreno E. </a> </p>
                <img src="/logo.svg" alt ="Apple logo"/>
            </div>

            <hr />

            <div className="links">
                <p>Copyright © 2026 Santiago Moreno E. All rights reserved.</p>

                <ul>
                    {footerLinks.map(({label, link }) => (
                        <li key={label}>
                            <a href={link}>{label}</a>
                        </li>
                    ))}
                </ul>
            </div>
        </footer>
    )
}
export default Footer
