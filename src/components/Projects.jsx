import { motion } from 'framer-motion';
import { Github } from 'lucide-react';

const projects = [
    {
        title: 'AutoFlow.AI',
        description: 'Local-first email triage and self-healing Playwright RPA powered by Ollama (Phi-4-mini), Streamlit, and the Gmail API, with confidence-gated automation and SQLite/CSV audit analytics.',
        tags: ['Python', 'Ollama', 'Playwright', 'Streamlit', 'Gmail API', 'RPA'],
        github: 'https://github.com/Abinand-Shaji/AutoFlow-AI',
    },
    {
        title: 'Luminar Technolab Chatbot',
        description: 'A sophisticated chatbot built with Rasa and Flask, featuring NLU and dynamic response generation for complex user queries.',
        tags: ['Python', 'Rasa', 'Flask', 'NLU'],
        github: 'https://github.com/Abinand-Shaji/Chatbot',
    },
    {
        title: 'Laptop Prediction System',
        description: 'A machine learning project designed to predict laptop prices based on extensive hardware specifications and historical market data.',
        tags: ['Machine Learning', 'Python', 'Pandas'],
        github: 'https://github.com/Abinand-Shaji/Laptop-prediction',
    },
    {
        title: 'Violence Detection CNN',
        description: 'A deep learning model developed to accurately detect violence in video feeds or images using advanced Convolutional Neural Networks.',
        tags: ['Deep Learning', 'CNN', 'Computer Vision'],
        github: 'https://github.com/Abinand-Shaji/Violence-detection-CNN',
    },
    {
        title: 'Dog Breed Classification',
        description: 'An image classification system built on CNN architecture that can identify and classify a large variety of different dog breeds.',
        tags: ['CNN', 'TensorFlow', 'Image Classification'],
        github: 'https://github.com/Abinand-Shaji/Dog-Breed-CNN',
    },
    {
        title: 'FIFA Market Value Prediction',
        description: 'Data science project focusing on predicting the market value of soccer players using historical performance and attribute data.',
        tags: ['Data Science', 'Jupyter', 'Scikit-Learn'],
        github: 'https://github.com/Abinand-Shaji/FIFA-Market-Value-Prediction',
    },
];

const ProjectCard = ({ project, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="glass p-8 rounded-2xl flex flex-col h-full border border-slate-700/50 hover:border-blue-500/50 group"
        >
            <div className="flex justify-end items-start mb-6">
                <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-white transition-colors"
                >
                    <Github size={24} />
                </a>
            </div>

            <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">
                {project.title}
            </h3>

            <p className="text-slate-400 mb-6 flex-grow leading-relaxed">
                {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mt-auto">
                {project.tags.map((tag, idx) => (
                    <span
                        key={idx}
                        className="text-xs font-medium px-3 py-1 bg-slate-800/80 text-emerald-400 rounded-full border border-emerald-900/50"
                    >
                        {tag}
                    </span>
                ))}
            </div>
        </motion.div>
    );
};

const Projects = () => {
    return (
        <section id="projects" className="py-20 px-4 md:px-8 relative z-10 max-w-7xl mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                    Featured <span className="text-blue-400">Projects</span>
                </h2>
                <p className="text-slate-400 max-w-2xl mx-auto">
                    A collection of my recent work in Data Science, Machine Learning, and traditional Software Development.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, index) => (
                    <ProjectCard key={project.title} project={project} index={index} />
                ))}
            </div>

            <div className="mt-16 text-center">
                <a
                    href="https://github.com/Abinand-Shaji"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-slate-600 text-white hover:bg-slate-800 transition-all"
                >
                    View More on GitHub <Github size={20} />
                </a>
            </div>
        </section>
    );
};

export default Projects;
