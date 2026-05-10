import { motion } from 'motion/react';
import { Send, X, BellRing, ChevronRight } from 'lucide-react';

interface JoinModalProps {
  onClose: () => void;
}

export function JoinModal({ onClose }: JoinModalProps) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
      />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="glass relative w-full max-w-md p-8 md:p-12 rounded-[2.5rem] text-center overflow-hidden border-white/20"
      >
        {/* Glow Effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-cosmic-accent/20 blur-[80px] rounded-full -z-10" />

        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-white/50 hover:text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="mx-auto w-20 h-20 rounded-3xl gradient-bg flex items-center justify-center mb-8 cosmic-glow shadow-2xl">
          <Send className="text-white w-10 h-10 -mr-1 -mt-1" />
        </div>

        <h3 className="text-3xl font-display font-bold mb-4 tracking-tight">
          Join the <br /><span className="gradient-text">Legends Channel</span>
        </h3>
        
        <p className="text-white/60 mb-8 leading-relaxed">
          Get exclusive resources, solved examples, and direct insights from the OG authors on our official Telegram.
        </p>

        <div className="space-y-4">
          <a 
            href="https://examcrushers.in/CHANNEL" 
            target="_blank" 
            rel="noopener noreferrer"
            onClick={onClose}
            className="flex items-center justify-between w-full gradient-bg p-5 rounded-2xl font-bold group hover:translate-y-[-2px] transition-all shadow-[0_10px_30px_-5px_rgba(0,210,255,0.4)]"
          >
            <div className="flex items-center gap-3">
              <Send className="w-5 h-5" />
              Join Now
            </div>
            <ChevronRight className="group-hover:translate-x-1 transition-transform" />
          </a>
          
          <button 
            className="flex items-center justify-center gap-2 w-full p-4 rounded-2xl text-white/50 hover:text-white hover:bg-white/5 transition-all text-sm font-medium"
          >
            <BellRing className="w-4 h-4" />
            Enable Live Notifications
          </button>
        </div>

        <p className="mt-8 text-[10px] uppercase tracking-widest text-white/30 font-bold">
          Official ExamCrushers Community
        </p>
      </motion.div>
    </div>
  );
}
