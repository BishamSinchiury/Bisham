import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiGithub, FiLinkedin, FiSend, FiMapPin } from 'react-icons/fi';
import './Contact.css';

const contactInfo = [
    { icon: <FiMail />, label: 'Email', value: 'bishamsinchiury1116@gmail.com', href: 'mailto:bishamsinchiury1116@gmail.com' },
    { icon: <FiPhone />, label: 'Phone', value: '+977-9704114011', href: 'tel:+9779704114011' },
    { icon: <FiMapPin />, label: 'Location', value: 'Kathmandu, Nepal', href: null },
    { icon: <FiGithub />, label: 'GitHub', value: 'github.com/BishamSinchiury', href: 'https://github.com/BishamSinchiury' },
    { icon: <FiLinkedin />, label: 'LinkedIn', value: 'LinkedIn Profile', href: 'https://linkedin.com' },
];

export default function Contact() {
    const [form, setForm] = useState({ name: '', email: '', message: '' });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const mailtoLink = `mailto:bishamsinchiury1116@gmail.com?subject=Portfolio Contact from ${form.name}&body=${encodeURIComponent(form.message)}%0A%0AFrom: ${form.email}`;
        window.open(mailtoLink);
    };

    return (
        <section className="section" id="contact">
            <div className="bg-blob bg-blob-2" />
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-label">Let's Connect</span>
                    <h2 className="section-title">Get In Touch</h2>
                    <p className="section-subtitle">
                        Open to remote opportunities · Available immediately
                    </p>
                    <div className="gradient-divider" style={{ marginTop: '16px' }} />
                </motion.div>

                <div className="contact-grid">
                    <motion.div
                        className="contact-info"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <h3 className="contact-info-title">Contact Information</h3>
                        <p className="contact-info-text">
                            Feel free to reach out for collaborations, opportunities, or just a chat about tech!
                        </p>
                        <div className="contact-items">
                            {contactInfo.map((item, i) => (
                                <a
                                    key={i}
                                    className="contact-item"
                                    href={item.href || '#'}
                                    target={item.href?.startsWith('http') ? '_blank' : undefined}
                                    rel={item.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                                >
                                    <span className="contact-item-icon">{item.icon}</span>
                                    <div>
                                        <span className="contact-item-label">{item.label}</span>
                                        <span className="contact-item-value">{item.value}</span>
                                    </div>
                                </a>
                            ))}
                        </div>
                    </motion.div>

                    <motion.form
                        className="contact-form card"
                        onSubmit={handleSubmit}
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                    >
                        <div className="form-group">
                            <label htmlFor="name">Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                placeholder="Your name"
                                value={form.name}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                placeholder="your@email.com"
                                value={form.email}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="message">Message</label>
                            <textarea
                                id="message"
                                name="message"
                                rows="5"
                                placeholder="Your message..."
                                value={form.message}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <button type="submit" className="btn btn-primary contact-submit">
                            <FiSend /> Send Message
                        </button>
                    </motion.form>
                </div>
            </div>
        </section>
    );
}
