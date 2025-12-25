import { motion } from 'framer-motion';
import { FiDownload, FiMail } from 'react-icons/fi';

const HeroSection = () => {
    return (
        <section id="hero" className="hero">
            <div className="hero-bg">
                <div className="hero-bg-gradient one"></div>
                <div className="hero-bg-gradient two"></div>
            </div>

            <div className="hero-content">
                <motion.div
                    className="hero-text"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1>
                        Bonjour, je suis<br />
                        <span className="name">Marwane Youlakou</span>
                    </h1>
                    <p className="title">Étudiant en Ingénierie Informatique</p>
                    <p className="description">
                        Étudiant en 5ème année d'Ingénierie Informatique et Réseaux à EMSI Casablanca,
                        passionné par le développement Full Stack et à la recherche d'un stage de fin
                        d'études (PFE) de 6 mois à partir de février 2026.
                    </p>

                    <div className="hero-buttons">
                        <motion.a
                            href="#contact"
                            className="btn btn-primary"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <FiMail /> Me Contacter
                        </motion.a>
                        <motion.a
                            href="#certifications"
                            className="btn btn-secondary"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <FiDownload /> Mes Certifications
                        </motion.a>
                    </div>
                </motion.div>

                <motion.div
                    className="hero-image"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <div className="hero-image-wrapper">
                        <img src="/profile.png" alt="Marwane Youlakou" />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default HeroSection;
