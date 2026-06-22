import { FiGithub, FiLinkedin, FiMail, FiHeart } from 'react-icons/fi';
import './Footer.css';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-logo">
                        <span className="logo-bracket">&lt;</span>
                        BS
                        <span className="logo-bracket"> /&gt;</span>
                    </div>

                    <div className="footer-socials">
                        <a href="https://github.com/BishamSinchiury" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                            <FiGithub />
                        </a>
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                            <FiLinkedin />
                        </a>
                        <a href="mailto:bishamsinchiury1116@gmail.com" aria-label="Email">
                            <FiMail />
                        </a>
                    </div>

                    <p className="footer-copy">
                        Designed & Built with <FiHeart className="heart-icon" /> by Bisham Sinchiury
                    </p>
                    <p className="footer-year">© {new Date().getFullYear()} All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
