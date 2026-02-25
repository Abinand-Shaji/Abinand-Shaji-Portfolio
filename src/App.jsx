import React, { Suspense } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Services from './components/Services';
import Contact from './components/Contact';
import Scene from './components/Scene';

function App() {
  return (
    <div className="relative w-full h-full min-h-screen bg-slate-900 selection:bg-blue-500/30 font-sans">
      {/* 3D Canvas Background */}
      <div className="fixed inset-0 z-0">
        <Suspense fallback={<div className="w-full h-full bg-slate-900" />}>
          <Scene />
        </Suspense>
      </div>

      {/* Main Content Overlay */}
      <div className="relative z-10 w-full">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Services />
          <Contact />
        </main>

        <footer className="py-8 text-center border-t border-slate-800/50 text-slate-500 glass mt-20 relative z-10">
          <p>© {new Date().getFullYear()} Abinand Shaji. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
