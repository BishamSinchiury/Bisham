import { motion } from 'framer-motion';
import { FiCode, FiBriefcase, FiAward, FiUsers } from 'react-icons/fi';
import './About.css';

const stats = [
    { icon: <FiBriefcase />, value: '3+', label: 'Years Experience' },
    { icon: <FiCode />, value: '4+', label: 'Projects Shipped' },
    { icon: <FiAward />, value: '1', label: 'Production System' },
    { icon: <FiUsers />, value: '50+', label: 'Students Mentored' },
];

export default function About() {
    return (
        <section className="section" id="about">
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-label">Who I Am</span>
                    <h2 className="section-title">About Me</h2>
                    <div className="gradient-divider" />
                </motion.div>

                <div className="about-grid">
                    <motion.div
                        className="about-text"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <p>
                            I'm a junior Django developer with <strong>3+ years of end-to-end experience</strong> —
                            building and shipping full-stack web applications, managing IT infrastructure, and
                            teaching programming to diploma students.
                        </p>
                        <p>
                            I designed and deployed a <strong>production Canteen Management System</strong>,
                            contributed to a live share-trading platform's KYC module, and am currently
                            architecting a <strong>multi-tenant School Management System</strong> from the
                            ground up.
                        </p>
                        <p>
                            Comfortable owning a project solo, adapting quickly to unfamiliar technologies,
                            and delivering results without hand-holding. Actively seeking remote roles where
                            initiative and measurable output drive growth.
                        </p>
                    </motion.div>

                    <motion.div
                        className="about-stats"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        {stats.map((stat, i) => (
                            <div className="stat-card card" key={i}>
                                <span className="stat-icon">{stat.icon}</span>
                                <span className="stat-value">{stat.value}</span>
                                <span className="stat-label">{stat.label}</span>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
