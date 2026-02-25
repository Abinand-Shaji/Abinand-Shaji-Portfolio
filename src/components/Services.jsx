import { motion } from 'framer-motion';
import { Bot, LineChart, Code2, Cpu, MessageSquare } from 'lucide-react';

const services = [
    {
        title: 'RPA Development',
        description: 'Automate repetitive, rule-based processes with Automation Anywhere to reduce costs and increase efficiency.',
        icon: <Bot size={32} />,
        color: 'from-blue-500 to-blue-600'
    },
    {
        title: 'AI & Machine Learning',
        description: 'Implement predictive models and deep learning algorithms to unlock hidden insights in your data.',
        icon: <Code2 size={32} />,
        color: 'from-purple-500 to-purple-600'
    },
    {
        title: 'Data-Driven Automation',
        description: 'Integrate advanced analytics directly into automation pipelines to create intelligent workflows.',
        icon: <LineChart size={32} />,
        color: 'from-emerald-500 to-emerald-600'
    },
    {
        title: 'Agentic AI Solutions',
        description: 'Develop autonomous AI agents capable of reasoning, planning, and executing complex tasks.',
        icon: <Cpu size={32} />,
        color: 'from-orange-500 to-red-500'
    },
    {
        title: 'Custom Chatbots',
        description: 'Design and deploy sophisticated NLU chatbots (e.g. using Rasa/Flask) for dynamic customer interaction.',
        icon: <MessageSquare size={32} />,
        color: 'from-pink-500 to-rose-500'
    }
];

const ServiceCard = ({ service, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="glass p-8 rounded-2xl border border-slate-700/50 hover:bg-slate-800/80 transition-all duration-300 group"
        >
            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                {service.icon}
            </div>
            <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
            <p className="text-slate-400 group-hover:text-slate-300 transition-colors">
                {service.description}
            </p>
        </motion.div>
    );
};

const Services = () => {
    return (
        <section id="services" className="py-20 px-4 md:px-8 relative z-10 max-w-7xl mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                    My <span className="text-emerald-400">Services</span>
                </h2>
                <p className="text-slate-400 max-w-2xl mx-auto">
                    Providing specialized solutions at the intersection of RPA and Artificial Intelligence.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((service, index) => (
                    <ServiceCard key={service.title} service={service} index={index} />
                ))}
            </div>
        </section>
    );
};

export default Services;
