import { motion } from 'framer-motion';
import { FiBriefcase, FiMapPin, FiCalendar } from 'react-icons/fi';
import './Experience.css';

const experiences = [
    {
        title: 'IT In-charge & Django Developer (Instructor)',
        company: 'EECOHM School of Excellence',
        location: 'Kathmandu, Nepal',
        period: 'April 2024 – Present',
        current: true,
        bullets: [
            'Teach Python, Django, Data Science, and Web Design to Diploma in Computing & IT students.',
            'Built and deployed a full Canteen Management System — used daily by college staff — independently designed, coded, and shipped.',
            'Sole ADCS coordinator: manage all Git-based student submissions and technical coursework.',
            'Maintain entire IT infrastructure: networking, CCTV systems, lab PCs, printers, and internet.',
            'Automate repetitive administrative tasks with Python scripts, directly reducing staff workload.',
            'Currently architecting a School Management System from scratch — student records, attendance, results, and admin workflows.',
        ],
    },
    {
        title: 'Django Developer',
        company: 'Sharbigya',
        location: 'Nepal',
        period: 'October 2024 – April 2025',
        current: false,
        bullets: [
            'Contributed to a live share-trading application with real users and production data.',
            'Implemented a complete KYC (Know Your Customer) system — identity validation, document upload workflows, and verification states.',
            'Built complex financial calculation modules within the trading platform.',
            'Gained hands-on exposure to production-grade Django architecture and code review in a team setting.',
        ],
    },
    {
        title: 'Accountant & Administrative Staff',
        company: 'Eastern Empire College of Hotel Management',
        location: 'Birtamod, Jhapa',
        period: 'June 2023 – April 2024',
        current: false,
        bullets: [
            'Handled daily cash management, basic accounting, and financial record-keeping.',
            'Produced promotional design and video content (Canva, Photoshop, Filmora).',
        ],
    },
    {
        title: 'Sales Officer',
        company: 'Mahendra Aqua Pvt. Ltd.',
        location: 'Nepal',
        period: 'November 2021 – December 2022',
        current: false,
        bullets: [
            'Managed customer relationships and sales operations.',
            'Built foundational professional communication skills.',
        ],
    },
];

export default function Experience() {
    return (
        <section className="section" id="experience">
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-label">Where I've Worked</span>
                    <h2 className="section-title">Experience</h2>
                    <div className="gradient-divider" />
                </motion.div>

                <div className="timeline">
                    {experiences.map((exp, i) => (
                        <motion.div
                            className="timeline-item"
                            key={i}
                            initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: '-80px' }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                        >
                            <div className="timeline-dot">
                                {exp.current && <span className="timeline-dot-pulse" />}
                            </div>
                            <div className="timeline-card card">
                                <div className="timeline-card-header">
                                    <h3 className="timeline-title">{exp.title}</h3>
                                    <div className="timeline-meta">
                                        <span className="timeline-company">
                                            <FiBriefcase /> {exp.company}
                                        </span>
                                        <span className="timeline-location">
                                            <FiMapPin /> {exp.location}
                                        </span>
                                        <span className="timeline-period">
                                            <FiCalendar /> {exp.period}
                                        </span>
                                    </div>
                                </div>
                                <ul className="timeline-bullets">
                                    {exp.bullets.map((bullet, j) => (
                                        <li key={j}>{bullet}</li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
