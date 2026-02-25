import { motion } from 'framer-motion';

const skillsData = [
    { name: 'Automation Anywhere', category: 'Core (RPA)', level: 95 },
    { name: 'Python', category: 'Core & AI', level: 85 },
    { name: 'SQL', category: 'Core', level: 80 },
    { name: 'Excel Macros', category: 'Core', level: 90 },
    { name: 'Machine Learning', category: 'Advanced (AI/ML)', level: 75 },
    { name: 'Deep Learning (CNN)', category: 'Advanced (AI/ML)', level: 70 },
    { name: 'Agentic AI', category: 'Advanced (AI/ML)', level: 80 },
    { name: 'Data Science', category: 'Advanced (Analytics)', level: 75 },
];

const SkillBar = ({ skill, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="mb-6"
        >
            <div className="flex justify-between items-end mb-2">
                <span className="text-white font-medium">{skill.name}</span>
                <span className="text-sm text-blue-400">{skill.category}</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-2.5">
                <motion.div
                    className="bg-gradient-to-r from-blue-500 to-emerald-400 h-2.5 rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.5 + index * 0.1, ease: 'easeOut' }}
                ></motion.div>
            </div>
        </motion.div>
    );
};

const Skills = () => {
    return (
        <section id="skills" className="py-20 px-4 md:px-8 relative z-10 max-w-6xl mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                    Skills & <span className="text-purple-400">Expertise</span>
                </h2>
                <p className="text-slate-400 max-w-2xl mx-auto">
                    Combining traditional RPA development with cutting-edge AI and Data Science.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-4 glass p-8 md:p-12 rounded-3xl border border-slate-700/50">
                <div className="flex flex-col">
                    <h3 className="text-2xl font-bold text-emerald-400 mb-8 border-b border-slate-700 pb-4">Core Automation</h3>
                    {skillsData.filter(s => s.category.includes('Core')).map((skill, index) => (
                        <SkillBar key={skill.name} skill={skill} index={index} />
                    ))}
                </div>
                <div className="flex flex-col mt-12 md:mt-0">
                    <h3 className="text-2xl font-bold text-blue-400 mb-8 border-b border-slate-700 pb-4">Advanced Analytics & AI</h3>
                    {skillsData.filter(s => s.category.includes('Advanced')).map((skill, index) => (
                        <SkillBar key={skill.name} skill={skill} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
