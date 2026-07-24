import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';
import { schedules } from '../data';

export default function Schedule() {
  return (
    <section id="schedule" className="py-16 lg:py-20 bg-[#0a0e14] relative">
      {/* Top divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-l from-transparent via-[#f97316]/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          className="text-center mb-12"
        >
          <span className="text-[#f97316] font-bold text-sm tracking-widest">الجدول الأسبوعي</span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black text-white mt-2">
            جدول التمارين
          </h2>
          <p className="text-gray-400 mt-3">خطط أسبوعك واختر الوقت المناسب لك</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          className="overflow-x-auto"
        >
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="border-b border-[#1e293b]">
                <th className="p-4 text-[#f97316] font-bold font-heading text-sm">اليوم</th>
                <th className="p-4 text-[#f97316] font-bold font-heading text-sm">6:00 ص</th>
                <th className="p-4 text-[#f97316] font-bold font-heading text-sm">10:00 ص</th>
                <th className="p-4 text-[#f97316] font-bold font-heading text-sm">4:00 م</th>
                <th className="p-4 text-[#f97316] font-bold font-heading text-sm">7:00 م</th>
              </tr>
            </thead>
            <tbody>
              {schedules.map((day, i) => (
                <motion.tr
                  key={day.day}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ delay: i * 0.05 }}
                  className="border-b border-[#1e293b]/50 hover:bg-[#1e293b]/30 transition-colors"
                >
                  <td className="p-4 font-bold text-white font-heading">{day.day}</td>
                  {[0, 1, 2, 3].map((idx) => (
                    <td key={idx} className="p-4">
                      {day.classes[idx] ? (
                        <div>
                          <div className="text-white text-sm font-medium">{day.classes[idx].name}</div>
                          <div className="text-gray-500 text-xs mt-0.5">{day.classes[idx].trainer}</div>
                        </div>
                      ) : (
                        <span className="text-gray-600 text-xs">—</span>
                      )}
                    </td>
                  ))}
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
}
