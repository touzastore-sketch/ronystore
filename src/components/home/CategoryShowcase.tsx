import React from 'react';
import { ArrowLeft, ArrowRight, Sparkles, Heart, Droplets, Dices, ChevronLeft, ChevronRight, Layers } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import babydollImg from '../../assets/images/red_babydoll_model_1787126559624.jpg';
import coupleGameImg from '../../assets/images/couple_game_box_1787127729340.jpg';
import spaPedicureImg from '../../assets/images/luxury_spa_pedicure_1787127712907.jpg';

export const CategoryShowcase: React.FC = () => {
  const { language, setSelectedCategory, setCurrentView } = useShop();
  const isAr = language === 'ar';

  const categories = [
    {
      id: 'lingerie',
      num: '01',
      tagAr: 'الأناقة والجاذبية الملكية',
      tagEn: 'Royal Couture & Silk',
      nameAr: 'بيبي دول ولانجري سيلك',
      nameEn: 'Couture Babydolls & Silk',
      descAr: 'موديلات بيبي دول ساحرة، قمصان نوم دانتيل فرنسي وروب ساتان ناعم بتصاميم ملكية فائقة الأنوثة.',
      descEn: 'Sensual babydolls, French lace gowns, and opulent silk robes crafted for pure allure.',
      image: babydollImg,
      count: 8,
      icon: <Heart className="w-4 h-4 text-[#FB7185] fill-[#FB7185]" />,
      badgeAr: 'التشكيلة الأكثر طلباً ✨',
      badgeEn: 'Top Bestseller ✨',
      pillAr: 'دانتيل فرنسي • حرير ساتان • قمصان نوم',
      pillEn: 'French Lace • Silk Satin • Nightwear',
      gradientBg: 'from-[#4C0519] via-[#2A030C] to-[#0F0103]',
      glowColor: 'group-hover:shadow-[0_20px_50px_rgba(225,29,72,0.35)]'
    },
    {
      id: 'couple_games',
      num: '02',
      tagAr: 'الرومانسية والشغف الخاص',
      tagEn: 'Intimate Romance & Passion',
      nameAr: 'ألعاب وصناديق زوجية',
      nameEn: 'Intimate Couple Collection',
      descAr: 'كروت التحديات الرومانسية، نرد الحب، وصناديق الشغف المصممة لكسر الروتين وإشعال المشاعر في سرية تامة.',
      descEn: 'Interactive romantic card decks, couples dice, and intimacy gift sets in 100% discretion.',
      image: coupleGameImg,
      count: 4,
      icon: <Dices className="w-4 h-4 text-[#FBBF24]" />,
      badgeAr: 'ألعاب حصرية ونرد الحب 🎲',
      badgeEn: 'Couple Games & Dice 🎲',
      pillAr: 'كروت تحديات • نرد الحب • صناديق هدايا',
      pillEn: 'Challenge Cards • Love Dice • Gift Sets',
      gradientBg: 'from-[#3E0715] via-[#24030C] to-[#0D0103]',
      glowColor: 'group-hover:shadow-[0_20px_50px_rgba(245,158,11,0.3)]'
    },
    {
      id: 'care_pedicure',
      num: '03',
      tagAr: 'النعومة والاسترخاء الماسي',
      tagEn: 'Velvet Spa & Pedicure',
      nameAr: 'مستحضرات السبا والباديكير',
      nameEn: 'Beauty & Personal Spa Care',
      descAr: 'زيوت مساج عضوية برائحة المسك المركز، شموع عطرية استرخائية، ومبارد باديكير نانو زجاجية لعناية فائقة.',
      descEn: 'Sensual massage oils, aromatherapy candles, and diamond nano pedicure sets for pure relaxation.',
      image: spaPedicureImg,
      count: 6,
      icon: <Droplets className="w-4 h-4 text-[#38BDF8]" />,
      badgeAr: 'سبا ومساج منزلي 🌸',
      badgeEn: 'Home Spa & Massage 🌸',
      pillAr: 'زيوت مساج • شموع عطرية • مبارد نانو',
      pillEn: 'Massage Oils • Candles • Nano Glass',
      gradientBg: 'from-[#350512] via-[#1F0208] to-[#0A0002]',
      glowColor: 'group-hover:shadow-[0_20px_50px_rgba(56,189,248,0.25)]'
    }
  ];

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setCurrentView('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="w-full relative py-16 lg:py-24 bg-[#110103] border-t border-b border-white/10 overflow-hidden">
      {/* Soft dark red background glow effect */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[400px] rounded-full blur-[150px] opacity-20 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, #991B1B 0%, #4C0519 50%, transparent 80%)'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 lg:mb-14 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-white backdrop-blur-md shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-white animate-pulse" />
              <span className="text-[11px] sm:text-xs font-black uppercase tracking-[0.25em] text-white">
                {isAr ? 'عوالم روني الحصرية • LUXURY GRID' : 'SIGNATURE LUXURY GRID'}
              </span>
            </div>

            <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-wide drop-shadow-md">
              {isAr ? 'أقسام وتصنيفات المتجر' : 'Curated Luxury Departments'}
            </h2>

            <p className="text-xs sm:text-sm text-white/80 max-w-2xl font-medium leading-relaxed">
              {isAr 
                ? 'تشكيلات مختارة بعناية فائقة تمنحكِ تجربة تسوق راقية تجمع بين الجودة الأوروبية والخصوصية التامة.'
                : 'Curated departments offering supreme elegance, European fabrics, and 100% confidential discreet delivery.'}
            </p>
          </div>

          {/* View Full Catalog CTA */}
          <button
            onClick={() => {
              setSelectedCategory(null);
              setCurrentView('shop');
            }}
            className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-[#4C0519] py-3.5 px-6 rounded-2xl bg-white hover:bg-[#FFF5F5] transition-all duration-300 cursor-pointer shadow-xl hover:scale-105 group border-2 border-white shrink-0"
          >
            <Layers className="w-4 h-4 text-[#4C0519]" />
            <span>{isAr ? 'تصفح الكتالوج كاملاً' : 'View Full Catalog'}</span>
            {isAr ? (
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform text-[#4C0519]" />
            ) : (
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#4C0519]" />
            )}
          </button>
        </div>

        {/* Luxury Grid: Medium-Sized Balanced Boxes with Dark Red Gradients & Soft Edges */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {categories.map((cat) => (
            <div
              key={cat.id}
              onClick={() => handleCategorySelect(cat.id)}
              className={`group relative rounded-3xl bg-gradient-to-b ${cat.gradientBg} border-2 border-white/20 hover:border-white p-6 sm:p-7 flex flex-col justify-between cursor-pointer transition-all duration-500 hover:-translate-y-2 ${cat.glowColor} shadow-2xl overflow-hidden`}
            >
              {/* Inner Soft Gradient & Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

              {/* Top Row: Luxury Sequence Number, Badge, and Count */}
              <div className="relative z-10 flex items-center justify-between w-full mb-5">
                <div className="flex items-center gap-3">
                  <span className="font-serif-luxury text-2xl sm:text-3xl font-black text-white/40 group-hover:text-white transition-colors">
                    {cat.num}
                  </span>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-[11px] font-black shadow-md">
                    {cat.icon}
                    <span>{isAr ? cat.badgeAr : cat.badgeEn}</span>
                  </div>
                </div>

                <span className="text-[11px] font-mono font-bold text-white bg-black/60 px-3 py-1 rounded-xl border border-white/20 backdrop-blur-md shadow-sm">
                  {cat.count} {isAr ? 'منتجات' : 'items'}
                </span>
              </div>

              {/* Box Image Showcase Window with Smooth Soft Edges */}
              <div className="relative w-full h-48 sm:h-52 rounded-2xl overflow-hidden mb-5 border border-white/20 group-hover:border-white/50 transition-colors shadow-inner">
                <img
                  src={cat.image}
                  alt={isAr ? cat.nameAr : cat.nameEn}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#140104]/90 via-[#2A030C]/40 to-transparent pointer-events-none" />

                {/* Subtitle tag floating inside the image box */}
                <div className="absolute bottom-3 right-3 rtl:right-3 ltr:left-3">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#FECDD3] bg-black/70 backdrop-blur-md px-3 py-1 rounded-lg border border-white/20">
                    {isAr ? cat.tagAr : cat.tagEn}
                  </span>
                </div>
              </div>

              {/* Title & Description with Luxury Typography */}
              <div className="relative z-10 space-y-2 mb-4">
                <h3 className="font-serif-luxury text-xl sm:text-2xl font-black text-white group-hover:text-[#FECDD3] transition-colors leading-tight drop-shadow-md">
                  {isAr ? cat.nameAr : cat.nameEn}
                </h3>
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-medium line-clamp-2">
                  {isAr ? cat.descAr : cat.descEn}
                </p>
              </div>

              {/* Feature Pill Tags */}
              <div className="relative z-10 mb-5">
                <span className="inline-block text-[10px] font-bold px-3 py-1 rounded-full bg-white/10 text-white/90 border border-white/15 backdrop-blur-sm">
                  {isAr ? cat.pillAr : cat.pillEn}
                </span>
              </div>

              {/* Bottom Action CTA Bar */}
              <div className="relative z-10 pt-3.5 border-t border-white/20 flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-wider text-white group-hover:text-[#FECDD3] flex items-center gap-2">
                  <span>{isAr ? 'استكشاف تشكيلة القسم' : 'Explore Collection'}</span>
                  {isAr ? (
                    <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1.5 transition-transform" />
                  ) : (
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                  )}
                </span>

                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white text-[#4C0519] flex items-center justify-center font-black text-xs sm:text-sm shadow-lg group-hover:bg-[#FECDD3] group-hover:scale-110 transition-all">
                  {isAr ? '←' : '→'}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
