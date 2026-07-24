import { motion } from 'framer-motion';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Check, Dumbbell, Zap, Crown } from 'lucide-react';
import { plans } from '../data';

const tierIcons = [Dumbbell, Zap, Crown];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Pricing() {
  return (
    <section id="pricing" className="py-16 lg:py-20 bg-[#0a0e14] relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-l from-transparent via-[#f97316]/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          className="text-center mb-12"
        >
          <span className="text-[#f97316] font-bold text-sm tracking-widest">الباقات والأسعار</span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black text-white mt-2">
            اختر باقتك
          </h2>
          <p className="text-gray-400 mt-3">باقات مرنة تناسب احتياجاتك وميزانيتك</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto"
        >
          {plans.map((plan, i) => {
            const Icon = tierIcons[i];
            return (
              <motion.div key={plan.name} variants={itemVariants} className="relative">
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
                    <span className="bg-[#f97316] text-white text-xs font-bold px-4 py-1.5 rounded-full">
                      الأكثر طلباً
                    </span>
                  </div>
                )}
                <Card
                  className={`h-full border ${
                    plan.popular
                      ? 'border-[#f97316] bg-[#1e293b] shadow-lg shadow-[#f97316]/10'
                      : 'border-[#1e293b] bg-[#1e293b] hover:border-[#f97316]/20'
                  } transition-all duration-300 pt-8`}
                >
                  <CardContent className="p-6 text-center">
                    <div className={`w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4 ${
                      plan.popular ? 'bg-[#f97316]' : 'bg-[#0d1117]'
                    }`}>
                      <Icon size={24} className="text-white" />
                    </div>
                    <h3 className="font-heading font-black text-xl text-white">{plan.name}</h3>
                    <div className="mt-4 mb-6">
                      <span className="text-4xl font-black text-white">{plan.price}</span>
                      <span className="text-gray-400 text-sm block">/{plan.period}</span>
                    </div>
                    <ul className="text-right space-y-3 mb-8">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-center gap-2.5 text-sm text-gray-300">
                          <Check size={16} className="text-[#f97316] flex-shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <Button
                      variant={plan.popular ? 'default' : 'outline'}
                      size="lg"
                      className="w-full"
                    >
                      {plan.popular ? 'اختر الباقة' : 'اشترك الآن'}
                    </Button>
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
