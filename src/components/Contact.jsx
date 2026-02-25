import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin, Linkedin, Github, CheckCircle2, X } from 'lucide-react';
import emailjs from '@emailjs/browser';

const Contact = () => {
    const formRef = useRef();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showPopup, setShowPopup] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const form = e.target;

        try {
            // 1. Submit to Google Forms (Sheets)
            const googleFormData = new FormData();
            googleFormData.append("entry.1329166167", form.user_name.value);
            googleFormData.append("entry.2133235450", form.user_email.value);
            googleFormData.append("entry.428026851", form.message.value);

            await fetch("https://docs.google.com/forms/u/0/d/e/1FAIpQLScE8iXDsvqguNYMYmvGwuH3aGq0jNOQLlUkpN7zlkK3544d6Q/formResponse", {
                method: "POST",
                body: googleFormData,
                mode: "no-cors"
            });

            // 2. Submit to EmailJS
            const templateParams = {
                name: form.user_name.value,
                email: form.user_email.value,
                message: form.message.value,
                title: 'New Contact Form Submission',
                time: new Date().toLocaleString(),
            };

            await emailjs.send(
                'service_hflbz5a',
                'template_8yn3jg5',
                templateParams,
                'kmer-1uZycyfdq6Dq'
            );
            setShowPopup(true);
            form.reset();
            setTimeout(() => setShowPopup(false), 5000);
        } catch (error) {
            console.error("Error submitting form", error);
        } finally {
            setIsSubmitting(false);
        }
    };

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
                            <a href="mailto:abinandndz@gmail.com" className="text-blue-400 hover:text-blue-300 transition-colors mt-1 block">
                                abinandndz@gmail.com
                            </a>
                            <p className="text-slate-400 mt-1 text-sm">Available for direct inquiries</p>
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
                    <form ref={formRef} onSubmit={handleSubmit} className="glass p-8 rounded-3xl border border-slate-700/50 flex flex-col space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">Your Name</label>
                            <input
                                type="text"
                                name="user_name"
                                placeholder="John Doe"
                                className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">Your Email</label>
                            <input
                                type="email"
                                name="user_email"
                                placeholder="john@example.com"
                                className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">Message</label>
                            <textarea
                                name="message"
                                rows="5"
                                placeholder="How can I help you?"
                                className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                                required
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className={`w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-emerald-600 text-white font-bold text-lg transition-opacity flex justify-center items-center space-x-2 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:opacity-90'}`}
                        >
                            <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                        </button>
                    </form>
                </motion.div>
            </div>

            {/* Success Popup */}
            <AnimatePresence>
                {showPopup && (
                    <motion.div
                        initial={{ opacity: 0, y: 50, x: '-50%' }}
                        animate={{ opacity: 1, y: 0, x: '-50%' }}
                        exit={{ opacity: 0, y: 50, x: '-50%' }}
                        className="fixed bottom-8 left-1/2 z-50 bg-slate-800/90 backdrop-blur-md border border-emerald-500/50 p-4 rounded-2xl shadow-2xl flex items-center space-x-4 min-w-[320px]"
                    >
                        <div className="p-2 bg-emerald-500/20 rounded-full text-emerald-400">
                            <CheckCircle2 size={24} />
                        </div>
                        <div className="flex-1">
                            <h4 className="text-white font-bold">Message Sent!</h4>
                            <p className="text-slate-400 text-sm">Thank you for reaching out.</p>
                        </div>
                        <button
                            onClick={() => setShowPopup(false)}
                            className="text-slate-400 hover:text-white transition-colors p-1"
                            title="Close modal"
                            type="button"
                        >
                            <X size={20} />
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Contact;
