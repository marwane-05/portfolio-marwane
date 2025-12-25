import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const ContactSection = () => {
    const contactInfo = [
        {
            icon: <FiMail />,
            title: 'Email',
            value: 'marouaneyoulakou@gmail.com',
            link: 'mailto:marouaneyoulakou@gmail.com',
        },
        {
            icon: <FiPhone />,
            title: 'Téléphone',
            value: '+212 632049518',
            link: 'tel:+212632049518',
        },
        {
            icon: <FiMapPin />,
            title: 'Localisation',
            value: 'Casablanca, Maroc',
            link: null,
        },
    ];

    return (
        <section id="contact" className="section contact">
            <div className="container">
                <motion.div
                    className="section-title"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2>Contact</h2>
                    <p className="section-subtitle">N'hésitez pas à me contacter pour toute opportunité</p>
                </motion.div>

                <div className="contact-content">
                    {contactInfo.map((info, index) => (
                        <motion.div
                            key={index}
                            className="contact-card"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -5 }}
                        >
                            <div className="contact-icon">{info.icon}</div>
                            <h4>{info.title}</h4>
                            {info.link ? (
                                <a href={info.link} style={{ color: 'var(--text-secondary)' }}>
                                    {info.value}
                                </a>
                            ) : (
                                <p>{info.value}</p>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
