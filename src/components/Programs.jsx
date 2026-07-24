import { motion } from 'framer-motion';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { ArrowLeft } from 'lucide-react';
import { programs } from '../data';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Programs() {
  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="programs" className="py-16 lg:py-20 bg-[#0d1117] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          className="text-center mb-12"
        >
          <span className="text-[#f97316] font-bold text-sm tracking-widest">برامجنا</span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black text-white mt-2">
            اختر برنامجك
          </h2>
          <p className="text-gray-400 mt-3 max-w-2xl mx-auto">
            برامج متنوعة تناسب جميع المستويات — من المبتدئ إلى المحترف
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {programs.map((program) => {
            const Icon = program.icon;
            return (
              <motion.div key={program.id} variants={itemVariants}>
                <Card className="group border-[#1e293b] bg-[#1e293b] hover:border-[#f97316]/40 transition-all duration-300 h-full overflow-hidden">
                  <div className="h-48 overflow-hidden">
                    <img
                      src={program.image}
                      alt={program.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <CardContent className="p-5">
                    <div className="w-10 h-10 bg-[#f97316]/10 rounded-lg flex items-center justify-center mb-3">
                      <Icon size={20} className="text-[#f97316]" />
                    </div>
                    <h3 className="font-heading font-bold text-lg text-white mb-2">{program.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed mb-4">{program.desc}</p>
                    <span className="text-[#f97316] text-sm font-bold hover:text-[#fdba74] transition-colors inline-flex items-center gap-1">
                      اعرف أكثر <ArrowLeft size={14} />
                    </span>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
