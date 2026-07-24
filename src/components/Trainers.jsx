import { motion } from 'framer-motion';
import { Star, Award } from 'lucide-react';
import { trainers } from '../data';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Trainers() {
  return (
    <section id="trainers" className="py-16 lg:py-20 bg-[#0d1117]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          className="text-center mb-12"
        >
          <span className="text-[#f97316] font-bold text-sm tracking-widest">فريق التدريب</span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black text-white mt-2">
            المدربون
          </h2>
          <p className="text-gray-400 mt-3">نخبة من المدربين المحترفين لمرافقتك في رحلتك</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {trainers.map((trainer) => (
            <motion.div
              key={trainer.name}
              variants={itemVariants}
              className="group relative bg-[#1e293b] rounded-xl overflow-hidden border border-[#1e293b] hover:border-[#f97316]/30 transition-all duration-300"
            >
              <div className="h-64 overflow-hidden">
                <img
                  src={trainer.img}
                  alt={trainer.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="relative z-10 -mt-12 p-5 pt-0">
                <div className="bg-[#1e293b] rounded-xl p-4 border border-[#334155]">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-heading font-bold text-white">{trainer.name}</h3>
                      <p className="text-[#f97316] text-xs font-bold">{trainer.role}</p>
                    </div>
                    <span className="text-gray-500 text-xs bg-[#0d1117] px-2 py-1 rounded font-bold">{trainer.exp}</span>
                  </div>
                  <p className="text-gray-400 text-xs leading-relaxed">{trainer.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
