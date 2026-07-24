import { Dumbbell, Phone, MapPin, ChevronUp, Flame } from 'lucide-react';
import { siteInfo } from '../data';

const quickLinks = [
  { label: 'الرئيسية', href: '#home' },
  { label: 'البرامج', href: '#programs' },
  { label: 'الجدول', href: '#schedule' },
  { label: 'المدربون', href: '#trainers' },
  { label: 'الأسعار', href: '#pricing' },
  { label: 'اتصل بنا', href: '#contact' },
];

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-[#070a0e] text-white border-t border-[#1e293b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="text-right">
            <div className="flex items-center gap-2 mb-3 justify-start">
              <div className="w-10 h-10 bg-[#f97316] rounded-xl flex items-center justify-center">
                <Dumbbell size={20} className="text-white" />
              </div>
              <span className="font-heading text-xl font-bold text-white">{siteInfo.name}</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              أقوى نادي رياضي في البصرة — أحدث الأجهزة، مدربون محترفون، أجواء تحفيزية. حول جسدك إلى آلة حديدية.
            </p>
            <div className="flex gap-2 mt-4 justify-start">
              {['IG', 'FB', 'YT'].map((s) => (
                <a key={s} href="#" className="w-9 h-9 bg-[#1e293b] rounded-lg flex items-center justify-center hover:bg-[#f97316] transition-colors text-xs text-gray-400 hover:text-white font-bold">
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="text-right">
            <h3 className="font-heading text-base font-bold mb-4">روابط سريعة</h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-gray-500 text-sm hover:text-[#f97316] transition-colors">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="text-right">
            <h3 className="font-heading text-base font-bold mb-4">معلومات التواصل</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <Phone size={15} className="text-[#f97316] mt-0.5" />
                <a href={`tel:${siteInfo.phone}`} className="text-gray-500 text-sm hover:text-white transition-colors">{siteInfo.phone}</a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={15} className="text-[#f97316] mt-0.5" />
                <span className="text-gray-500 text-sm">{siteInfo.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Flame size={15} className="text-[#f97316] mt-0.5" />
                <span className="text-gray-500 text-sm">{siteInfo.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#1e293b] mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-xs">© {new Date().getFullYear()} IRON GYM. جميع الحقوق محفوظة.</p>
          <button onClick={scrollToTop} className="flex items-center gap-1 text-gray-500 text-xs hover:text-[#f97316] transition-colors">
            العودة للأعلى <ChevronUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
