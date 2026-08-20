import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Truck, 
  CreditCard, 
  Lock, 
  Send,
  Sparkles,
  Dices,
  Heart
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export const Footer: React.FC = () => {
  const { language, setCurrentView, setSelectedCategory, showToast } = useShop();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const isAr = language === 'ar';

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      showToast(isAr ? 'يرجى إدخال بريد إلكتروني صحيح' : 'Please enter a valid email', 'warning');
      return;
    }
    setSubscribed(true);
    setEmail('');
    showToast(
      isAr
        ? 'تم انضمامك إلى النادي الحصري لروني ستور بنجاح ✨'
        : 'Welcome to Rony Store Private Club ✨',
      'success'
    );
  };

  return (
    <footer className="bg-[#1A0104] text-white border-t-2 border-white/20 pt-16 pb-12 transition-colors relative overflow-hidden">
      {/* Ambient background glow */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[250px] rounded-full blur-[130px] opacity-15 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, #FFFFFF 0%, #DC2626 60%, transparent 80%)'
        }}
      />

      {/* Guarantees Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 border-b border-white/20 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white text-[#7F1D1D] flex items-center justify-center shrink-0 shadow-lg font-bold">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-black text-white mb-1">
                {isAr ? 'تغليف سري ومحكم 100%' : '100% Discreet Packaging'}
              </h4>
              <p className="text-xs text-white/80 leading-relaxed font-medium">
                {isAr
                  ? 'يتم شحن جميع الطلبات في صناديق كرتونية معتمة بدون أي إشارة للمحتوى أو اسم المتجر.'
                  : 'All parcels are sealed in plain, unbranded boxes with total privacy.'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white text-[#7F1D1D] flex items-center justify-center shrink-0 shadow-lg font-bold">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-black text-white mb-1">
                {isAr ? 'شحن سريع لجميع محافظات مصر' : 'Delivery Across Egypt'}
              </h4>
              <p className="text-xs text-white/80 leading-relaxed font-medium">
                {isAr
                  ? 'توصيل سريع خلال 24-48 ساعة للقاهرة والجيزة و2-3 أيام لباقي المحافظات.'
                  : 'Fast courier dispatch to Cairo, Giza, Alexandria and all governorates.'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white text-[#7F1D1D] flex items-center justify-center shrink-0 shadow-lg font-bold">
              <CreditCard className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-black text-white mb-1">
                {isAr ? 'دفع عند الاستلام وفودافون كاش' : 'Secure Payment & COD'}
              </h4>
              <p className="text-xs text-white/80 leading-relaxed font-medium">
                {isAr
                  ? 'الدفع عند الاستلام (COD)، والمحافظ الإلكترونية، والبطاقات البنكية.'
                  : 'Cash on Delivery, Credit Cards, and Egyptian Mobile Wallets.'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white text-[#7F1D1D] flex items-center justify-center shrink-0 shadow-lg font-bold">
              <ShieldCheck className="w-6 h-6 text-[#16A34A]" />
            </div>
            <div>
              <h4 className="text-sm font-black text-white mb-1">
                {isAr ? 'بيبي دول وحرير أصلي فاخر' : 'Premium Crafted Fabrics'}
              </h4>
              <p className="text-xs text-white/80 leading-relaxed font-medium">
                {isAr
                  ? 'أقمشة حريرية فرنسية ودانتيل فائق النعومة صُمم خصيصاً لراحتك التامة.'
                  : 'Delicate silk touches and certified hypoallergenic textiles.'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex flex-col">
              <span className="font-serif-luxury text-3xl tracking-[0.2em] font-black text-white">
                RONY STORE
              </span>
              <span className="text-[10px] tracking-[0.35em] text-[#FECDD3] uppercase font-sans font-bold">
                LE LUXE INTIME • CAIRO
              </span>
            </div>

            <p className="text-xs text-white/85 leading-relaxed max-w-sm font-medium">
              {isAr
                ? 'بوتيك مصري رائد يقدم تجربة تسوق حميمية فائقة الرقي. موديلات بيبي دول ساحرة، ألعاب زوجية تفاعلية، ومستحضرات السبا والباديكير المترفة بخصوصية تامة 100%.'
                : 'Egypt’s premier intimate boutique offering refined silk silhouettes, curated couple experiences, and exquisite spa care with unwavering privacy.'}
            </p>

            {/* Newsletter */}
            <div className="pt-2">
              <span className="text-xs font-bold text-white block mb-2">
                {isAr ? 'انضمي إلى النادي الخاص وتعرفي على العروض السرية' : 'Join Our Private Journal & Exclusive Offers'}
              </span>
              <form onSubmit={handleSubscribe} className="flex max-w-md">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={isAr ? 'بريدك الإلكتروني...' : 'Your email address...'}
                  className="bg-white text-xs text-[#3B060D] font-bold px-4 py-3 rounded-r-none rtl:rounded-l-none rtl:rounded-r-xl ltr:rounded-l-xl focus:outline-none flex-1 placeholder:text-gray-400"
                />
                <button
                  type="submit"
                  className="bg-[#7F1D1D] hover:bg-[#991B1B] text-white px-5 py-3 rounded-l-none rtl:rounded-r-none rtl:rounded-l-xl ltr:rounded-r-xl text-xs font-black flex items-center gap-1.5 transition-colors shrink-0 cursor-pointer border border-white"
                >
                  <span>{isAr ? 'اشتراك' : 'Join'}</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
              {subscribed && (
                <span className="text-[11px] text-[#4ADE80] mt-1 block font-bold">
                  {isAr ? 'شكراً لانضمامك! تم إرسال كود خصم ترحيبي لبريدك.' : 'Thank you! A welcome discount has been emailed.'}
                </span>
              )}
            </div>
          </div>

          {/* Col: Shop */}
          <div className="space-y-3">
            <h5 className="text-xs font-black uppercase tracking-widest text-white border-b border-white/20 pb-2">
              {isAr ? 'أقسام المتجر' : 'Collections'}
            </h5>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <button
                  onClick={() => { setSelectedCategory('lingerie'); setCurrentView('shop'); }}
                  className="hover:text-[#FECDD3] transition-colors text-right cursor-pointer flex items-center gap-1.5"
                >
                  <Heart className="w-3 h-3 text-[#DC2626]" />
                  <span>{isAr ? 'بيبي دول ولانجري سيلك' : 'Babydolls & Silk'}</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setSelectedCategory('couple_games'); setCurrentView('shop'); }}
                  className="hover:text-[#FECDD3] transition-colors text-right cursor-pointer flex items-center gap-1.5"
                >
                  <Dices className="w-3 h-3 text-[#DC2626]" />
                  <span>{isAr ? 'ألعاب وصناديق زوجية' : 'Intimate Couple Games'}</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setSelectedCategory('care_pedicure'); setCurrentView('shop'); }}
                  className="hover:text-[#FECDD3] transition-colors text-right cursor-pointer flex items-center gap-1.5"
                >
                  <Sparkles className="w-3 h-3 text-[#DC2626]" />
                  <span>{isAr ? 'العناية بالقدمين والباديكير' : 'Spa & Pedicure Care'}</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setSelectedCategory(null); setCurrentView('shop'); }}
                  className="hover:text-[#FECDD3] transition-colors text-right cursor-pointer"
                >
                  {isAr ? 'جميع المنتجات (10)' : 'All Products (10)'}
                </button>
              </li>
            </ul>
          </div>

          {/* Col: Customer Care */}
          <div className="space-y-3">
            <h5 className="text-xs font-black uppercase tracking-widest text-white border-b border-white/20 pb-2">
              {isAr ? 'خدمة العملاء والخصوصية' : 'Customer Privileges'}
            </h5>
            <ul className="space-y-2 text-xs font-medium text-white/85">
              <li>
                <span className="text-white font-bold">{isAr ? 'تغليف سري محكم 100%' : '100% Discreet Delivery'}</span>
              </li>
              <li>
                <span>{isAr ? 'شحن فوري لباب المنزل' : 'Fast Courier Dispatch'}</span>
              </li>
              <li>
                <span>{isAr ? 'دفع عند الاستلام مع المعاينة' : 'Cash on Delivery Option'}</span>
              </li>
              <li>
                <span>{isAr ? 'إشعار واتساب فوري للطلب' : 'WhatsApp Order Notifications'}</span>
              </li>
            </ul>
          </div>

          {/* Col: Contacts */}
          <div className="space-y-3">
            <h5 className="text-xs font-black uppercase tracking-widest text-white border-b border-white/20 pb-2">
              {isAr ? 'التواصل والطلبات' : 'Direct Support'}
            </h5>
            <p className="text-xs text-white/85 leading-relaxed font-medium">
              {isAr
                ? 'فريق خدمة عملاء متخصص وسري متاح للرد على كافة الاستفسارات وتأكيد الطلبات.'
                : 'Our discreet customer care team is available daily for orders and support.'}
            </p>
            <div className="pt-2">
              <span className="text-xs font-black text-white block">
                {isAr ? 'خدمة سريعة عبر WhatsApp' : 'Direct WhatsApp Support'}
              </span>
              <span className="text-xs font-mono text-[#FECDD3] block font-bold">
                +20 109 546 1883 / +20 100 210 8272
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/70">
          <p className="font-medium">
            © {new Date().getFullYear()} RONY STORE — Le Luxe Intime. {isAr ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}
          </p>
          <div className="flex items-center gap-6 font-bold text-white">
            <span>{isAr ? 'الخصوصية التامة مكفولة 100%' : 'Absolute Privacy Guaranteed'}</span>
            <span>•</span>
            <span>Cairo, Egypt</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
