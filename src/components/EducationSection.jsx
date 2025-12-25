import { motion } from 'framer-motion';

const EducationSection = () => {
    const education = [
        {
            degree: 'Diplôme d\'Ingénieur en Informatique et Réseaux (en cours)',
            school: 'EMSI Casablanca',
            period: 'Depuis 2023',
            description: '5ème année - Cycle d\'Ingénierie en Informatique et Réseaux Option MIAGE',
        },
        {
            degree: 'Classe préparatoire intégrée - Filière ingénierie',
            school: 'EMSI Casablanca',
            period: '2021 - 2023',
            description: 'Formation préparatoire aux études d\'ingénieur',
        },
        {
            degree: 'Baccalauréat en Sciences Physiques et Chimiques (BIOF)',
            school: 'Lycée Mohamed 5 Casablanca',
            period: 'Septembre 2020 - Août 2021',
            description: 'Baccalauréat scientifique option physique-chimie',
        },
    ];

    return (
        <section id="education" className="section">
            <div className="container">
                <motion.div
                    className="section-title"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2>Formation</h2>
                    <p className="section-subtitle">Mon parcours académique</p>
                </motion.div>

                <div className="timeline">
                    {education.map((edu, index) => (
                        <motion.div
                            key={index}
                            className="timeline-item"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                        >
                            <div className="timeline-dot"></div>
                            <div className="timeline-content">
                                <h4>{edu.degree}</h4>
                                <p className="school">{edu.school}</p>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                                    {edu.description}
                                </p>
                            </div>
                            <div className="timeline-date">{edu.period}</div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default EducationSection;
