import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import './Projects.css';

const projects = [
    {
        title: 'School Management System',
        description:
            'Multi-tenant, full-stack platform in active development — student records, attendance tracking, result management, certificate generation, and admin workflows. Sole developer: designing architecture, DB schema, REST API, and frontend components independently.',
        tags: ['Django', 'DRF', 'React', 'PostgreSQL'],
        status: 'In Development',
    },
    {
        title: 'Canteen Management System',
        description:
            'Built and deployed for production college use — handles orders, inventory tracking, and billing. In daily use by staff; delivered independently with zero external support.',
        tags: ['Django', 'Python'],
        status: 'Production',
    },
    {
        title: 'KYC System — Share Trading App',
        description:
            'Implemented identity verification and document validation logic for a live financial platform during internship at Sharbigya.',
        tags: ['Django', 'Sharbigya Internship'],
        status: 'Live',
    },
    {
        title: 'Office Automation Scripts',
        description:
            'Automated repetitive administrative tasks at current institution, measurably reducing manual workload.',
        tags: ['Python', 'Automation'],
        status: 'In Use',
    },
];

const statusColors = {
    'In Development': '#f59e0b',
    Production: '#10b981',
    Live: '#06b6d4',
    'In Use': '#8b5cf6',
};

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Projects() {
    return (
        <section className="section" id="projects">
            <div className="bg-blob bg-blob-1" />
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-label">What I've Built</span>
                    <h2 className="section-title">Projects</h2>
                    <div className="gradient-divider" />
                </motion.div>

                <motion.div
                    className="projects-grid"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-80px' }}
                >
                    {projects.map((project, i) => (
                        <motion.div className="project-card card" key={i} variants={cardVariants}>
                            <div className="project-card-top">
                                <div className="project-icon">📁</div>
                                <div
                                    className="project-status"
                                    style={{ color: statusColors[project.status], borderColor: statusColors[project.status] + '40' }}
                                >
                                    {project.status}
                                </div>
                            </div>

                            <h3 className="project-title">{project.title}</h3>
                            <p className="project-description">{project.description}</p>

                            <div className="project-tags">
                                {project.tags.map((tag, j) => (
                                    <span className="tag" key={j}>{tag}</span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
