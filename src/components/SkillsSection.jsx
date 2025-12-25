import { motion } from 'framer-motion';
import {
    FiCode,
    FiDatabase,
    FiCloud,
    FiLayout,
    FiCpu,
    FiSettings
} from 'react-icons/fi';
import { MdPhoneAndroid, MdBrush } from 'react-icons/md';

const SkillsSection = () => {
    const skillCategories = [
        {
            icon: <FiCode />,
            title: 'Langages',
            skills: ['C', 'C++', 'Java', 'PHP', 'JavaScript', 'Python'],
        },
        {
            icon: <MdPhoneAndroid />,
            title: 'Web & Mobile',
            skills: ['React Native', 'Node.js', 'Android Studio', 'Firebase', 'Flutter'],
        },
        {
            icon: <FiDatabase />,
            title: 'Base de données',
            skills: ['MySQL', 'Oracle', 'JEE'],
        },
        {
            icon: <FiSettings />,
            title: 'Systèmes',
            skills: ['Linux', 'Windows'],
        },
        {
            icon: <FiCloud />,
            title: 'Cloud & DevOps',
            skills: ['Git/GitHub', 'Azure', 'Docker'],
        },
        {
            icon: <MdBrush />,
            title: 'UI/UX',
            skills: ['Figma', 'Webflow', 'Canva'],
        },
        {
            icon: <FiCpu />,
            title: 'IA & Data',
            skills: ['Machine Learning', 'Deep Learning', 'Data Mining', 'Big Data'],
        },
        {
            icon: <FiLayout />,
            title: 'Méthodologies',
            skills: ['Agile/Scrum', 'DevOps', 'ERP'],
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
    };

    return (
        <section id="skills" className="section">
            <div className="container">
                <motion.div
                    className="section-title"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2>Compétences Techniques</h2>
                    <p className="section-subtitle">Technologies et outils que je maîtrise</p>
                </motion.div>

                <motion.div
                    className="skills-grid"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    {skillCategories.map((category, index) => (
                        <motion.div
                            key={index}
                            className="skill-category"
                            variants={itemVariants}
                        >
                            <div className="skill-category-header">
                                <span className="skill-category-icon">{category.icon}</span>
                                <h4>{category.title}</h4>
                            </div>
                            <div className="skill-tags">
                                {category.skills.map((skill, skillIndex) => (
                                    <motion.span
                                        key={skillIndex}
                                        className="skill-tag"
                                        whileHover={{ scale: 1.05 }}
                                    >
                                        {skill}
                                    </motion.span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default SkillsSection;
