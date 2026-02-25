import { motion } from 'framer-motion';
import { Mail, MapPin, Linkedin, Github } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="py-20 px-4 md:px-8 relative z-10 max-w-6xl mx-auto">
            <div className="mb-16 text-center">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                    Get In <span className="text-blue-500">Touch</span>
                </h2>
                <p className="text-slate-400">Let's discuss how we can work together on your next automation or AI project.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Contact Info */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col space-y-8"
                >
                    <div className="glass p-6 rounded-2xl flex items-center space-x-6 border border-slate-700/50">
                        <div className="p-4 bg-blue-500/20 text-blue-400 rounded-full">
                            <Mail size={32} />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white">Email Me</h3>
                            <p className="text-slate-400 mt-1">Available for direct inquiries via LinkedIn</p>
                        </div>
                    </div>

                    <div className="glass p-6 rounded-2xl flex items-center space-x-6 border border-slate-700/50">
                        <div className="p-4 bg-emerald-500/20 text-emerald-400 rounded-full">
                            <MapPin size={32} />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white">Location</h3>
                            <p className="text-slate-400 mt-1">Bengaluru, Karnataka, India</p>
                        </div>
                    </div>

                    {/* Social Links */}
                    <div className="flex space-x-4 pt-6">
                        <a
                            href="https://www.linkedin.com/in/abinand-shaji-5a5495281/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-4 glass rounded-full text-blue-400 hover:bg-blue-600 hover:text-white transition-all duration-300"
                        >
                            <Linkedin size={28} />
                        </a>
                        <a
                            href="https://github.com/Abinand-Shaji"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-4 glass rounded-full text-slate-300 hover:bg-slate-700 hover:text-white transition-all duration-300"
                        >
                            <Github size={28} />
                        </a>
                    </div>
                </motion.div>

                {/* Contact Form */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <form className="glass p-8 rounded-3xl border border-slate-700/50 flex flex-col space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">Your Name</label>
                            <input
                                type="text"
                                placeholder="John Doe"
                                className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">Your Email</label>
                            <input
                                type="email"
                                placeholder="john@example.com"
                                className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">Message</label>
                            <textarea
                                rows="5"
                                placeholder="How can I help you?"
                                className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                            ></textarea>
                        </div>

                        <button
                            type="button"
                            className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-emerald-600 text-white font-bold text-lg hover:opacity-90 transition-opacity flex justify-center items-center space-x-2"
                        >
                            <span>Send Message</span>
                        </button>
                    </form>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
