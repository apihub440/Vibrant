import { motion } from 'motion/react';
import { BookOpen, Users, Trophy, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const courses = [
  {
    id: 8,
    title: 'JEE 2028: 11th Class OG KOTA BATCH',
    image: 'https://appx-content-v2.classx.co.in/paid_course3/2026-04-02-0_8367698380827815.jpeg',
    badge: 'OG KOTA',
    isFree: true,
    teachers: ['N Avasthi Sir', 'MS Chouhan Sir', 'VK Jaiswal Sir', 'Pankaj Joshi Sir'],
    price: 'Free',
  },
  {
    id: 35,
    title: 'JEE 2028: 11th Class P1 Batch',
    image: 'https://appx-content-v2.classx.co.in/paid_course3/2026-05-08-0_09024109514555867.png',
    badge: 'MOST POPULAR',
    isFree: false,
    teachers: ['N Avasthi Sir', 'MS Chouhan Sir', 'VK Jaiswal Sir', 'Pankaj Joshi Sir'],
    price: '₹4,999',
    oldPrice: '₹7,000',
  },
];

export function Courses() {
  return (
    <section id="courses" className="px-6 py-32 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 px-4">
        <div>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 tracking-tight">
            Our <span className="gradient-text">Premium Batches</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl">
            Syllabus designed and delivered personally by the authors who defined JEE preparation in India.
          </p>
        </div>
        <div className="flex items-center gap-2 text-cosmic-accent font-semibold group cursor-pointer">
          View All Programs
          <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {courses.map((course, index) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            className="group relative glass rounded-[2rem] overflow-hidden hover:border-white/20 transition-all flex flex-col"
          >
            {/* Badge */}
            <div className="absolute top-6 right-6 z-10">
              <div className="gradient-bg text-[10px] font-bold tracking-widest px-4 py-2 rounded-full uppercase shadow-xl flex items-center gap-2">
                {course.badge === 'OG KOTA' ? <Trophy className="w-3 h-3" /> : <Users className="w-3 h-3" />}
                {course.badge}
              </div>
            </div>

            {/* Image Wrap */}
            <div className="aspect-video relative overflow-hidden">
              <img 
                src={course.image} 
                alt={course.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                onError={(e) => (e.currentTarget.src = 'https://i.ibb.co/Vh8zmLL/file-00000000985871fd87e64518bd8819ed.png')}
              />
              <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent opacity-60" />
            </div>

            {/* Content */}
            <div className="p-8 flex-1 flex flex-col">
              <h3 className="text-2xl font-bold mb-4 group-hover:text-cosmic-accent transition-colors leading-tight">
                {course.title}
              </h3>
              
              <div className="flex flex-wrap gap-2 mb-8">
                {course.teachers.map((teacher) => (
                  <span key={teacher} className="text-[10px] px-3 py-1.5 rounded-full bg-white/5 border border-white/5 text-white/50 uppercase font-bold tracking-wide">
                    {teacher}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex items-center justify-between pt-6 border-t border-white/5">
                <div className="flex flex-col">
                  {course.oldPrice && (
                    <span className="text-xs text-white/30 line-through mb-1">{course.oldPrice}</span>
                  )}
                  <span className={course.isFree ? "text-2xl font-black text-green-400" : "text-2xl font-black gradient-text"}>
                    {course.price}
                  </span>
                </div>
                <Link 
                  to={`/course/${course.id}`}
                  className="flex items-center gap-2 px-6 py-4 rounded-2xl bg-white/5 hover:bg-white/10 font-bold transition-all group/btn"
                >
                  <BookOpen className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                  Details
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
