import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Send } from 'lucide-react';
import { siteInfo } from '../data';
import { useState } from 'react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section id="contact" className="py-16 lg:py-20 bg-[#0d1117]">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="w-16 h-16 bg-[#f97316]/20 rounded-xl flex items-center justify-center mx-auto mb-4">
            <Send size={28} className="text-[#f97316]" />
          </div>
          <h2 className="font-heading text-3xl font-black text-white mb-2">تم إرسال رسالتك!</h2>
          <p className="text-gray-400">سنعود إليك في أقرب وقت. كن قوياً 💪</p>
          <Button variant="outline" className="mt-6" onClick={() => setSubmitted(false)}>إرسال رسالة أخرى</Button>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-16 lg:py-20 bg-[#0d1117]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            className="order-2 lg:order-1"
          >
            <span className="text-[#f97316] font-bold text-sm tracking-widest">تواصل معنا</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-black text-white mt-2 mb-4">ابدأ رحلتك اليوم</h2>
            <p className="text-gray-400 mb-8 leading-relaxed">
              تواصل معنا لزيارة النادي أو استفسار عن الباقات. فريقنا جاهز للإجابة على كل أسئلتك.
            </p>

            <div className="space-y-4">
              {[
                { label: 'الهاتف', value: siteInfo.phone, href: `tel:${siteInfo.phone}` },
                { label: 'العنوان', value: siteInfo.address },
                { label: 'ساعات العمل', value: siteInfo.hours, sub: siteInfo.friday },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-3 bg-[#1e293b] p-4 rounded-xl border border-[#1e293b]">
                  <div className="text-[#f97316] font-bold text-sm mt-0.5">{item.label}</div>
                  <div>
                    {item.href ? (
                      <a href={item.href} className="text-gray-300 text-sm hover:text-[#f97316] transition-colors">{item.value}</a>
                    ) : (
                      <p className="text-gray-300 text-sm">{item.value}</p>
                    )}
                    {item.sub && <p className="text-gray-600 text-xs mt-0.5">{item.sub}</p>}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            className="order-1 lg:order-2"
          >
            <form onSubmit={handleSubmit} className="bg-[#1e293b] border border-[#1e293b] rounded-2xl p-6 lg:p-8 space-y-4">
              <div className="text-right mb-2">
                <h3 className="font-heading font-bold text-xl text-white">أرسل لنا رسالة</h3>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="text-right space-y-1">
                  <Label className="text-gray-300">الاسم</Label>
                  <Input placeholder="اسمك الكامل" className="bg-[#0d1117] border-[#334155] text-white placeholder:text-gray-600 focus:border-[#f97316]" />
                </div>
                <div className="text-right space-y-1">
                  <Label className="text-gray-300">رقم الهاتف</Label>
                  <Input placeholder="07XX XXX XXXX" className="bg-[#0d1117] border-[#334155] text-white placeholder:text-gray-600 focus:border-[#f97316]" />
                </div>
              </div>
              <div className="text-right space-y-1">
                <Label className="text-gray-300">الرسالة</Label>
                <Textarea rows={4} placeholder="اكتب رسالتك هنا..." className="bg-[#0d1117] border-[#334155] text-white placeholder:text-gray-600 focus:border-[#f97316]" />
              </div>
              <Button size="lg" className="w-full">
                <Send size={18} />
                إرسال
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
