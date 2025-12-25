import { motion } from 'framer-motion';
import { FiUser, FiMapPin, FiMail, FiPhone } from 'react-icons/fi';
import { MdLanguage, MdSportsFootball, MdVideogameAsset, MdGroups } from 'react-icons/md';

const AboutSection = () => {
    const languages = [
        { name: 'Arabe', level: 'Langue Maternelle' },
        { name: 'Français', level: 'Courant' },
        { name: 'Anglais', level: 'Professionnel' },
    ];

    const softSkills = [
        'Résolution de problèmes',
        'Travail en équipe',
        'Leadership',
        'Adaptabilité',
        'Sens de Communication',
    ];

    const interests = [
        { icon: <MdSportsFootball />, name: 'Football' },
        { icon: <MdVideogameAsset />, name: 'Jeux vidéo et Jeux de société' },
    ];

    return (
        <section id="about" className="section about">
            <div className="container">
                <motion.div
                    className="section-title"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2>À Propos de Moi</h2>
                    <p className="section-subtitle">Découvrez mon profil et mes centres d'intérêt</p>
                </motion.div>

                <div className="about-content">
                    <motion.div
                        className="about-card"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        <div className="about-card-icon">
                            <FiUser />
                        </div>
                        <h4>Profil Personnel</h4>
                        <p>Étudiant passionné par le développement Full Stack, avec une solide formation en ingénierie informatique.</p>
                        <div className="about-info">
                            <div className="about-info-item">
                                <FiMail />
                                <span>marouaneyoulakou@gmail.com</span>
                            </div>
                            <div className="about-info-item">
                                <FiMapPin />
                                <span>Casablanca, Maroc</span>
                            </div>
                            <div className="about-info-item">
                                <FiPhone />
                                <span>+212 632049518</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        className="about-card"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        <div className="about-card-icon">
                            <MdLanguage />
                        </div>
                        <h4>Langues</h4>
                        <p>Communication multilingue pour collaborer efficacement.</p>
                        <div className="info-grid" style={{ marginTop: '16px' }}>
                            {languages.map((lang, index) => (
                                <div key={index} className="info-item">
                                    <span>{lang.name}</span>
                                    <span className="level">{lang.level}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        className="about-card"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                    >
                        <div className="about-card-icon">
                            <MdGroups />
                        </div>
                        <h4>Compétences Comportementales</h4>
                        <p>Soft skills essentielles pour réussir en équipe.</p>
                        <div className="skill-tags" style={{ marginTop: '16px' }}>
                            {softSkills.map((skill, index) => (
                                <span key={index} className="skill-tag">{skill}</span>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        className="about-card"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                    >
                        <div className="about-card-icon">
                            <MdVideogameAsset />
                        </div>
                        <h4>Centres d'Intérêt</h4>
                        <p>Activités et passions en dehors du travail.</p>
                        <div className="info-grid" style={{ marginTop: '16px' }}>
                            {interests.map((interest, index) => (
                                <div key={index} className="info-item">
                                    {interest.icon}
                                    <span>{interest.name}</span>
                                </div>
                            ))}
                        </div>
                        <p style={{ marginTop: '16px', fontSize: '0.9rem' }}>
                            <strong>Vie Associative:</strong> FUN&GAMES - Club de Jeux de société EMSI Casablanca
                            <br />
                            <span style={{ color: 'var(--accent-secondary)' }}>Membre (2025-2026), Président (2024-2025), Membre (2023-2024)</span>
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
