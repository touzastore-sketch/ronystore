import React, { useState } from 'react';
import { 
  Heart, 
  ShoppingBag, 
  Star, 
  ShieldCheck, 
  Lock, 
  Truck, 
  RotateCcw, 
  Share2, 
  Ruler, 
  Check, 
  ChevronDown, 
  ChevronUp, 
  Minus, 
  Plus, 
  Sparkles, 
  ArrowLeft, 
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  HelpCircle
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { PRODUCTS_DATA } from '../../data/products';
import { SizeGuideModal } from '../layout/SizeGuideModal';

export const ProductDetailView: React.FC = () => {
  const {
    language,
    selectedProduct,
    setSelectedCategory,
    setCurrentView,
    addToCart,
    toggleWishlist,
    isInWishlist,
    showToast,
    setIsStylistOpen,
    navigateToProduct
  } = useShop();

  const isAr = language === 'ar';
  const product = selectedProduct || PRODUCTS_DATA[0];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || { nameAr: 'افتراضي', nameEn: 'Standard', hex: '#800020', value: 'standard' });
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'Standard');
  const [quantity, setQuantity] = useState(1);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [openAccordions, setOpenAccordions] = useState<{ [key: string]: boolean }>({
    description: true,
    specs: false,
    care: false
  });

  const isFav = isInWishlist(product.id);

  const toggleAccordion = (key: string) => {
    setOpenAccordions(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: isAr ? product.nameAr : product.nameEn,
        text: isAr ? product.descriptionAr : product.descriptionEn,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast(isAr ? 'تم نسخ رابط المنتج إلى الحافظة' : 'Product link copied to clipboard', 'info');
    }
  };

  // Related items
  const relatedProducts = PRODUCTS_DATA.filter(
    p => p.id !== product.id && p.category === product.category
  ).slice(0, 3);

  return (
    <div className="min-h-screen bg-[#160103] text-white py-8 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs text-white/70 mb-6 font-medium">
          <button
            onClick={() => setCurrentView('home')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            {isAr ? 'الرئيسية' : 'Home'}
          </button>
          <span>/</span>
          <button
            onClick={() => {
              setSelectedCategory(null);
              setCurrentView('shop');
            }}
            className="hover:text-white transition-colors cursor-pointer"
          >
            {isAr ? 'المتجر' : 'Shop'}
          </button>
          <span>/</span>
          <button
            onClick={() => {
              setSelectedCategory(product.category);
              setCurrentView('shop');
            }}
            className="hover:text-[#FECDD3] transition-colors cursor-pointer"
          >
            {product.category === 'lingerie'
              ? isAr ? 'لانجري فاخر' : 'Lingerie'
              : product.category === 'couple_games'
              ? isAr ? 'ألعاب زوجية' : 'Couple Games'
              : isAr ? 'عناية وباديكير' : 'Spa Care'}
          </button>
          <span>/</span>
          <span className="text-white font-bold truncate max-w-xs">
            {isAr ? product.nameAr : product.nameEn}
          </span>
        </nav>

        {/* Main Product Layout with Full-Bleed Imagery */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16 items-start">
          {/* Left / Gallery Column (Full-Bleed Visual Viewport) */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            {/* Main High-Res Showcase Image as Full-Bleed Atmospheric Background with Ken Burns Animation */}
            <div 
              className="relative aspect-[3/4] w-full p-6 flex flex-col justify-between overflow-hidden bg-[#240206] border border-white/20 shadow-2xl transition-all"
            >
              {/* Ken Burns Slow-Motion Background Layer */}
              <div 
                key={activeImageIndex}
                className="absolute inset-0 scale-105 animate-ken-burns-slow"
                style={{
                  backgroundImage: `linear-gradient(180deg, rgba(60, 10, 20, 0.2) 0%, rgba(35, 4, 12, 0.5) 45%, rgba(15, 1, 4, 0.95) 100%), url('${product.images[activeImageIndex] || product.images[0]}')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              />

              {/* Optional Multiply Layer for seamless dark blend */}
              <div className="absolute inset-0 bg-[#350308] opacity-25 mix-blend-multiply pointer-events-none" />

              {/* Top Badges & Wishlist Action Overlaid */}
              <div className="relative z-10 flex items-start justify-between w-full">
                <div className="flex flex-col gap-1.5">
                  {product.tagAr && (
                    <span className="bg-white text-[#4C0519] text-[11px] font-black px-3.5 py-1 uppercase tracking-wider shadow-lg">
                      {isAr ? product.tagAr : product.tagEn}
                    </span>
                  )}
                  {product.isSale && (
                    <span className="bg-[#DC2626] text-white text-[11px] font-black px-3 py-1 uppercase tracking-wider shadow">
                      {isAr ? 'وفر 200 ج.م' : 'Save 200 EGP'}
                    </span>
                  )}
                </div>

                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`w-10 h-10 bg-black/50 backdrop-blur-md border border-white/30 flex items-center justify-center transition-all cursor-pointer shadow-lg hover:bg-white hover:text-[#4C0519] ${
                    isFav ? 'text-[#DC2626] bg-white' : 'text-white'
                  }`}
                  title={isAr ? 'حفظ في المفضلة' : 'Save to Wishlist'}
                >
                  <Heart className={`w-5 h-5 ${isFav ? 'fill-[#DC2626]' : ''}`} />
                </button>
              </div>

              {/* Bottom Thumbnail Switcher Overlaid directly inside the image */}
              {product.images.length > 1 && (
                <div className="relative z-10 flex gap-2.5 overflow-x-auto pt-4">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative w-16 sm:w-20 aspect-[3/4] overflow-hidden border-2 transition-all cursor-pointer ${
                        activeImageIndex === idx
                          ? 'border-white scale-105 shadow-xl'
                          : 'border-white/30 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={img}
                        alt={`Thumbnail ${idx + 1}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right / Product Details & Actions Column (Seamless Dark Maroon Cardless Atmosphere) */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6 bg-[#230206] p-8 border border-white/20 shadow-2xl backdrop-blur-md">
            <div>
              {/* Category Subtitle & Rating */}
              <div className="flex items-center justify-between gap-4 mb-3">
                <span className="text-xs font-black uppercase tracking-[0.25em] text-[#FECDD3]">
                  {product.subtitleAr && (isAr ? product.subtitleAr : product.subtitleEn)}
                </span>

                <div className="flex items-center gap-1.5 text-white bg-white/10 px-3 py-1 border border-white/20">
                  <Star className="w-3.5 h-3.5 fill-[#FECDD3] text-[#FECDD3]" />
                  <span className="text-xs font-black font-mono">{product.rating}</span>
                  <span className="text-[11px] text-white/70">
                    ({product.reviewsCount} {isAr ? 'تقييم موثق' : 'verified'})
                  </span>
                </div>
              </div>

              {/* Main Title */}
              <h1 className="font-serif-luxury text-3xl sm:text-4xl font-black text-white leading-tight mb-4 drop-shadow">
                {isAr ? product.nameAr : product.nameEn}
              </h1>

              {/* Pricing Strip */}
              <div className="flex items-baseline gap-4 mb-5 pb-5 border-b border-white/15">
                <span className="text-3xl sm:text-4xl font-black font-mono text-white">
                  {product.price.toLocaleString()} {isAr ? 'ج.م' : 'EGP'}
                </span>
                {product.originalPrice && (
                  <span className="text-lg text-white/60 line-through font-mono">
                    {product.originalPrice.toLocaleString()} {isAr ? 'ج.م' : 'EGP'}
                  </span>
                )}
                {product.originalPrice && (
                  <span className="text-xs bg-[#DC2626] text-white font-black px-2.5 py-1">
                    {isAr
                      ? `خصم ${Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%`
                      : `${Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF`}
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-white/90 leading-relaxed mb-6 font-medium">
                {isAr ? product.descriptionAr : product.descriptionEn}
              </p>

              {/* Color Selector */}
              {product.colors.length > 0 && (
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2.5">
                    <span className="text-xs font-bold text-white/90">
                      {isAr ? 'اللون المختار:' : 'Select Color:'}{' '}
                      <span className="text-[#FECDD3] font-black">
                        {isAr ? selectedColor.nameAr : selectedColor.nameEn}
                      </span>
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    {product.colors.map(col => (
                      <button
                        key={col.value}
                        onClick={() => setSelectedColor(col)}
                        className={`w-9 h-9 border-2 transition-all cursor-pointer relative flex items-center justify-center ${
                          selectedColor.value === col.value
                            ? 'border-white ring-2 ring-white/40 scale-110 shadow-lg'
                            : 'border-white/30 opacity-70 hover:opacity-100'
                        }`}
                        style={{ backgroundColor: col.hex }}
                        title={isAr ? col.nameAr : col.nameEn}
                      >
                        {selectedColor.value === col.value && (
                          <span
                            className={`w-2 h-2 rounded-full ${
                              col.value === 'ivory' || col.value === 'pearl' || col.value === 'white'
                                ? 'bg-black'
                                : 'bg-white'
                            }`}
                          />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Size Selector */}
              {product.sizes.length > 0 && (
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2.5">
                    <span className="text-xs font-bold text-white/90">
                      {isAr ? 'المقاس:' : 'Select Size:'}{' '}
                      <span className="text-[#FECDD3] font-black">{selectedSize}</span>
                    </span>

                    <button
                      onClick={() => setIsSizeGuideOpen(true)}
                      className="text-xs text-[#FECDD3] hover:underline flex items-center gap-1 cursor-pointer font-bold"
                    >
                      <Ruler className="w-3.5 h-3.5" />
                      <span>{isAr ? 'دليل المقاسات الدقيق' : 'Size Guide'}</span>
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {product.sizes.map(sz => (
                      <button
                        key={sz}
                        onClick={() => setSelectedSize(sz)}
                        className={`min-w-[50px] py-2.5 px-3.5 text-xs font-mono font-bold transition-all cursor-pointer ${
                          selectedSize === sz
                            ? 'bg-white text-[#4C0519] shadow-md'
                            : 'bg-white/10 text-white/80 hover:bg-white/20 border border-white/20'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity & CTA Row */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2 mb-6">
                {/* Quantity Controls */}
                <div className="flex items-center justify-between border border-white/20 bg-white/10 px-3 py-2 sm:w-32 shrink-0">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-1 text-white/70 hover:text-white transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-mono text-sm font-bold text-white">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-1 text-white/70 hover:text-white transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Add to Cart CTA */}
                <button
                  onClick={() => addToCart(product, selectedColor, selectedSize, quantity)}
                  className="flex-1 bg-white hover:bg-[#FFF5F5] text-[#4C0519] py-4 px-6 font-black text-xs sm:text-sm tracking-widest uppercase flex items-center justify-center gap-2.5 transition-all shadow-xl cursor-pointer hover:scale-102 group"
                >
                  <ShoppingBag className="w-4 h-4 group-hover:scale-110 transition-transform text-[#4C0519]" />
                  <span>{isAr ? 'إضافة إلى الحقيبة' : 'Add to Bag'}</span>
                  <span className="font-mono text-xs opacity-90 font-bold">
                    • {(product.price * quantity).toLocaleString()} {isAr ? 'ج.م' : 'EGP'}
                  </span>
                </button>

                {/* Direct WhatsApp Quick Order Button */}
                <a
                  href={`https://wa.me/201002108272?text=${encodeURIComponent(
                    `*طلب سريع من متجر روني (RONY STORE)*\n----------------------------------------\n- المنتج: ${isAr ? product.nameAr : product.nameEn}\n- كود المنتج: #${product.id}\n- المقاس: ${selectedSize}\n- اللون: ${isAr ? selectedColor.nameAr : selectedColor.nameEn}\n- الكمية: ${quantity}\n- السعر الإجمالي: ${(product.price * quantity).toLocaleString()} جنيه\n----------------------------------------\n*أرجو تأكيد توفر المنتج والطلب.*`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#22C55E] hover:bg-[#16A34A] text-white py-4 px-6 font-black text-xs sm:text-sm tracking-wider flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer"
                  title={isAr ? 'طلب فوري ومباشر عبر واتساب' : 'Instant WhatsApp Order'}
                >
                  <MessageCircle className="w-4 h-4 text-white" />
                  <span>{isAr ? 'طلب سريع واتساب' : 'WhatsApp Order'}</span>
                </a>

                {/* Share Button */}
                <button
                  onClick={handleShare}
                  className="p-3.5 border border-white/20 bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                  title={isAr ? 'مشاركة المنتج' : 'Share'}
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>

              {/* Discreet Shipping Promise Highlight Card */}
              <div className="p-4 bg-white/5 border border-white/20 space-y-2">
                <div className="flex items-center gap-2 text-white font-black text-xs">
                  <Lock className="w-4 h-4 text-[#FECDD3]" />
                  <span>{isAr ? 'ضمان الخصوصية والتغليف السري 100%' : '100% Guaranteed Discreet Shipping'}</span>
                </div>
                <p className="text-[11px] text-white/80 leading-relaxed font-medium">
                  {isAr
                    ? 'يتم تغليف طلبك في كرتونة محايدة تماماً خالية من أي اسم أو علامة تجارية تدل على المحتوى، مع تسليم آمن وسري حتى باب منزلك.'
                    : 'Delivered in a completely plain, unmarked box with zero indication of intimate content.'}
                </p>
                <div className="flex items-center gap-4 pt-1 text-[10px] text-white/70">
                  <span className="flex items-center gap-1">
                    <Truck className="w-3.5 h-3.5 text-[#FECDD3]" />
                    {isAr ? 'توصيل 24-48 ساعة' : '24-48h Delivery'}
                  </span>
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#22C55E]" />
                    {isAr ? 'دفع عند الاستلام متاح' : 'COD Available'}
                  </span>
                </div>
              </div>
            </div>

            {/* Private WhatsApp VIP Consultation Button */}
            <div className="pt-2">
              <a
                href={`https://wa.me/201095461883?text=${encodeURIComponent(isAr ? `مرحباً روني ستور، أود الاستفسار بخصوص المقاس وتفاصيل المنتج: ${product.nameAr}` : `Hello Rony Store, I would like to inquire about sizing for: ${product.nameEn}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#22C55E]/20 hover:bg-[#22C55E]/30 border border-[#22C55E]/40 text-white py-3 text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-[#22C55E]" />
                <span>{isAr ? 'استفسار فوري عن المقاس والتفاصيل عبر واتساب' : 'Need help with sizing? Ask us on WhatsApp'}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Expandable Accordions for Specs & Care */}
        <div className="max-w-4xl mx-auto space-y-3 mb-16">
          {/* Description */}
          <div className="bg-[#230206] border border-white/20 overflow-hidden">
            <button
              onClick={() => toggleAccordion('description')}
              className="w-full p-4 text-right rtl:text-right ltr:text-left flex items-center justify-between font-serif-luxury text-base font-bold text-white hover:bg-white/5 transition-colors"
            >
              <span>{isAr ? 'الوصف والتفاصيل الدقيقة' : 'Description & Craftsmanship'}</span>
              {openAccordions.description ? <ChevronUp className="w-4 h-4 text-white" /> : <ChevronDown className="w-4 h-4 text-white/60" />}
            </button>
            {openAccordions.description && (
              <div className="p-4 pt-0 text-xs text-white/80 leading-relaxed border-t border-white/10">
                <p className="mb-3">{isAr ? product.descriptionAr : product.descriptionEn}</p>
                {product.fabricAr && (
                  <div className="p-3 bg-white/5 border border-white/10 text-xs">
                    <span className="font-bold text-white">{isAr ? 'الخامة:' : 'Fabric Composition:'} </span>
                    <span className="text-[#FECDD3] font-medium">{isAr ? product.fabricAr : product.fabricEn}</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Specs */}
          <div className="bg-[#230206] border border-white/20 overflow-hidden">
            <button
              onClick={() => toggleAccordion('specs')}
              className="w-full p-4 text-right rtl:text-right ltr:text-left flex items-center justify-between font-serif-luxury text-base font-bold text-white hover:bg-white/5 transition-colors"
            >
              <span>{isAr ? 'المواصفات ومميزات التصميم' : 'Specifications & Features'}</span>
              {openAccordions.specs ? <ChevronUp className="w-4 h-4 text-white" /> : <ChevronDown className="w-4 h-4 text-white/60" />}
            </button>
            {openAccordions.specs && (
              <div className="p-4 pt-0 text-xs text-white/80 border-t border-white/10">
                <ul className="space-y-2">
                  {(isAr ? product.specsAr : product.specsEn).map((spec, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#22C55E] shrink-0 mt-0.5" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Care Guide */}
          <div className="bg-[#230206] border border-white/20 overflow-hidden">
            <button
              onClick={() => toggleAccordion('care')}
              className="w-full p-4 text-right rtl:text-right ltr:text-left flex items-center justify-between font-serif-luxury text-base font-bold text-white hover:bg-white/5 transition-colors"
            >
              <span>{isAr ? 'إرشادات العناية بالحرير والدانتيل' : 'Care & Maintenance Guide'}</span>
              {openAccordions.care ? <ChevronUp className="w-4 h-4 text-white" /> : <ChevronDown className="w-4 h-4 text-white/60" />}
            </button>
            {openAccordions.care && (
              <div className="p-4 pt-0 text-xs text-white/80 border-t border-white/10">
                <ul className="space-y-2">
                  {(isAr ? product.careGuideAr : product.careGuideEn).map((care, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-[#FECDD3] shrink-0 mt-1.5" />
                      <span>{care}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Related Products Showcase - Full-Bleed Grid */}
        <div className="pt-12 border-t border-white/15">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-xs font-black uppercase tracking-[0.2em] text-[#FECDD3]">
                {isAr ? 'مختارات مماثلة' : 'Related Elegance'}
              </span>
              <h3 className="font-serif-luxury text-2xl font-black text-white">
                {isAr ? 'قد يعجبكِ أيضاً' : 'You May Also Adore'}
              </h3>
            </div>
            <button
              onClick={() => {
                setSelectedCategory(null);
                setCurrentView('shop');
              }}
              className="text-xs text-[#FECDD3] hover:underline flex items-center gap-1 font-bold cursor-pointer"
            >
              <span>{isAr ? 'مشاهدة المزيد' : 'View More'}</span>
              {isAr ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-white/10">
            {relatedProducts.map(rel => (
              <div
                key={rel.id}
                onClick={() => navigateToProduct(rel.id)}
                className="group relative min-h-[420px] flex flex-col justify-end p-6 cursor-pointer overflow-hidden transition-all duration-500 bg-[#250308]"
              >
                {/* Ken Burns Background Layer */}
                <div 
                  className="absolute inset-0 scale-105 group-hover:scale-110 transition-transform duration-1000 animate-ken-burns-subtle"
                  style={{
                    backgroundImage: `linear-gradient(180deg, rgba(60, 10, 20, 0.15) 0%, rgba(35, 4, 12, 0.6) 50%, rgba(15, 1, 4, 0.95) 100%), url('${rel.images[0]}')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }}
                />

                <div className="relative z-10 space-y-1.5">
                  <h4 className="font-serif-luxury text-base font-bold text-white group-hover:text-[#FECDD3] transition-colors truncate">
                    {isAr ? rel.nameAr : rel.nameEn}
                  </h4>
                  <div className="flex items-baseline justify-between pt-1 border-t border-white/15">
                    <span className="text-sm font-mono font-black text-white">
                      {rel.price.toLocaleString()} {isAr ? 'ج.م' : 'EGP'}
                    </span>
                    <span className="text-xs text-[#FECDD3] font-bold">
                      {isAr ? 'عرض التفاصيل' : 'View'} →
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Size Guide Modal */}
      <SizeGuideModal isOpen={isSizeGuideOpen} onClose={() => setIsSizeGuideOpen(false)} />
    </div>
  );
};
