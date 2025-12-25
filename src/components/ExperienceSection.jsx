import { motion } from 'framer-motion';

const ExperienceSection = () => {
    const experiences = [
        {
            title: 'Stage PFA (2 mois)',
            company: 'Tool Consulting Casablanca',
            period: 'Juillet 2025 - Août 2025',
            description: [
                'Conception et développement d\'un portail B2B adapté à Microsoft Dynamics Finance',
                'Intégration des services OData et gestion des données via MySQL et XAMPP',
                'Développement de l\'interface utilisateur en HTML5',
                'Compétences: OData • Microsoft Dynamics AX • XAMPP • MySQL • HTML5',
            ],
        },
        {
            title: 'Stage PFA (1 mois)',
            company: 'Tool Consulting Casablanca',
            period: 'Juillet 2024',
            description: [
                'Formation interne sur Microsoft Dynamics 365 Finance',
                'Conception et développement d\'un ETL à l\'aide de Python',
            ],
        },
    ];

    return (
        <section id="experience" className="section" style={{ background: 'var(--bg-secondary)' }}>
            <div className="container">
                <motion.div
                    className="section-title"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2>Expériences Professionnelles</h2>
                    <p className="section-subtitle">Mon parcours en entreprise</p>
                </motion.div>

                <div className="timeline">
                    {experiences.map((exp, index) => (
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
                                <h4>{exp.title}</h4>
                                <p className="company">{exp.company}</p>
                                <ul>
                                    {exp.description.map((item, i) => (
                                        <li key={i}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                            <div className="timeline-date">{exp.period}</div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ExperienceSection;
