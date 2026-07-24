import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { ArrowLeft, Flame } from 'lucide-react';

export default function Hero() {
  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
      {/* Background image + dark overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=90"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-[#0d1117]" />
      </div>

      {/* Orange glow accent */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#f97316]/10 rounded-full blur-[120px]" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-flex items-center gap-2 text-[#f97316] font-bold text-sm tracking-widest mb-4 border border-[#f97316]/30 px-4 py-1.5 rounded">
            <Flame size={14} />
            IRON GYM
          </span>
          
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-7xl font-black text-white leading-tight mb-4">
            حول{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-l from-[#f97316] to-[#fdba74]">
              جسدك
            </span>
            <br />
            إلى آلة حديدية
          </h1>

          <p className="text-gray-400 text-base lg:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            أحدث الأجهزة، مدربون محترفون، أجواء تحفيزية. انضم لأقوى نادي رياضي في البصرة
            وحقق أقصى استفادة من وقتك وجهدك.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="xl" onClick={() => scrollTo('#pricing')}>
              ابدأ الآن <ArrowLeft size={18} />
            </Button>
            <Button variant="outline" size="xl" onClick={() => scrollTo('#programs')}>
              تعرف على برامجنا
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
