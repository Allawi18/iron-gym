import { Dumbbell, Heart, Zap, Target, Flame, Calendar, Clock, User, Star } from 'lucide-react';

export const siteInfo = {
  name: 'آيرون جيم',
  nameEn: 'IRON GYM',
  tagline: 'نادي رياضي متكامل',
  phone: '0771 111 2222',
  address: 'البصرة، شارع الكورنيش',
  email: 'info@irongym.iq',
  hours: 'السبت - الخميس: 6:00 ص - 11:00 م',
  friday: 'الجمعة: 2:00 م - 8:00 م',
};

export const navLinks = [
  { id: 'home', label: 'الرئيسية', href: '#home' },
  { id: 'programs', label: 'البرامج', href: '#programs' },
  { id: 'schedule', label: 'الجدول', href: '#schedule' },
  { id: 'trainers', label: 'المدربون', href: '#trainers' },
  { id: 'pricing', label: 'الأسعار', href: '#pricing' },
  { id: 'contact', label: 'اتصل بنا', href: '#contact' },
];

export const programs = [
  {
    id: 1,
    title: 'بناء الأجسام',
    desc: 'برنامج متكامل لبناء العضلات وزيادة الكتلة بأحدث التقنيات والمعدات',
    icon: Dumbbell,
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=90',
  },
  {
    id: 2,
    title: 'الكارديو والحرق',
    desc: 'تمارين هوائية مكثفة لحرق الدهون وتحسين صحة القلب واللياقة',
    icon: Heart,
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=90',
  },
  {
    id: 3,
    title: 'الكروس فت',
    desc: 'تدريبات وظيفية عالية الكثافة تجمع بين القوة والسرعة والتحمل',
    icon: Zap,
    image: 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=800&q=90',
  },
  {
    id: 4,
    title: 'تمارين الحديد',
    desc: 'رفع الأثقال الأولمبي وتقوية العضلات الأساسية بأشراف خبراء',
    icon: Target,
    image: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=800&q=90',
  },
];

export const schedules = [
  { day: 'السبت', classes: [{ time: '6:00 ص', name: 'تمارين صباحية', trainer: 'أحمد' }, { time: '10:00 ص', name: 'كروس فت', trainer: 'سارة' }, { time: '4:00 م', name: 'كارديو', trainer: 'محمد' }, { time: '7:00 م', name: 'رفع أثقال', trainer: 'أحمد' }] },
  { day: 'الأحد', classes: [{ time: '6:00 ص', name: 'تمارين صباحية', trainer: 'علي' }, { time: '10:00 ص', name: 'يوغا وتأمل', trainer: 'نور' }, { time: '4:00 م', name: 'بناء أجسام', trainer: 'أحمد' }, { time: '7:00 م', name: 'سبينينغ', trainer: 'سارة' }] },
  { day: 'الإثنين', classes: [{ time: '6:00 ص', name: 'كارديو', trainer: 'محمد' }, { time: '10:00 ص', name: 'كروس فت', trainer: 'سارة' }, { time: '4:00 م', name: 'رفع أثقال', trainer: 'أحمد' }, { time: '7:00 م', name: 'تمارين وظيفية', trainer: 'علي' }] },
  { day: 'الثلاثاء', classes: [{ time: '6:00 ص', name: 'تمارين صباحية', trainer: 'علي' }, { time: '10:00 ص', name: 'يوغا', trainer: 'نور' }, { time: '4:00 م', name: 'بناء أجسام', trainer: 'أحمد' }, { time: '7:00 م', name: 'كارديو', trainer: 'محمد' }] },
  { day: 'الأربعاء', classes: [{ time: '6:00 ص', name: 'كروس فت', trainer: 'سارة' }, { time: '10:00 ص', name: 'سبينينغ', trainer: 'سارة' }, { time: '4:00 م', name: 'رفع أثقال', trainer: 'أحمد' }, { time: '7:00 م', name: 'يوغا', trainer: 'نور' }] },
  { day: 'الخميس', classes: [{ time: '6:00 ص', name: 'تمارين صباحية', trainer: 'علي' }, { time: '10:00 ص', name: 'كارديو', trainer: 'محمد' }, { time: '4:00 م', name: 'بناء أجسام', trainer: 'أحمد' }, { time: '7:00 م', name: 'سبينينغ', trainer: 'سارة' }] },
  { day: 'الجمعة', classes: [{ time: '2:00 م', name: 'تمارين حرة', trainer: 'فريق النادي' }, { time: '5:00 م', name: 'كروس فت', trainer: 'علي' }] },
];

export const trainers = [
  { name: 'أحمد السعدي', role: 'مدرب بناء أجسام', exp: '12 سنة', img: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400&q=90', desc: 'مدرب معتمد دولياً في بناء الأجسام ورفع الأثقال' },
  { name: 'سارة الناصر', role: 'مدربة كروس فت', exp: '8 سنوات', img: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&q=90', desc: 'بطلة كروس فت سابقة ومدربة معتمدة من المستوى الأول' },
  { name: 'محمد الجابر', role: 'مدرب كارديو', exp: '10 سنوات', img: 'https://images.unsplash.com/photo-1540569876036-acef26ee5beb?w=400&q=90', desc: 'أخصائي تمارين كارديو وإنقاص وزن بمناهج علمية حديثة' },
  { name: 'نور الياسري', role: 'مدربة يوغا', exp: '6 سنوات', img: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=400&q=90', desc: 'مدربة يوغا وتأمل معتمدة بخبرة دولية في العلاج الطبيعي' },
];

export const plans = [
  {
    name: 'بيسك',
    price: '25,000',
    period: 'شهرياً',
    popular: false,
    features: ['استخدام جميع الأجهزة', 'تمارين حرة', 'خزانة شخصية', 'مواقف مجانية'],
  },
  {
    name: 'برو',
    price: '45,000',
    period: 'شهرياً',
    popular: true,
    features: ['كل ميزات البيسك', 'جلسات مع مدرب', 'برنامج تغذية مخصص', 'دخول جميع الفصول', 'حجز مواعيد الأولوية'],
  },
  {
    name: 'بريميم',
    price: '75,000',
    period: 'شهرياً',
    popular: false,
    features: ['كل ميزات البرو', 'مدرب خاص', 'مساج شهري', 'بروتين شهري مجاني', 'عضوية VIP', 'دخول 24/7'],
  },
];
