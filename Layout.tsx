import React, { ReactNode, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ChevronRight } from "lucide-react";

export default function Layout({ children }: { children: ReactNode }) {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "Features", path: "/features" },
    { name: "Dashboard", path: "/feature/analytics" },
    { name: "About", path: "/#about" },
    { name: "Roadmap", path: "/#roadmap" },
    { name: "Pricing", path: "/#pricing" },
    { name: "Founder", path: "/founder" },
  ];
  return (
    <div className="min-h-screen selection:bg-cyan-accent/30 selection:text-cyan-accent">
      {/* Development Banner */}
      <div className="bg-orange-500 text-white text-[10px] font-black py-2 px-4 text-center uppercase tracking-[0.2em] fixed top-0 w-full z-[60] flex items-center justify-center gap-3 shadow-lg">
        <span className="animate-pulse">●</span>
        ARSA FIT AI is currently in active development — Not yet ready for full release
        <span className="animate-pulse">●</span>
      </div>

      {/* Navbar */}
      <nav className="fixed top-12 md:top-10 w-full z-50 px-4">
        <div className="max-w-7xl mx-auto bg-white/80 backdrop-blur-md border border-slate-200 rounded-2xl shadow-sm">
          <div className="px-6 py-4 flex justify-between items-center">
            <Link to="/" className="flex items-center gap-3 group">
              <img src="/logo.jpeg" alt="ARSA FIT AI Logo" className="w-10 h-10 md:w-12 md:h-12 object-contain group-hover:scale-110 transition-transform" referrerPolicy="no-referrer" />
              <span className="text-lg md:text-xl font-bold tracking-tighter">ARSA <span className="text-cyan-accent">FIT AI</span></span>
            </Link>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
              {navLinks.map((link) => (
                <Link key={link.name} to={link.path} className="hover:text-cyan-accent transition-colors">{link.name}</Link>
              ))}
              <Link to="/#contact" className="btn-cyan py-2 px-5 text-xs">Request Demo</Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button 
              className="md:hidden p-2 text-slate-600 hover:text-cyan-accent transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Nav Dropdown */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="md:hidden border-t border-slate-100 overflow-hidden"
              >
                <div className="px-6 py-8 flex flex-col gap-6">
                  {navLinks.map((link) => (
                    <Link 
                      key={link.name} 
                      to={link.path} 
                      className="text-lg font-bold text-slate-900 flex items-center justify-between group"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {link.name}
                      <ChevronRight size={18} className="text-slate-300 group-hover:text-cyan-accent transition-colors" />
                    </Link>
                  ))}
                  <Link 
                    to="/#contact" 
                    className="btn-cyan py-4 text-center text-sm"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Request Demo
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>

      <main className="pt-28">
        {children}
      </main>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <img src="/logo.jpeg" alt="ARSA FIT AI Logo" className="w-10 h-10 object-contain" referrerPolicy="no-referrer" />
            <span className="font-bold tracking-tighter">ARSA <span className="text-cyan-accent">FIT AI</span></span>
          </div>
          <div className="flex gap-8 text-sm text-slate-400">
            <a href="#" className="hover:text-cyan-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-cyan-accent transition-colors">Terms of Service</a>
            <a href="mailto:aryansatapara@arsafitai.com" className="hover:text-cyan-accent transition-colors">aryansatapara@arsafitai.com</a>
          </div>
          <div className="text-sm text-slate-300">
            © 2026 ARSA FIT AI. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
