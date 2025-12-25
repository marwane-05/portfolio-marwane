import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-social">
                        <motion.a
                            href="mailto:marouaneyoulakou@gmail.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ y: -5 }}
                        >
                            <FiMail />
                        </motion.a>
                        <motion.a
                            href="https://linkedin.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ y: -5 }}
                        >
                            <FiLinkedin />
                        </motion.a>
                        <motion.a
                            href="https://github.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ y: -5 }}
                        >
                            <FiGithub />
                        </motion.a>
                    </div>
                    <p className="footer-text">
                        © {currentYear} Marwane Youlakou. Tous droits réservés.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
