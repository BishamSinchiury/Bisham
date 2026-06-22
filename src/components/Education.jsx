import { motion } from 'framer-motion';
import { FiBookOpen, FiMapPin, FiCalendar, FiAward } from 'react-icons/fi';
import './Education.css';

const education = [
    {
        title: 'Python & Django Intensive Training',
        institution: 'Mindrisers Institute of Technology',
        location: 'Putalisadak, Kathmandu',
        year: '2024',
        details: '3-month practical training in Python and Django web development',
        icon: <FiBookOpen />,
    },
    {
        title: 'Computer Operator Training (CTEVT)',
        institution: 'Ganeshman Singh Academy Technical & Vocational School',
        location: 'Nepal',
        year: '2021',
        details: 'Certified in computer applications — CTEVT affiliated',
        icon: <FiAward />,
    },
    {
        title: 'Class 12 — Science & Computer Stream',
        institution: 'Mohan Maya Secondary School',
        location: 'Birtamod, Jhapa',
        year: '2023',
        details: 'GPA: 3.06 · Subjects: Computer Science, Accounts, Economics',
        icon: <FiBookOpen />,
    },
    {
        title: 'Class 10 — Technical Stream',
        institution: 'Shree Adarsha Secondary School',
        location: 'Buddhashanti, Jhapa',
        year: '2021',
        details: 'GPA: 3.72 · Subjects: Computer Repair & Maintenance, Networks, DBMS, OOP',
        icon: <FiBookOpen />,
    },
];

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Education() {
    return (
        <section className="section" id="education">
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-label">My Learning Path</span>
                    <h2 className="section-title">Education & Training</h2>
                    <div className="gradient-divider" />
                </motion.div>

                <motion.div
                    className="education-grid"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-80px' }}
                >
                    {education.map((edu, i) => (
                        <motion.div className="education-card card" key={i} variants={cardVariants}>
                            <div className="education-icon-wrapper">
                                {edu.icon}
                            </div>
                            <div className="education-content">
                                <div className="education-year">{edu.year}</div>
                                <h3 className="education-title">{edu.title}</h3>
                                <p className="education-institution">{edu.institution}</p>
                                <p className="education-details">{edu.details}</p>
                                <span className="education-location">
                                    <FiMapPin /> {edu.location}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
