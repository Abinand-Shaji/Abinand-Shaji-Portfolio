import { motion } from 'framer-motion';

const Navbar = () => {
    const navItems = ['About', 'Skills', 'Projects', 'Services', 'Contact'];

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="fixed top-0 left-0 right-0 z-50 glass flex items-center justify-between px-8 py-4"
        >
            <div className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400">
                AS.
            </div>
            <div className="hidden md:flex space-x-8">
                {navItems.map((item) => (
                    <a
                        key={item}
                        href={`#${item.toLowerCase()}`}
                        className="text-slate-300 hover:text-white transition-colors duration-300 text-sm font-medium tracking-wide uppercase"
                    >
                        {item}
                    </a>
                ))}
            </div>
            <a
                href="#contact"
                className="px-6 py-2 rounded-full bg-gradient-to-r from-blue-600 to-emerald-600 text-white font-medium hover:opacity-90 transition-opacity"
            >
                Let's Talk
            </a>
        </motion.nav>
    );
};

export default Navbar;
