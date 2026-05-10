import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, ExternalLink } from 'lucide-react';

export function ChannelPopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Show popup shortly after visit
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleJoin = () => {
    window.open('https://ExamCrushers.in/CHANNEL', '_blank');
    setIsOpen(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-100 flex items-center justify-center p-6 bg-black/60 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="glass relative w-full max-w-sm rounded-[2.5rem] p-8 border-white/20 overflow-hidden text-center cosmic-glow shadow-2xl"
          >
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 p-2 hover:bg-white/10 rounded-full transition-all text-white/40 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-20 h-20 mx-auto mb-6 rounded-3xl gradient-bg flex items-center justify-center shadow-lg transform -rotate-6">
              <Send className="text-white w-10 h-10 fill-white" />
            </div>

            <h2 className="text-2xl font-display font-black mb-3 tracking-tight">
              Join Official <span className="gradient-text">Channel</span>
            </h2>
            
            <p className="text-white/60 text-sm mb-8 leading-relaxed">
              Get instant updates, free study material, and personal guidance from Shivam Singh Bhumihar.
            </p>

            <div className="space-y-3">
              <button
                onClick={handleJoin}
                className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl gradient-bg font-bold text-lg hover:scale-[1.02] active:scale-95 transition-all shadow-[0_10px_20px_-5px_rgba(0,210,255,0.4)]"
              >
                Join Now @Telegram
                <ExternalLink className="w-5 h-5" />
              </button>
              
              <button
                onClick={() => setIsOpen(false)}
                className="w-full py-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 text-white/40 text-sm font-bold transition-all"
              >
                Maybe later
              </button>
            </div>

            <p className="mt-6 text-[10px] text-white/20 uppercase tracking-widest font-black">
              ExamCrushers.in/CHANNEL
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
