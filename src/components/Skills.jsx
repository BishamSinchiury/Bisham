import { motion } from 'framer-motion';
import {
    SiPython, SiJavascript, SiHtml5, SiPhp, SiC,
    SiDjango, SiFlask, SiReact,
    SiPostgresql, SiMysql, SiSqlite,
    SiGit, SiGithub, SiDocker, SiPostman, SiLinux,
    SiPandas, SiNumpy,
} from 'react-icons/si';
import { FiDatabase, FiServer, FiCpu, FiTool, FiBarChart2, FiWifi, FiLayout, FiCode } from 'react-icons/fi';
import './Skills.css';

const skillCategories = [
    {
        title: 'Languages',
        icon: <FiCpu />,
        skills: [
            { name: 'Python', icon: <SiPython /> },
            { name: 'JavaScript', icon: <SiJavascript /> },
            { name: 'HTML/CSS', icon: <FiLayout /> },
            { name: 'SQL', icon: <FiDatabase /> },
            { name: 'PHP', icon: <SiPhp /> },
            { name: 'C', icon: <SiC /> },
        ],
    },
    {
        title: 'Frameworks',
        icon: <FiServer />,
        skills: [
            { name: 'Django', icon: <SiDjango /> },
            { name: 'Django REST', icon: <SiDjango /> },
            { name: 'React', icon: <SiReact /> },
            { name: 'Flask', icon: <SiFlask /> },
        ],
    },
    {
        title: 'Databases',
        icon: <FiDatabase />,
        skills: [
            { name: 'PostgreSQL', icon: <SiPostgresql /> },
            { name: 'MySQL', icon: <SiMysql /> },
            { name: 'SQLite', icon: <SiSqlite /> },
        ],
    },
    {
        title: 'Tools',
        icon: <FiTool />,
        skills: [
            { name: 'Git', icon: <SiGit /> },
            { name: 'GitHub', icon: <SiGithub /> },
            { name: 'Docker', icon: <SiDocker /> },
            { name: 'Postman', icon: <SiPostman /> },
            { name: 'VS Code', icon: <FiCode /> },
            { name: 'Linux', icon: <SiLinux /> },
        ],
    },
    {
        title: 'Data Science',
        icon: <FiBarChart2 />,
        skills: [
            { name: 'Pandas', icon: <SiPandas /> },
            { name: 'NumPy', icon: <SiNumpy /> },
            { name: 'Matplotlib', icon: <FiBarChart2 /> },
        ],
    },
    {
        title: 'Infrastructure',
        icon: <FiWifi />,
        skills: [
            { name: 'Networking', icon: <FiWifi /> },
            { name: 'LAN Setup', icon: <FiServer /> },
            { name: 'CCTV', icon: <FiCpu /> },
            { name: 'PC Maintenance', icon: <FiTool /> },
        ],
    },
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.1 },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Skills() {
    return (
        <section className="section" id="skills">
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-label">What I Work With</span>
                    <h2 className="section-title">Technical Skills</h2>
                    <div className="gradient-divider" />
                </motion.div>

                <motion.div
                    className="skills-grid"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-80px' }}
                >
                    {skillCategories.map((cat, i) => (
                        <motion.div className="skill-category card" key={i} variants={cardVariants}>
                            <div className="skill-category-header">
                                <span className="skill-category-icon">{cat.icon}</span>
                                <h3 className="skill-category-title">{cat.title}</h3>
                            </div>
                            <div className="skill-items">
                                {cat.skills.map((skill, j) => (
                                    <div className="skill-item" key={j}>
                                        <span className="skill-item-icon">{skill.icon}</span>
                                        <span className="skill-item-name">{skill.name}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
