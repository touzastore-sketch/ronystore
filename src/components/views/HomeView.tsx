import React, { useState } from 'react';
import { 
  Sparkles, 
  ArrowLeft, 
  ArrowRight, 
  Heart, 
  Eye, 
  ShoppingBag, 
  Star, 
  Check, 
  Dices, 
  MessageCircle,
  CheckCircle2,
  Lock,
  Truck,
  ShieldCheck,
  Gift,
  Flame,
  Award,
  Sparkle
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { PRODUCTS_DATA } from '../../data/products';
import { CategoryShowcase } from '../home/CategoryShowcase';
import { AmbientHomeBackground } from '../home/AmbientHomeBackground';

export const HomeView: React.FC = () => {
  const { 
    language, 
    setCurrentView, 
    setSelectedCategory, 
    addToCart, 
    toggleWishlist, 
    isInWishlist, 
    navigateToProduct,
    setQuickViewProduct
  } = useShop();

  const isAr = language === 'ar';
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  // Parallax Coordinates for ambient overlay
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  const handleProductAddToCart = (e: React.MouseEvent, product: typeof PRODUCTS_DATA[0]) => {
    e.stopPropagation();
    addToCart(product, product.colors[0], product.sizes[0] || 'Standard', 1);
    setRecentlyAddedId(product.id);
    setTimeout(() => setRecentlyAddedId(null), 2000);
  };

  // Curated showcase products
  const curatedProducts = PRODUCTS_DATA.slice(0, 8);

  return (
    <div 
      className="min-h-screen bg-[#1A0104] text-white selection:bg-[#DC2626] selection:text-white relative overflow-x-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* 0. Ambient Atmospheric Background Canvas with Seamless Transparent Model Figure */}
      <AmbientHomeBackground mousePos={mousePos} isAr={isAr} />

      {/* 1. Ultra-Clean Luxury Editorial Intro Header */}
      <section className="relative z-10 pt-8 pb-12 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/20 rounded-full text-[11px] font-bold tracking-widest text-[#FECDD3] uppercase">
                <Sparkles className="w-3.5 h-3.5 text-[#FECDD3] animate-pulse" />
                <span>{isAr ? 'كولكشن روني ستور الحصري • RONY STORE' : 'RONY STORE EXCLUSIVE COLLECTION'}</span>
              </div>
              <h1 className="font-serif-luxury text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]">
                {isAr ? 'الأناقة الحميمية والبيبي دول الملكي' : 'Couture Babydolls & Intimate Allure'}
              </h1>
              <p className="text-sm sm:text-base text-white/85 max-w-2xl font-medium leading-relaxed">
                {isAr
                  ? 'اكتشفي أرقى تشكيلة بيبي دول دانتيل، قمصان نوم سيلك، وألعاب رومانسية حصرية مع ضمان التغليف السري المعتم والدفع عند الاستلام.'
                  : 'Explore romantic sheer lace babydolls, pure silk robes, and private couple romance games with guaranteed discreet packaging and COD across Egypt.'}
              </p>
            </div>

            {/* Quick Action CTAs */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => {
                  setSelectedCategory('lingerie');
                  setCurrentView('shop');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-white hover:bg-[#FFF5F5] text-[#4C0519] px-6 sm:px-8 py-3.5 text-xs font-black tracking-wider uppercase rounded-full shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer flex items-center gap-2"
              >
                <Heart className="w-4 h-4 text-[#DC2626] fill-[#DC2626]" />
                <span>{isAr ? 'تسوقي كولكشن البيبي دول' : 'Explore Babydolls'}</span>
              </button>

              <a
                href="https://wa.me/201095461883"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#22C55E] hover:bg-[#16A34A] text-white px-6 sm:px-8 py-3.5 text-xs font-black tracking-wider uppercase rounded-full shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{isAr ? 'طلب واستفسار واتساب' : 'WhatsApp Order'}</span>
              </a>
            </div>
          </div>

          {/* Trust Guarantees Bar */}
          <div className="mt-8 pt-6 border-t border-white/15 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-bold text-white">
            <div className="flex items-center gap-2.5 p-2 bg-white/5 border border-white/10 rounded-xl">
              <Lock className="w-4 h-4 text-[#FECDD3] shrink-0" />
              <span>{isAr ? 'تغليف سري معتم 100%' : '100% Discreet Packaging'}</span>
            </div>
            <div className="flex items-center gap-2.5 p-2 bg-white/5 border border-white/10 rounded-xl">
              <Truck className="w-4 h-4 text-[#FECDD3] shrink-0" />
              <span>{isAr ? 'شحن ودفع عند الاستلام' : 'Fast COD Delivery'}</span>
            </div>
            <div className="flex items-center gap-2.5 p-2 bg-white/5 border border-white/10 rounded-xl">
              <ShieldCheck className="w-4 h-4 text-[#FECDD3] shrink-0" />
              <span>{isAr ? 'خصوصية وسرية تامة' : 'Absolute Privacy'}</span>
            </div>
            <div className="flex items-center gap-2.5 p-2 bg-white/5 border border-white/10 rounded-xl">
              <Award className="w-4 h-4 text-[#FECDD3] shrink-0" />
              <span>{isAr ? 'خامات حرير ودانتيل أوروبي' : 'Premium Luxury Fabrics'}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Full-Bleed Atmospheric Category Departments */}
      <div className="relative z-10 pt-4">
        <CategoryShowcase />
      </div>

      {/* 3. Flash Exclusive Deal / Gift Banner */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-gradient-to-r from-[#5B0813] via-[#3F050D] to-[#200206] border border-white/20 p-6 sm:p-8 rounded-2xl shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/30 flex items-center justify-center text-white shrink-0 shadow-inner">
              <Gift className="w-7 h-7 text-[#FECDD3] animate-bounce" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="bg-[#DC2626] text-white text-[10px] font-black px-2.5 py-0.5 uppercase tracking-wider rounded-full">
                  {isAr ? 'عرض حصري لفترة محدودة' : 'Limited Offer'}
                </span>
                <span className="text-xs text-[#FECDD3] font-bold">★ {isAr ? 'هدية مميزة' : 'Special Gift'}</span>
              </div>
              <h3 className="font-serif-luxury text-xl sm:text-2xl font-black text-white">
                {isAr ? 'اطلبي أي قطعتين بيبي دول واحصلي على لعبة زوجية هدية مجانية!' : 'Buy 2 Babydolls & Receive a Romantic Couple Game Free!'}
              </h3>
              <p className="text-xs text-white/80">
                {isAr ? 'يسري العرض على جميع المحافظات مع شحن سري معتم ودفع عند الاستلام.' : 'Valid for all orders with COD and sealed confidential packaging.'}
              </p>
            </div>
          </div>

          <a
            href="https://wa.me/201095461883?text=مرحباً،%20أريد%20الاستفادة%20من%20عرض%20قطعتين%20بيبي%20دول%20والحصول%20على%20هدية%20اللعبة%20الزوجية"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 bg-white hover:bg-[#FFF5F5] text-[#4C0519] font-black px-8 py-3.5 rounded-full text-xs uppercase tracking-wider transition-all duration-300 hover:scale-105 shadow-xl flex items-center gap-2 cursor-pointer"
          >
            <Sparkle className="w-4 h-4 text-[#DC2626]" />
            <span>{isAr ? 'تفعيل العرض عبر واتساب' : 'Claim Offer via WhatsApp'}</span>
          </a>
        </div>
      </section>

      {/* 4. Curated Product Showcase - Full-Bleed Background Images + Overlaid Details */}
      <section className="py-16 w-full relative z-10 bg-[#140103] border-t border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-white animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-white/90">
                {isAr ? 'المختارات الأكثر طلباً' : 'The Curated Showcase'}
              </span>
            </div>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-black text-white">
              {isAr ? 'بيبي دول وألعاب زوجية مميزة' : 'Featured Babydolls & Couple Games'}
            </h2>
            <p className="text-xs sm:text-sm text-white/80 mt-2 font-medium">
              {isAr
                ? 'موديلات مختارة بعناية فائقة لتمنحكِ سحراً ملكياً وراحة تدوم طويلاً'
                : 'Meticulously crafted lingerie and couple games designed for pure allure'}
            </p>
          </div>
        </div>

        {/* Full-Bleed Product Grid with Dark Maroon Gradient & Overlaid Text */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10">
          {curatedProducts.map(product => {
            const isFav = isInWishlist(product.id);
            const isJustAdded = recentlyAddedId === product.id;

            return (
              <div
                key={product.id}
                onClick={() => navigateToProduct(product.id)}
                className="group relative min-h-[520px] sm:min-h-[560px] flex flex-col justify-between p-6 sm:p-7 cursor-pointer overflow-hidden transition-all duration-700 bg-[#250308]"
              >
                {/* Ken Burns Animated Full-Bleed Background Layer */}
                <div 
                  className="absolute inset-0 scale-105 group-hover:scale-110 transition-transform duration-1000 animate-ken-burns-subtle"
                  style={{
                    backgroundImage: `linear-gradient(180deg, rgba(60, 10, 20, 0.2) 0%, rgba(35, 4, 12, 0.55) 45%, rgba(15, 1, 4, 0.96) 100%), url('${product.images[0]}')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }}
                />

                {/* Blend Overlay */}
                <div className="absolute inset-0 bg-[#350308] opacity-30 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-10 pointer-events-none" />

                {/* Top Overlaid Action Bar & Badges */}
                <div className="relative z-10 flex items-start justify-between w-full">
                  <div className="flex flex-col gap-1.5">
                    {product.tagAr && (
                      <span className="bg-white text-[#4C0519] text-[10px] font-black px-3 py-1 uppercase tracking-wider shadow-lg rounded-sm">
                        {isAr ? product.tagAr : product.tagEn}
                      </span>
                    )}
                    {product.isSale && (
                      <span className="bg-[#DC2626] text-white text-[10px] font-black px-2.5 py-0.5 uppercase tracking-wider shadow rounded-sm">
                        {isAr ? 'عرض خاص' : 'Sale'}
                      </span>
                    )}
                  </div>

                  {/* Top Right Action Icons */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleWishlist(product.id);
                      }}
                      className={`w-9 h-9 bg-black/50 backdrop-blur-md border border-white/30 rounded-full flex items-center justify-center transition-all cursor-pointer shadow-lg hover:bg-white hover:text-[#4C0519] ${
                        isFav ? 'text-[#DC2626] bg-white' : 'text-white'
                      }`}
                      title={isAr ? 'المفضلة' : 'Wishlist'}
                    >
                      <Heart className={`w-4 h-4 ${isFav ? 'fill-[#DC2626]' : ''}`} />
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setQuickViewProduct(product);
                      }}
                      className="w-9 h-9 bg-black/50 backdrop-blur-md border border-white/30 rounded-full flex items-center justify-center text-white hover:bg-white hover:text-[#4C0519] transition-all cursor-pointer shadow-lg"
                      title={isAr ? 'نظرة سريعة' : 'Quick View'}
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Bottom Overlaid Details, Title, Price & Direct Purchase CTAs */}
                <div className="relative z-10 space-y-3 transform transition-transform duration-500 group-hover:-translate-y-1">
                  {/* Rating & Category */}
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1 text-[#FECDD3] font-bold">
                      <Star className="w-3.5 h-3.5 fill-[#FECDD3] text-[#FECDD3]" />
                      <span className="font-black text-white">{product.rating}</span>
                      <span className="text-[10px] text-white/70">({product.reviewsCount})</span>
                    </div>

                    <span className="text-[10px] font-mono font-bold text-white/80 bg-white/10 px-2 py-0.5 border border-white/20 rounded">
                      {product.category === 'lingerie'
                        ? isAr ? 'بيبي دول' : 'Babydoll'
                        : product.category === 'couple_games'
                        ? isAr ? 'ألعاب زوجية' : 'Games'
                        : isAr ? 'سبا وعناية' : 'Spa'}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <div>
                    <h3 className="font-serif-luxury text-lg sm:text-xl font-bold text-white group-hover:text-[#FECDD3] transition-colors leading-snug drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                      {isAr ? product.nameAr : product.nameEn}
                    </h3>
                    <p className="text-xs text-white/80 line-clamp-1 mt-0.5 font-medium drop-shadow-sm">
                      {isAr ? product.subtitleAr : product.subtitleEn}
                    </p>
                  </div>

                  {/* Price Row */}
                  <div className="flex items-baseline justify-between pt-1 border-t border-white/15">
                    <div className="flex items-baseline gap-2">
                      <span className="text-base font-black text-white font-mono drop-shadow">
                        {product.price.toLocaleString()} {isAr ? 'ج.م' : 'EGP'}
                      </span>
                      {product.originalPrice && (
                        <span className="text-xs text-white/60 line-through font-mono">
                          {product.originalPrice}
                        </span>
                      )}
                    </div>

                    <span className="text-[11px] text-[#FECDD3] font-bold underline cursor-pointer">
                      {isAr ? 'عرض التفاصيل ←' : 'Details →'}
                    </span>
                  </div>

                  {/* Overlaid Direct Action Buttons */}
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    {/* Add to Bag CTA */}
                    <button
                      onClick={(e) => handleProductAddToCart(e, product)}
                      disabled={!product.inStock || isJustAdded}
                      className={`py-3 px-2 text-xs font-black uppercase tracking-wider rounded-lg flex items-center justify-center gap-1.5 transition-all duration-300 cursor-pointer shadow-lg ${
                        isJustAdded
                          ? 'bg-[#16A34A] text-white border border-[#16A34A]'
                          : !product.inStock
                          ? 'bg-gray-600 text-gray-300 cursor-not-allowed'
                          : 'bg-white hover:bg-[#FFF5F5] text-[#4C0519]'
                      }`}
                    >
                      {isJustAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-white" />
                          <span>{isAr ? 'تمت الإضافة ✓' : 'Added ✓'}</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>{isAr ? 'إضافة للحقيبة' : 'Add to Bag'}</span>
                        </>
                      )}
                    </button>

                    {/* Direct WhatsApp Quick Order Link */}
                    <a
                      href={`https://wa.me/201095461883?text=${encodeURIComponent(
                        `مرحباً روني ستور، أريد طلب المنتج التالي مباشرة:\n• المنتج: ${isAr ? product.nameAr : product.nameEn}\n• الكود: ${product.id}\n• السعر: ${product.price} ج.م`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="py-3 px-2 text-xs font-black uppercase tracking-wider rounded-lg flex items-center justify-center gap-1 bg-[#22C55E] hover:bg-[#16A34A] text-white transition-all shadow-lg cursor-pointer"
                      title={isAr ? 'طلب فوري عبر واتساب' : 'Direct WhatsApp Order'}
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-white" />
                      <span>{isAr ? 'طلب واتساب' : 'WhatsApp'}</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-14">
          <button
            onClick={() => {
              setSelectedCategory(null);
              setCurrentView('shop');
            }}
            className="inline-flex items-center gap-2 bg-white text-[#4C0519] hover:bg-[#FFF5F5] px-10 py-4 text-xs font-black tracking-widest uppercase rounded-full transition-all cursor-pointer shadow-2xl hover:scale-105"
          >
            <span>{isAr ? 'استعراض الكتالوج كاملاً' : 'View Full Boutique Catalog'}</span>
            {isAr ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
          </button>
        </div>
      </section>

      {/* 5. Editorial Philosophy & WhatsApp VIP Concierge Banner */}
      <section 
        className="w-full relative py-24 px-4 sm:px-6 lg:px-8 bg-[#1B0105] border-t border-white/10 overflow-hidden"
      >
        <div 
          className="absolute inset-0 scale-105 animate-ken-burns-slow"
          style={{
            backgroundImage: `linear-gradient(to right, rgba(20, 2, 5, 0.96) 0%, rgba(45, 5, 15, 0.82) 50%, rgba(20, 2, 5, 0.95) 100%), url('https://images.unsplash.com/photo-1518895949257-7621c3c786d7?q=80&w=1800&auto=format&fit=crop')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-8 space-y-6">
            <span className="text-xs font-black uppercase tracking-[0.3em] text-[#FECDD3]">
              {isAr ? 'خدمة الاستشارة الخاصة والطلب • RONY CONCIERGE' : 'THE RONY CONCIERGE & PRIVACY'}
            </span>

            <h2 className="font-serif-luxury text-3xl sm:text-5xl font-black text-white leading-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
              {isAr
                ? 'خصوصية مطلقة، خامات فاخرة، وخدمة عملاء راقية على مدار الساعة.'
                : 'Absolute Discretion, Couture Fabrics & 24/7 VIP Assistance.'}
            </h2>

            <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-2xl font-medium drop-shadow-sm">
              {isAr
                ? 'فريق روني ستور متاح لمساعدتكِ في اختيار المقاس المناسب، وتنسيق الأطقم والبيبي دول، مع توصيل سريع ومغلف تماماً بدون أي بيانات تدل على المحتوى.'
                : 'Our boutique team is at your service for sizing consultation, custom babydoll pairings, and guaranteed confidential doorstep delivery.'}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/20">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#22C55E]" />
                <span className="text-sm text-white font-bold">
                  {isAr ? 'تغليف سري خالٍ من أي شعارات أو وصف' : 'Plain Sealed Packaging'}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#22C55E]" />
                <span className="text-sm text-white font-bold">
                  {isAr ? 'حرير طبيعي ودانتيل ناعم على البشرة' : 'Hypoallergenic Certified'}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#22C55E]" />
                <span className="text-sm text-white font-bold">
                  {isAr ? 'ألعاب وتحديات زوجية تفاعلية بكتيبات سرية' : 'Interactive Couple Games'}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#22C55E]" />
                <span className="text-sm text-white font-bold">
                  {isAr ? 'شحن لجميع محافظات مصر مع دفع عند الاستلام' : 'Fast Delivery Across Egypt & COD'}
                </span>
              </div>
            </div>

            <div className="pt-6 flex flex-wrap items-center gap-4">
              <button
                onClick={() => {
                  setSelectedCategory('lingerie');
                  setCurrentView('shop');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-white hover:bg-[#FFF5F5] text-[#4C0519] px-8 py-4 text-xs font-black tracking-wider uppercase rounded-full inline-flex items-center gap-2 transition-all cursor-pointer shadow-2xl hover:scale-105"
              >
                <Heart className="w-4 h-4 text-[#DC2626]" />
                <span>{isAr ? 'تصفح تشكيلة اللانجري والبيبي دول' : 'Explore Babydolls & Silk'}</span>
              </button>

              <a
                href="https://wa.me/201095461883"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#22C55E] hover:bg-[#16A34A] text-white px-8 py-4 text-xs font-black tracking-wider uppercase rounded-full inline-flex items-center gap-2 transition-all cursor-pointer shadow-2xl hover:scale-105"
              >
                <MessageCircle className="w-4 h-4 text-white" />
                <span>{isAr ? 'تواصل معنا فوراً عبر واتساب' : 'WhatsApp Us Directly'}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 relative">
            <div 
              className="w-full min-h-[380px] flex flex-col justify-end p-8 border border-white/20 rounded-2xl relative overflow-hidden shadow-2xl"
              style={{
                backgroundImage: `linear-gradient(180deg, rgba(40, 5, 15, 0.2) 0%, rgba(20, 2, 5, 0.95) 100%), url('https://images.unsplash.com/photo-1518895949257-7621c3c786d7?q=80&w=1000&auto=format&fit=crop')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <div className="relative z-10 space-y-3">
                <span className="bg-white text-[#4C0519] text-[10px] font-black px-3 py-1 uppercase tracking-wider inline-flex items-center gap-1.5 shadow-lg rounded-full">
                  <Dices className="w-3.5 h-3.5 text-[#DC2626]" />
                  <span>{isAr ? 'صناديق الألعاب الزوجية' : 'Couple Romance'}</span>
                </span>
                <p className="text-sm text-white font-serif italic font-bold drop-shadow-md">
                  {isAr ? '«ألعاب وتحديات زوجية مصممة لكسر الروتين وتجديد الشغف بخصوصية تامة»' : '“Bespoke couple experiences to ignite intimacy in complete privacy”'}
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory('couple_games');
                    setCurrentView('shop');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-xs text-[#FECDD3] hover:underline font-black cursor-pointer pt-2 flex items-center gap-1"
                >
                  <span>{isAr ? 'استكشف التشكيلة كاملة ←' : 'Explore Collection →'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
