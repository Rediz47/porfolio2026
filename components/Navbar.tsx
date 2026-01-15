import React, { useState, useEffect, useRef } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Home, User, Briefcase, Snowflake } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { NavItem } from '../types';

const navItems: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Projects', path: '/projects' },
];

const navIcons = {
  Home: <Home size={16} />,
  About: <User size={16} />,
  Projects: <Briefcase size={16} />,
};

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isSnowing, setIsSnowing] = useState(false);
  const location = useLocation();

  const snowIntervalRef = useRef<number | null>(null);
  const snowStyleRef = useRef<HTMLStyleElement | null>(null);
  const snowFadeTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  useEffect(() => {
    const FADE_MS = 900;

    const getOrCreateContainer = () => {
      let snowContainer = document.getElementById('snow-container') as HTMLDivElement | null;
      if (!snowContainer) {
        snowContainer = document.createElement('div');
        snowContainer.id = 'snow-container';
        snowContainer.style.cssText = `
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 9999;
          overflow: hidden;
          opacity: 1;
          transition: opacity ${FADE_MS}ms ease;
        `;
        document.body.appendChild(snowContainer);
      }
      return snowContainer;
    };

    const ensureStyle = () => {
      if (snowStyleRef.current) return;
      const style = document.createElement('style');
      style.setAttribute('data-snow-style', 'true');
      style.textContent = `
        @keyframes fall {
          to {
            transform: translateY(100vh) rotate(360deg);
          }
        }
      `;
      document.head.appendChild(style);
      snowStyleRef.current = style;
    };

    const createSnowflake = (snowContainer: HTMLDivElement) => {
      const snowflake = document.createElement('div');
      snowflake.style.cssText = `
        position: absolute;
        top: -10px;
        left: ${Math.random() * 100}%;
        width: 6px;
        height: 6px;
        background: white;
        border-radius: 50%;
        opacity: 0.9;
        box-shadow: 0 0 2px rgba(255,255,255,0.8);
        animation: fall ${5 + Math.random() * 3}s linear;
      `;
      snowContainer.appendChild(snowflake);

      window.setTimeout(() => {
        snowflake.remove();
      }, 8000);
    };

    if (snowFadeTimeoutRef.current) {
      window.clearTimeout(snowFadeTimeoutRef.current);
      snowFadeTimeoutRef.current = null;
    }

    if (isSnowing) {
      const snowContainer = getOrCreateContainer();
      snowContainer.style.opacity = '1';

      ensureStyle();

      if (snowIntervalRef.current) {
        window.clearInterval(snowIntervalRef.current);
        snowIntervalRef.current = null;
      }
      snowIntervalRef.current = window.setInterval(() => createSnowflake(snowContainer), 200);
    } else {
      if (snowIntervalRef.current) {
        window.clearInterval(snowIntervalRef.current);
        snowIntervalRef.current = null;
      }

      const existing = document.getElementById('snow-container') as HTMLDivElement | null;
      if (existing) {
        existing.style.opacity = '0';
        snowFadeTimeoutRef.current = window.setTimeout(() => {
          existing.remove();

          if (snowStyleRef.current) {
            snowStyleRef.current.remove();
            snowStyleRef.current = null;
          }

          snowFadeTimeoutRef.current = null;
        }, FADE_MS);
      } else {
        if (snowStyleRef.current) {
          snowStyleRef.current.remove();
          snowStyleRef.current = null;
        }
      }
    }

    return () => {
      if (snowIntervalRef.current) {
        window.clearInterval(snowIntervalRef.current);
        snowIntervalRef.current = null;
      }
      if (snowFadeTimeoutRef.current) {
        window.clearTimeout(snowFadeTimeoutRef.current);
        snowFadeTimeoutRef.current = null;
      }
    };
  }, [isSnowing]);

  return (
    <>
      {/* Desktop Floating Nav */}
      <motion.div 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-6 left-1/2 -translate-x-1/2 z-40 hidden md:block w-[85%] max-w-3xl"
      >
        <div className={`
          relative px-4 py-3 rounded-full flex items-center justify-between
          transition-all duration-300 border
          ${scrolled 
            ? 'bg-zinc-900/80 backdrop-blur-xl border-white/10 shadow-lg shadow-black/20' 
            : 'bg-transparent border-transparent'
          }
        `}>
           {/* Background blur for non-scrolled state if needed, but keeping it clean for transparency */}
           {!scrolled && <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-transparent -z-10 rounded-full blur-xl" />}

          <NavLink to="/" className="text-xl font-bold tracking-tighter text-white uppercase">
            LP
          </NavLink>

          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-full border border-white/5 backdrop-blur-sm">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className="relative px-5 py-2 rounded-full text-sm font-medium transition-colors z-10"
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.div
                          layoutId="nav-pill"
                          className="absolute inset-0 bg-zinc-800 rounded-full"
                          transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                        />
                      )}
                      <span className={`relative z-10 ${isActive ? 'text-white' : 'text-zinc-400 hover:text-white'} flex items-center gap-2`}>
                        {navIcons[item.label as keyof typeof navIcons]}
                        {item.label}
                      </span>
                    </>
                  )}
                </NavLink>
              );
            })}
          </div>

          <button
            onClick={() => setIsSnowing(!isSnowing)}
            className="p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
            title="Toggle Snow"
          >
            <Snowflake size={18} />
          </button>
        </div>
      </motion.div>

      {/* Mobile Nav Header */}
      <div className="md:hidden fixed top-0 left-0 w-full z-40 px-6 py-4 flex justify-between items-center bg-background/80 backdrop-blur-md border-b border-white/5">
        <NavLink to="/" className="text-xl font-bold tracking-tighter text-white uppercase">
          Luka
        </NavLink>
        <button
          className="text-zinc-400 hover:text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100vh' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed inset-0 z-30 bg-black pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6">
              {navItems.map((item, i) => (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <NavLink
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `text-3xl font-bold tracking-tight transition-colors flex items-center gap-3 ${
                        isActive ? 'text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary' : 'text-zinc-500'
                      }`
                    }
                  >
                    {navIcons[item.label as keyof typeof navIcons]}
                    {item.label}
                  </NavLink>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;