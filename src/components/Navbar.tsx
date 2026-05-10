import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Send, GraduationCap, Menu, X } from 'lucide-react';
import { cn } from '../lib/utils';

interface NavbarProps {
  onOpenModal: () => void;
}

export function Navbar({ onOpenModal }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-300 px-6 py-4",
        scrolled ? "glass py-3" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3 group"
        >
          <div className="w-12 h-12 flex items-center justify-center group-hover:scale-110 transition-transform">
            <img src="https://i.ibb.co/Vh8zmLL/file-00000000985871fd87e64518bd8819ed.png" className="w-full h-full object-contain" alt="ExamCrushers" />
          </div>
          <h1 className="text-xl font-display font-bold gradient-text tracking-tight">
            ExamCrushers
          </h1>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {['Home', 'Courses', 'About'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium text-white/70 hover:text-cosmic-accent transition-colors"
            >
              {item}
            </a>
          ))}
          <button 
            onClick={onOpenModal}
            className="flex items-center gap-2 gradient-bg px-5 py-2 rounded-full font-semibold text-sm hover:translate-y-[-2px] hover:shadow-lg transition-all active:scale-95"
          >
            <Send className="w-4 h-4" />
            Join Community
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full glass md:hidden flex flex-col items-center gap-6 py-8 border-t border-white/5"
        >
          {['Home', 'Courses', 'About'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="text-lg font-medium text-white/80"
              onClick={() => setMobileMenuOpen(false)}
            >
              {item}
            </a>
          ))}
          <button 
            onClick={() => {
              onOpenModal();
              setMobileMenuOpen(false);
            }}
            className="flex items-center gap-2 gradient-bg px-8 py-3 rounded-full font-semibold text-lg"
          >
            <Send className="w-5 h-5" />
            Join Community
          </button>
        </motion.div>
      )}
    </nav>
  );
}
