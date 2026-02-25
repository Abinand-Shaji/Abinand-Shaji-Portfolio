import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className="py-20 px-4 md:px-8 relative z-10 max-w-6xl mx-auto">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={{
                    hidden: { opacity: 0, y: 50 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                }}
                className="glass rounded-3xl p-8 md:p-12 mb-20"
            >
                <div className="flex flex-col md:flex-row gap-12 items-center">
                    <div className="w-full md:w-1/2">
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                            About <span className="text-emerald-400">Me</span>
                        </h2>
                        <p className="text-lg text-slate-300 leading-relaxed mb-6">
                            I am a dedicated <strong>Robotic Process Automation Developer</strong> currently working at Finesse Global in Bengaluru.
                            With a strong foundation in Automation Anywhere, Python, and SQL, I specialize in building end-to-end automation solutions that streamline complex workflows.
                        </p>
                        <p className="text-lg text-slate-300 leading-relaxed">
                            Currently pursuing an <strong>MSc in Data Science</strong>, I am actively expanding my expertise into advanced analytics and machine learning.
                            My ultimate goal is to fuse my RPA background with Agentic AI to design intelligent, autonomous systems that drive the future of automation.
                        </p>
                    </div>

                    <div className="w-full md:w-1/2 grid grid-cols-2 gap-4">
                        <div className="glass p-6 rounded-2xl border border-slate-700/50 hover:bg-slate-800/50 transition-colors">
                            <h3 className="text-3xl font-bold text-blue-400 mb-2">RPA</h3>
                            <p className="text-slate-400">Expert in Automation Anywhere</p>
                        </div>
                        <div className="glass p-6 rounded-2xl border border-slate-700/50 hover:bg-slate-800/50 transition-colors">
                            <h3 className="text-3xl font-bold text-purple-400 mb-2">AI/ML</h3>
                            <p className="text-slate-400">Data Science Enthusiast</p>
                        </div>
                        <div className="glass col-span-2 p-6 rounded-2xl border border-slate-700/50 hover:bg-slate-800/50 transition-colors text-center">
                            <h3 className="text-2xl font-bold text-emerald-400 mb-2">Finesse Global</h3>
                            <p className="text-slate-400">Current Role: RPA Developer</p>
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default About;
