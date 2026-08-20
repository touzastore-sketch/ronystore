import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, Order, UserProfile, ViewType, Language, ProductColor } from '../types';
import { PRODUCTS_DATA, INITIAL_ORDERS } from '../data/products';

interface Toast {
  id: string;
  message: string;
  type?: 'success' | 'info' | 'warning';
}

interface ShopContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  currentView: ViewType;
  setCurrentView: (view: ViewType) => void;
  navigateToProduct: (product: Product) => void;
  navigateToOrder: (order: Order) => void;
  selectedProduct: Product | null;
  setSelectedProduct: (p: Product | null) => void;
  selectedOrder: Order | null;
  setSelectedOrder: (o: Order | null) => void;
  
  // Cart
  cart: CartItem[];
  addToCart: (product: Product, color?: ProductColor, size?: string, quantity?: number) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, newQty: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;
  
  // Wishlist
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  
  // Promo code
  promoCode: string;
  appliedDiscountPercent: number;
  appliedDiscountFixed: number;
  freeShippingPromo: boolean;
  applyPromoCode: (code: string) => { success: boolean; message: string };
  removePromoCode: () => void;
  
  // Search & Filter
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string | null;
  setSelectedCategory: (cat: string | null) => void;
  isSearchModalOpen: boolean;
  setIsSearchModalOpen: (open: boolean) => void;
  
  // Auth
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  user: UserProfile | null;
  login: (email: string, name?: string) => void;
  logout: () => void;
  
  // Orders
  orders: Order[];
  createOrder: (orderData: Partial<Order>) => Order;
  
  // AI Stylist
  isStylistOpen: boolean;
  setIsStylistOpen: (open: boolean) => void;

  // Quick View
  quickViewProduct: Product | null;
  setQuickViewProduct: (p: Product | null) => void;

  // Toasts
  toasts: Toast[];
  showToast: (message: string, type?: 'success' | 'info' | 'warning') => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('ar');
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  
  // Strictly empty initial cart - no auto-adding of products
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  
  // Strictly empty initial wishlist
  const [wishlist, setWishlist] = useState<string[]>([]);
  
  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscountPercent, setAppliedDiscountPercent] = useState(0);
  const [appliedDiscountFixed, setAppliedDiscountFixed] = useState(0);
  const [freeShippingPromo, setFreeShippingPromo] = useState(false);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isStylistOpen, setIsStylistOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  
  const [user, setUser] = useState<UserProfile | null>(null);

  const [orders, setOrders] = useState<Order[]>([]);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    }
  };

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language;
      document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    }
  }, [language]);

  const showToast = (message: string, type: 'success' | 'info' | 'warning' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  const navigateToProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentView('product_detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToOrder = (order: Order) => {
    setSelectedOrder(order);
    setCurrentView('order_detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (
    product: Product,
    color?: ProductColor,
    size?: string,
    quantity: number = 1
  ) => {
    const chosenColor = color || product.colors[0];
    const chosenSize = size || product.sizes[0] || 'Standard';

    setCart(prev => {
      const existingIndex = prev.findIndex(
        item =>
          item.product.id === product.id &&
          item.selectedColor.value === chosenColor.value &&
          item.selectedSize === chosenSize
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [
          ...prev,
          {
            id: `cart-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
            product,
            selectedColor: chosenColor,
            selectedSize: chosenSize,
            quantity
          }
        ];
      }
    });

    const msg =
      language === 'ar'
        ? `تمت إضافة "${product.nameAr}" إلى السلة • تغليف سري مضمون 🔒`
        : `Added "${product.nameEn}" to your bag • 100% Discreet packaging 🔒`;
    showToast(msg, 'success');
  };

  const removeFromCart = (cartItemId: string) => {
    setCart(prev => prev.filter(item => item.id !== cartItemId));
    showToast(
      language === 'ar' ? 'تم حذف المنتج من السلة' : 'Item removed from bag',
      'info'
    );
  };

  const updateQuantity = (cartItemId: string, newQty: number) => {
    if (newQty <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart(prev =>
      prev.map(item => (item.id === cartItemId ? { ...item, quantity: newQty } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (productId: string) => {
    setWishlist(prev => {
      const exists = prev.includes(productId);
      const updated = exists ? prev.filter(id => id !== productId) : [...prev, productId];
      
      const prod = PRODUCTS_DATA.find(p => p.id === productId);
      const name = prod ? (language === 'ar' ? prod.nameAr : prod.nameEn) : '';
      
      if (exists) {
        showToast(language === 'ar' ? `تمت إزالة ${name} من المفضلة` : `Removed ${name} from wishlist`, 'info');
      } else {
        showToast(language === 'ar' ? `تم حفظ ${name} في قائمة المفضلة ❤️` : `Saved ${name} to your wishlist ❤️`, 'success');
      }
      
      return updated;
    });
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  const applyPromoCode = (code: string) => {
    const clean = code.trim().toUpperCase();
    if (clean === 'RONY10') {
      setPromoCode('RONY10');
      setAppliedDiscountPercent(10);
      setAppliedDiscountFixed(0);
      setFreeShippingPromo(false);
      showToast(language === 'ar' ? 'تم تطبيق كود الخصم RONY10 (خصم 10%) بنجاح' : 'Promo code RONY10 applied (10% off)', 'success');
      return { success: true, message: language === 'ar' ? 'تم تطبيق خصم 10%' : '10% discount applied' };
    }
    if (clean === 'VIP50') {
      setPromoCode('VIP50');
      setAppliedDiscountPercent(0);
      setAppliedDiscountFixed(50);
      setFreeShippingPromo(false);
      showToast(language === 'ar' ? 'تم تطبيق كود الخصم VIP50 (خصم 50 ج.م) بنجاح' : 'Promo code VIP50 applied (50 EGP off)', 'success');
      return { success: true, message: language === 'ar' ? 'تم تطبيق خصم 50 ج.م' : '50 EGP discount applied' };
    }
    if (clean === 'DISCREET' || clean === 'FREESHIP') {
      setPromoCode(clean);
      setAppliedDiscountPercent(0);
      setAppliedDiscountFixed(0);
      setFreeShippingPromo(true);
      showToast(language === 'ar' ? 'تم تفعيل الشحن السري المجاني!' : 'Free Discreet Shipping activated!', 'success');
      return { success: true, message: language === 'ar' ? 'شحن مجاني' : 'Free Shipping' };
    }
    
    showToast(language === 'ar' ? 'كود الخصم غير صالح أو منتهي الصلاحية' : 'Invalid or expired coupon code', 'warning');
    return { success: false, message: language === 'ar' ? 'كود غير صالح' : 'Invalid code' };
  };

  const removePromoCode = () => {
    setPromoCode('');
    setAppliedDiscountPercent(0);
    setAppliedDiscountFixed(0);
    setFreeShippingPromo(false);
    showToast(language === 'ar' ? 'تمت إزالة كود الخصم' : 'Coupon code removed', 'info');
  };

  const login = (email: string, name: string = 'سارة عبد الرحمن') => {
    setUser({
      id: 'usr-' + Date.now(),
      fullName: name,
      email: email,
      phone: '+20 101 234 5678',
      tier: 'عضو التميز الذهبي (VIP)',
      points: 200,
      defaultAddress: {
        fullName: name,
        phone: '+20 101 234 5678',
        email: email,
        governorate: 'القاهرة (Cairo)',
        city: 'المعادي - دجلة',
        street: 'شارع 206 عمارة 14',
        landmark: 'بجوار نادي المعادي'
      }
    });
    setIsAuthModalOpen(false);
    showToast(language === 'ar' ? `مرحباً بك مجدداً، ${name}` : `Welcome back, ${name}`, 'success');
  };

  const logout = () => {
    setUser(null);
    showToast(language === 'ar' ? 'تم تسجيل الخروج بنجاح' : 'Logged out successfully', 'info');
  };

  const createOrder = (orderData: Partial<Order>): Order => {
    const newOrderNum = `RONY-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber: newOrderNum,
      date: new Date().toISOString().split('T')[0],
      items: cart.map(item => ({
        product: item.product,
        colorNameAr: item.selectedColor.nameAr,
        colorNameEn: item.selectedColor.nameEn,
        colorHex: item.selectedColor.hex,
        size: item.selectedSize,
        quantity: item.quantity,
        price: item.product.price
      })),
      subtotal: cartSubtotal,
      shippingFee: freeShippingPromo ? 0 : (orderData.shippingFee ?? 50),
      discount: (appliedDiscountPercent > 0 ? (cartSubtotal * appliedDiscountPercent) / 100 : 0) + appliedDiscountFixed,
      total: Math.max(0, cartSubtotal - ((appliedDiscountPercent > 0 ? (cartSubtotal * appliedDiscountPercent) / 100 : 0) + appliedDiscountFixed) + (freeShippingPromo ? 0 : (orderData.shippingFee ?? 50))),
      status: 'placed',
      paymentMethod: orderData.paymentMethod || 'cod',
      shippingMethod: orderData.shippingMethod || 'standard',
      notes: orderData.notes || orderData.shippingAddress?.notes || '',
      shippingAddress: orderData.shippingAddress || {
        fullName: 'عميل روني',
        phone: '+20 100 000 0000',
        email: 'client@example.com',
        governorate: 'القاهرة (Cairo)',
        city: 'مدينة نصر',
        street: 'شارع عباس العقاد',
        landmark: '',
        notes: orderData.notes || ''
      },
      isDiscreetPackaging: orderData.isDiscreetPackaging !== undefined ? orderData.isDiscreetPackaging : true,
      trackingSteps: [
        {
          titleAr: 'تم استلام الطلب',
          titleEn: 'Order Placed',
          descriptionAr: 'تم تسجيل طلبك بنجاح وسيبدأ تجهيزه فوراً',
          descriptionEn: 'Order placed and logged in our system',
          date: 'اليوم',
          completed: true,
          current: true
        },
        {
          titleAr: 'قيد التجهيز والتغليف السري',
          titleEn: 'Discreet Packaging Prep',
          descriptionAr: 'يتم فحص وتغليف المنتجات في عبوة معتمة تماماً',
          descriptionEn: 'Carefully packed in sealed neutral container',
          date: 'قريباً',
          completed: false
        },
        {
          titleAr: 'تم التسليم لشركة الشحن',
          titleEn: 'Handed to Courier',
          descriptionAr: 'جاري تسليم الشحنة للمندوب الخاص',
          descriptionEn: 'Dispatched to exclusive courier',
          date: 'خلال 24 ساعة',
          completed: false
        },
        {
          titleAr: 'في الطريق للتسليم',
          titleEn: 'Out for Delivery',
          descriptionAr: 'المندوب في طريقه إليك',
          descriptionEn: 'Courier is heading to your address',
          date: 'خلال 2-3 أيام',
          completed: false
        },
        {
          titleAr: 'تم التسليم بنجاح',
          titleEn: 'Delivered',
          descriptionAr: 'تم استلام الشحنة بأمان',
          descriptionEn: 'Delivered safely with privacy',
          date: 'قريباً',
          completed: false
        }
      ]
    };

    // 1. Prepare structured WhatsApp order message (Clean, professional text formatting without broken emoji symbols)
    const paymentMethodLabel = 
      newOrder.paymentMethod === 'cod' ? 'الدفع عند الاستلام (Cash on Delivery)' :
      newOrder.paymentMethod === 'card' ? 'بطاقة بنكية / فيزا (Credit/Debit Card)' :
      'فودافون كاش / محافظ إلكترونية (Vodafone Cash / E-Wallet)';

    const itemsText = newOrder.items.map((item, idx) => {
      const name = language === 'ar' ? item.product.nameAr : item.product.nameEn;
      const specs = [
        language === 'ar' ? item.colorNameAr : item.colorNameEn,
        item.size
      ].filter(Boolean).join(' / ');
      const specsPart = specs ? ` (${specs})` : '';
      const itemTotal = (item.price * item.quantity).toLocaleString();
      return `${idx + 1}. ${name}${specsPart}\n   الكمية: ${item.quantity} × ${item.price.toLocaleString()} جنيه = ${itemTotal} جنيه`;
    }).join('\n');

    const addressParts = [
      newOrder.shippingAddress.governorate,
      newOrder.shippingAddress.city,
      newOrder.shippingAddress.street
    ].filter(Boolean);
    let fullAddress = addressParts.join(' - ');
    if (newOrder.shippingAddress.landmark) {
      fullAddress += ` (علامة مميزة: ${newOrder.shippingAddress.landmark})`;
    }

    const discountLine = newOrder.discount > 0 ? `\n- الخصم: -${newOrder.discount.toLocaleString()} جنيه` : '';
    const shippingLine = newOrder.shippingFee === 0 
      ? '- الشحن: مجاني (0 جنيه)' 
      : `- الشحن: ${newOrder.shippingFee.toLocaleString()} جنيه`;

    let notesText = '';
    if (newOrder.notes && newOrder.notes.trim()) {
      notesText = `\n\n*ملاحظات العميل:*\n- ${newOrder.notes.trim()}`;
    } else if (newOrder.isDiscreetPackaging) {
      notesText = `\n\n*ملاحظات:*\n- تغليف سري معتم 100%`;
    }

    const whatsappMessageBody = `*طلب جديد - متجر روني (RONY STORE)*
----------------------------------------
*رقم الطلب:* #${newOrder.orderNumber}
*تاريخ الطلب:* ${newOrder.date}

*بيانات العميل:*
- الاسم: ${newOrder.shippingAddress.fullName}
- الهاتف: ${newOrder.shippingAddress.phone}${newOrder.shippingAddress.email ? `\n- البريد: ${newOrder.shippingAddress.email}` : ''}

*عنوان التوصيل:*
- ${fullAddress}

*المنتجات المطلوبة:*
${itemsText}

*الحساب الإجمالي:*
- المجموع الفرعي: ${newOrder.subtotal.toLocaleString()} جنيه${discountLine}
${shippingLine}
- الإجمالي الكلي: ${newOrder.total.toLocaleString()} جنيه

*طريقة الدفع:*
- ${paymentMethodLabel}${notesText}
----------------------------------------
*تم الإرسال عبر متجر روني الإلكتروني*`;

    // Target Primary Reception Line: 201002108272 (WHATSAPP_NUMBER_1)
    const targetRecipient = '201002108272';
    const waUrl = `https://wa.me/${targetRecipient}?text=${encodeURIComponent(whatsappMessageBody)}`;
    newOrder.whatsappUrl = waUrl;

    // Save the single order locally in state
    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    setSelectedOrder(newOrder);

    // 2. Open WhatsApp link automatically in a new tab/window
    try {
      if (typeof window !== 'undefined') {
        const openedWin = window.open(waUrl, '_blank');
        if (!openedWin || openedWin.closed || typeof openedWin.closed === 'undefined') {
          // If popup blocker intervened, fallback to top location if needed
          window.location.href = waUrl;
        }
      }
    } catch (e) {
      console.log('[ShopContext] Window open handled gracefully:', e);
    }

    // 3. Return automatically to Home view as requested
    setCurrentView('home');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // 3. Trigger WhatsApp notification to the 2 numbers via backend API simultaneously
    const whatsappPayload = {
      orderNumber: newOrder.orderNumber,
      date: newOrder.date,
      customer: {
        fullName: newOrder.shippingAddress.fullName,
        phone: newOrder.shippingAddress.phone,
        email: newOrder.shippingAddress.email
      },
      address: {
        governorate: newOrder.shippingAddress.governorate,
        city: newOrder.shippingAddress.city,
        street: newOrder.shippingAddress.street,
        landmark: newOrder.shippingAddress.landmark || ''
      },
      items: newOrder.items.map(item => ({
        name: language === 'ar' ? item.product.nameAr : item.product.nameEn,
        quantity: item.quantity,
        price: item.price,
        color: language === 'ar' ? item.colorNameAr : item.colorNameEn,
        size: item.size
      })),
      subtotal: newOrder.subtotal,
      discount: newOrder.discount,
      shippingFee: newOrder.shippingFee,
      total: newOrder.total,
      paymentMethod: paymentMethodLabel,
      isDiscreetPackaging: newOrder.isDiscreetPackaging,
      notes: newOrder.notes || ''
    };

    fetch('/api/send-order-whatsapp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(whatsappPayload)
    })
      .then(res => res.json())
      .then(data => {
        console.log('[ShopContext] WhatsApp notification response:', data);
      })
      .catch(err => {
        console.warn('[ShopContext] Non-blocking WhatsApp notification fetch error:', err);
      });

    showToast(
      language === 'ar'
        ? `تهانينا! تم تأكيد طلبك رقم ${newOrder.orderNumber} بنجاح ✨`
        : `Congratulations! Order ${newOrder.orderNumber} placed successfully ✨`,
      'success'
    );
    return newOrder;
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <ShopContext.Provider
      value={{
        language,
        setLanguage,
        currentView,
        setCurrentView,
        navigateToProduct,
        navigateToOrder,
        selectedProduct,
        setSelectedProduct,
        selectedOrder,
        setSelectedOrder,
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartSubtotal,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
        wishlist,
        toggleWishlist,
        isInWishlist,
        promoCode,
        appliedDiscountPercent,
        appliedDiscountFixed,
        freeShippingPromo,
        applyPromoCode,
        removePromoCode,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        isSearchModalOpen,
        setIsSearchModalOpen,
        isAuthModalOpen,
        setIsAuthModalOpen,
        user,
        login,
        logout,
        orders,
        createOrder,
        isStylistOpen,
        setIsStylistOpen,
        quickViewProduct,
        setQuickViewProduct,
        toasts,
        showToast
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
