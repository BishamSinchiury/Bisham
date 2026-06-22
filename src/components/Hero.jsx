import { motion } from 'framer-motion';
import { FiGithub, FiDownload, FiArrowDown } from 'react-icons/fi';
import avatarImg from '../assets/avatar.jpg';
import './Hero.css';

export default function Hero() {
    return (
        <section className="hero" id="hero">
            <div className="bg-blob bg-blob-1" />
            <div className="bg-blob bg-blob-2" />

            <div className="hero-container container">
                <motion.div
                    className="hero-content"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                >
                    <span className="hero-greeting">Hello, I'm</span>
                    <h1 className="hero-name">Bisham Sinchiury</h1>
                    <p className="hero-title">
                        Python & Django Developer{' '}
                        <span className="hero-separator">·</span> Full-Stack{' '}
                        <span className="hero-separator">·</span> Data Science Enthusiast
                    </p>
                    <p className="hero-description">
                        Building full-stack web apps, managing IT infrastructure, and teaching
                        programming — from Kathmandu, Nepal.
                    </p>

                    <div className="hero-buttons">
                        <a href="#contact" className="btn btn-primary">
                            <FiDownload /> Get In Touch
                        </a>
                        <a
                            href="https://github.com/BishamSinchiury"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-outline"
                        >
                            <FiGithub /> GitHub
                        </a>
                    </div>
                </motion.div>

                <motion.div
                    className="hero-image-wrapper"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
                >
                    <div className="hero-image-ring">
                        <img src={avatarImg} alt="Bisham Sinchiury" className="hero-image" />
                    </div>
                    <div className="hero-image-glow" />
                </motion.div>
            </div>

            <motion.div
                className="scroll-indicator"
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
            >
                <FiArrowDown />
            </motion.div>
        </section>
    );
}
