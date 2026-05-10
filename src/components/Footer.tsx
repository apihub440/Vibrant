import { GraduationCap, Github, Twitter, MessageSquare } from 'lucide-react';

export function Footer() {
  return (
    <footer className="px-6 py-20 border-t border-white/5 relative bg-black/50">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        <div className="flex items-center gap-3 mb-8 opacity-80">
          <img src="https://i.ibb.co/Vh8zmLL/file-00000000985871fd87e64518bd8819ed.png" className="w-10 h-10 object-contain" alt="ExamCrushers" />
          <span className="font-display font-bold text-xl tracking-tight gradient-text">
            ExamCrushers
          </span>
        </div>
 
        <nav className="flex flex-wrap justify-center gap-x-12 gap-y-6 mb-12">
          {['Home', 'Courses', 'About', 'Privacy', 'Terms'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium text-white/40 hover:text-white transition-colors"
            >
              {item}
            </a>
          ))}
        </nav>
 
        <div className="flex items-center gap-6 mb-12">
          {[
            { icon: Twitter, label: 'Twitter' },
            { icon: Github, label: 'Github' },
            { icon: MessageSquare, label: 'Discord' }
          ].map((social) => (
            <a 
              key={social.label}
              href="#"
              className="w-10 h-10 rounded-full glass flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 transition-all"
              aria-label={social.label}
            >
              <social.icon className="w-5 h-5" />
            </a>
          ))}
        </div>
 
        <div className="text-white/20 text-xs font-medium uppercase tracking-[0.2em] space-y-4">
          <div className="inline-flex items-center gap-2 border border-white/5 px-4 py-2 rounded-full">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Owned & Developed by SHIVAM SUNGH BHUMIHAR
          </div>
          <p>© 2026 ExamCrushers. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
