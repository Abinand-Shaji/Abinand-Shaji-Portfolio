import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section id="hero" className="relative h-screen flex items-center justify-center px-4 pt-20 overflow-hidden z-10">
            <div className="max-w-5xl mx-auto text-center pointer-events-none">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-blue-400 font-semibold tracking-wider uppercase mb-4"
                >
                    Welcome to my digital space
                </motion.h2>

                <motion.h1
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7, delay: 0.4 }}
                    className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 leading-tight"
                >
                    Hi, I am <br />
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 via-purple-500 to-emerald-500">
                        Abinand Shaji
                    </span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10"
                >
                    RPA Developer | AI/ML | Agentic AI <br />
                    Bridging the gap between traditional automation and intelligent, data-driven systems.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 1.2 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 pointer-events-auto"
                >
                    <a
                        href="#projects"
                        className="px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-all shadow-[0_0_20px_rgba(59,130,246,0.5)] hover:shadow-[0_0_30px_rgba(59,130,246,0.8)]"
                    >
                        View My Work
                    </a>
                    <a
                        href="https://drive.google.com/file/d/1gU8zvjR3JfqYekTxXFlAsNXfZs3oShDW/view?usp=sharing"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-8 py-4 rounded-full border border-slate-600 text-white hover:bg-slate-800 transition-all cursor-pointer"
                    >
                        View Resume
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
