import React from 'react';
import { motion, useScroll, useTransform, Variants } from 'framer-motion';
import { ChevronDown, Palette, Cpu, Layers, ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

import ecomImg from './ecom.jpg';

// --- ANIMATION VARIANTS ---
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } 
  }
};

const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -60 },
  visible: { 
    opacity: 1, 
    x: 0, 
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } 
  }
};

const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 60 },
  visible: { 
    opacity: 1, 
    x: 0, 
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } 
  }
};

const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2
    }
  }
};

// --- TEXT REVEAL VARIANTS ---
const headingContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3
    }
  }
};

const headingItem: Variants = {
  hidden: { y: "110%", opacity: 0, rotate: 3 },
  visible: { 
    y: "0%", 
    opacity: 1, 
    rotate: 0,
    transition: { 
      duration: 1.2, 
      ease: [0.16, 1, 0.3, 1] 
    } 
  }
};

const subHeadingContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.02,
      delayChildren: 1.2 // Starts after heading
    }
  }
};

const subHeadingItem: Variants = {
  hidden: { y: 10, opacity: 0, filter: "blur(4px)" },
  visible: { 
    y: 0, 
    opacity: 1, 
    filter: "blur(0px)",
    transition: { 
      duration: 0.5, 
      ease: "easeOut" 
    } 
  }
};

const Marquee = () => {
  const techs = ["REACT", "TYPESCRIPT", "HTML", "TAILWIND", "NODE.JS", "CSS", "THREE.JS", "WEBGL", "AI INTEGRATION"];
  
  return (
    <div className="relative w-full overflow-hidden bg-white/5 border-y border-white/5 py-4 backdrop-blur-sm">
      <div className="flex w-[200%] animate-marquee">
        {[...techs, ...techs].map((tech, i) => (
          <div key={i} className="flex items-center justify-center min-w-[200px] md:min-w-[300px]">
            <span className="text-lg md:text-xl font-bold text-zinc-500/50 tracking-[0.2em]">{tech}</span>
          </div>
        ))}
      </div>
      <div className="absolute top-0 left-0 h-full w-20 bg-gradient-to-r from-background to-transparent z-10" />
      <div className="absolute top-0 right-0 h-full w-20 bg-gradient-to-l from-background to-transparent z-10" />
    </div>
  );
};

const ExpertiseCard = ({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) => (
  <motion.div
    variants={fadeInUp}
    className="p-8 rounded-3xl bg-zinc-900/50 border border-white/5 hover:border-primary/30 transition-colors group"
  >
    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-zinc-400 group-hover:text-primary group-hover:scale-110 transition-all duration-300 mb-6 border border-white/5">
      <Icon size={24} />
    </div>
    <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
    <p className="text-zinc-400 leading-relaxed text-sm">{desc}</p>
  </motion.div>
);

const Home: React.FC = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -200]);

  // Subheading content broken down for word-by-word reveal
  const subheadingPhrases = [
    { text: "I craft digital experiences that combine", highlight: false },
    { text: " precision engineering", highlight: true },
    { text: " with", highlight: false },
    { text: " artistic motion.", highlight: true },
    { text: " Focused on building the web of tomorrow.", highlight: false }
  ];

  return (
    <div className="flex flex-col w-full relative overflow-hidden">
      {/* --- HERO SECTION --- */}
      <section className="relative h-screen flex flex-col items-center justify-center px-6">
        {/* Dynamic Background */}
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
           <div className="absolute inset-0 bg-background noise-bg" />
           <motion.div style={{ y: y1 }} className="absolute top-0 left-[20%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] mix-blend-screen opacity-40 animate-blob" />
           <motion.div style={{ y: y2 }} className="absolute bottom-0 right-[20%] w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px] mix-blend-screen opacity-40 animate-blob animation-delay-2000" />
        </div>

        {/* Left Side Elements (Socials) */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="hidden md:flex flex-col absolute left-8 bottom-0 top-0 justify-center gap-8 z-20"
        >
          <div className="h-20 w-[1px] bg-gradient-to-b from-transparent to-zinc-700 mx-auto" />
          <div className="flex flex-col gap-6 text-zinc-400">
            <a href="https://github.com/Rediz47" className="hover:text-white hover:scale-110 transition-all"><Github size={20} /></a>
            <a href="https://www.linkedin.com/in/luka-chokheli-330380373/" className="hover:text-white hover:scale-110 transition-all"><Linkedin size={20} /></a>
          </div>
          <div className="h-20 w-[1px] bg-gradient-to-b from-zinc-700 to-transparent mx-auto" />
        </motion.div>

        {/* Right Side Elements (Contact) */}
        <motion.div 
           initial={{ opacity: 0, x: 20 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ delay: 1.2, duration: 1 }}
           className="hidden md:flex flex-col absolute right-8 bottom-0 top-0 justify-center items-center gap-8 z-20"
        >
           <div className="h-20 w-[1px] bg-gradient-to-b from-transparent to-zinc-700" />
           <div className="writing-vertical-rl text-xs tracking-[0.2em] text-zinc-500 font-mono uppercase transform rotate-360 hover:text-white transition-colors cursor-pointer">
             UI⏐UX
           </div>
           <div className="h-20 w-[1px] bg-gradient-to-b from-zinc-700 to-transparent" />
        </motion.div>

        {/* Main Center Content */}
        <div className="text-center max-w-5xl mx-auto z-10">
          <div className="mb-8 flex justify-center">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="px-5 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-xs font-semibold tracking-widest text-zinc-300 uppercase shadow-[0_0_20px_rgba(255,255,255,0.05)]"
            >
              Luka • 16 Years Old
            </motion.div>
          </div>
          
          <motion.h1 
            variants={headingContainer}
            initial="hidden"
            animate="visible"
            className="text-6xl md:text-9xl font-bold tracking-tighter text-white mb-8 leading-[0.9]"
          >
            <div className="overflow-hidden pb-2">
              <motion.div variants={headingItem}>Front-End</motion.div>
            </div>
            <div className="overflow-hidden pb-4"> {/* Extra padding for gradient descenders */}
              <motion.div variants={headingItem}>
                <span className="text-transparent bg-clip-text bg-gradient-to-b from-zinc-200 to-zinc-600">Developer.</span>
              </motion.div>
            </div>
          </motion.h1>

          <motion.p 
            variants={subHeadingContainer}
            initial="hidden"
            animate="visible"
            className="text-lg md:text-2xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed font-light flex flex-wrap justify-center gap-[0.25em]"
          >
            {subheadingPhrases.map((phrase, i) => (
              phrase.text.trim().split(" ").map((word, j) => (
                <motion.span 
                  key={`${i}-${j}`} 
                  variants={subHeadingItem}
                  className={phrase.highlight ? "text-white font-medium" : ""}
                >
                  {word}
                </motion.span>
              ))
            ))}
          </motion.p>

          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 2.2, duration: 0.8 }} // Delayed to appear after text finishes
             className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link
              to="/projects"
              className="group relative px-8 py-4 bg-white text-black font-semibold rounded-full overflow-hidden transition-transform active:scale-95 shadow-lg shadow-white/10"
            >
              <div className="absolute inset-0 bg-zinc-200 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300" />
              <span className="relative flex items-center gap-2">
                See My Work <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
            <Link
              to="/about"
              className="px-8 py-4 text-zinc-300 font-medium hover:text-white transition-colors flex items-center gap-2 group"
            >
              More About Me <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </motion.div>
        </div>

        {/* Scroll Hint */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
            <ChevronDown className="text-zinc-600" />
          </motion.div>
        </motion.div>
      </section>

      {/* --- MARQUEE SECTION --- */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={fadeInUp}
      >
        <Marquee />
      </motion.div>

      {/* --- EXPERTISE SECTION --- */}
      <section className="py-32 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="mb-16 md:flex justify-between items-end">
              <div>
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Beyond <span className="text-zinc-500">Code</span></h2>
                <p className="text-zinc-400 max-w-md">I don’t just write code — I build complete products and care about how they actually feel and perform. My work focuses on three main areas.</p>
              </div>
              <Link to="/about" className="hidden md:flex items-center gap-2 text-primary hover:text-white transition-colors mt-4 md:mt-0">
                View full skill stack <ArrowRight size={16}/>
              </Link>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              <ExpertiseCard 
                icon={Palette}
                title="UI/UX Architecture"
                desc="I turn designs into clean, responsive interfaces that look right on any screen. I work closely with Figma designs and focus on smooth animations and accessibility from start."
              />
               <ExpertiseCard 
                icon={Cpu}
                title="Performance First"
                desc="I care a lot about speed and user experience. I optimize loading times and Core Web Vitals using modern tools like code splitting, smart bundling, and server-side rendering when needed."
              />
               <ExpertiseCard 
                icon={Layers}
                title="Scalable Systems"
                desc="I write clean, type-safe code that’s easy to maintain and grow. I focus on reusable components, custom hooks, and clear state management so projects stay organized as they scale."
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- FEATURED PROJECT TEASER --- */}
      <section className="py-20 px-6 bg-white/5 border-y border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInLeft}
            className="flex-1 space-y-8 z-10"
          >
            <span className="text-primary font-mono text-sm tracking-wider uppercase">Currently Working</span>
            <h2 className="text-4xl md:text-6xl font-bold text-white">E Commerce Web</h2>
            <p className="text-zinc-400 text-lg leading-relaxed">
             A modern e-commerce website that will focus on clean design, smooth animations, and a fast shopping experience.  
It will be built with performance, usability, and scalability in mind.

            </p>
            <div className="flex flex-wrap gap-3">
              {['React', 'TypeScript', 'Tailwind',].map(tag => (
                <span key={tag} className="px-3 py-1 bg-black/40 border border-white/10 rounded text-sm text-zinc-300">{tag}</span>
              ))}
            </div>
            
          </motion.div>
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInRight}
            className="flex-1 relative aspect-[3/2] max-h-[320px]"
          >
             <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-3xl blur-2xl -z-10" />
             <div className="w-full h-full bg-zinc-900 border border-white/10 rounded-3xl overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-700 ease-out">
               <img 
                 src={ecomImg} 
                 alt="Project Preview" 
                 className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
               />
             </div>
          </motion.div>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="py-32 px-6 text-center">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Ready to start the next big thing?</h2>
          <p className="text-zinc-400 mb-10 text-lg">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, my inbox is always open.
          </p>
          
        </motion.div>
      </section>

    </div>
  );
};

export default Home;