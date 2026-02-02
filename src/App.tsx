
import { useState, useEffect, useRef, FormEvent } from 'react';

const ZOMATO_URL = 'https://www.zomato.com/akbarpur/flavour-junction-1-akbarpur-locality/order';
const PHONE = '+916394929715';
const MAPS_URL = 'https://maps.app.goo.gl/YBfkRVDo1TLf7inW6';

// Menu Data with image markers
const menuData = {
  momos: {
    title: '🔥 MOMOS',
    id: 'momos',
    color: 'from-red-600 to-orange-500',
    items: [
      { name: 'Steam Momos - Veg', price: '₹55 / ₹85', img: 'm1', veg: true },
      { name: 'Steam Momos - Paneer', price: '₹70 / ₹110', img: 'm2', veg: true },
      { name: 'Deep Fry Momos - Veg', price: '₹65 / ₹100', img: 'm3', veg: true },
      { name: 'Deep Fry Momos - Paneer', price: '₹75 / ₹120', img: 'm4', veg: true },
      { name: 'Kurkure Momos - Veg', price: '₹80 / ₹140', img: 'm5', veg: true },
      { name: 'Kurkure Momos - Paneer', price: '₹90 / ₹160', img: 'm6', veg: true },
      { name: 'Veg Hot Garlic Momos', price: '₹130', img: 'm7', veg: true },
      { name: 'Paneer Hot Garlic Momos', price: '₹150', img: 'm8', veg: true },
      { name: 'Veg Afghani Momos', price: '₹130', img: 'm9', veg: true },
      { name: 'Paneer Afghani Momos', price: '₹150', img: 'm10', veg: true },
      { name: 'Veg Tandoori Momos', price: '₹130', img: 'm11', veg: true },
      { name: 'Paneer Tandoori Momos', price: '₹150', img: 'm12', veg: true },
      { name: 'Veg Kung Pao Momos', price: '₹140', img: 'm13', veg: true },
      { name: 'Paneer Kung Pao Momos', price: '₹160', img: 'm14', veg: true },
    ]
  },
  pizza: {
    title: '🍕 PIZZA',
    id: 'pizza',
    color: 'from-yellow-500 to-red-500',
    items: [
      { name: 'Margherita Pizza', price: '₹119', img: 'p1', veg: true },
      { name: 'Onion Pizza', price: '₹119', img: 'p2', veg: true },
      { name: 'Capsicum Pizza', price: '₹119', img: 'p3', veg: true },
      { name: 'Sweet Corn Pizza', price: '₹119', img: 'p4', veg: true },
      { name: 'Paneer Pizza', price: '₹149', img: 'p5', veg: true },
      { name: 'Mushroom Pizza', price: '₹148', img: 'p6', veg: true },
      { name: 'Paneer Tikka Pizza', price: '₹169', img: 'p7', veg: true },
      { name: 'Veg Delite Pizza', price: '₹149', img: 'p8', veg: true },
      { name: 'Special Pizza', price: '₹219', img: 'p9', veg: true },
    ]
  },
  burgers: {
    title: '🍔 BURGERS',
    id: 'burgers',
    color: 'from-amber-500 to-orange-600',
    items: [
      { name: 'Aloo Tikki Burger', price: '₹65', img: 'b1', veg: true },
      { name: 'Veg Burger', price: '₹75', img: 'b2', veg: true },
      { name: 'Paneer Burger', price: '₹85', img: 'b3', veg: true },
      { name: 'Cheese Burger', price: '₹85', img: 'b4', veg: true },
      { name: 'Paneer Cheese Burger', price: '₹100', img: 'b5', veg: true },
      { name: 'Tandoori Burger', price: '₹80', img: 'b6', veg: true },
      { name: 'Paneer Tandoori Burger', price: '₹100', img: 'b7', veg: true },
      { name: 'Paneer Tandoori Cheese Burger', price: '₹120', img: 'b8', veg: true },
    ]
  },
  noodles: {
    title: '🍜 NOODLES',
    id: 'noodles',
    color: 'from-orange-400 to-red-500',
    items: [
      { name: 'Veg Noodles', price: '₹60 / ₹90', img: 'n1', veg: true },
      { name: 'Hakka Noodles', price: '₹60 / ₹90', img: 'n2', veg: true },
      { name: 'Paneer Noodles', price: '₹65 / ₹110', img: 'n3', veg: true },
      { name: 'Mushroom Noodles', price: '₹65 / ₹110', img: 'n4', veg: true },
      { name: 'Chilli Garlic Noodles', price: '₹65 / ₹110', img: 'n5', veg: true },
      { name: 'Schezwan Veg Noodles', price: '₹75 / ₹120', img: 'n6', veg: true },
      { name: 'Schezwan Paneer Noodles', price: '₹75 / ₹120', img: 'n7', veg: true },
      { name: 'Singapore Noodles', price: '₹85 / ₹140', img: 'n8', veg: true },
      { name: 'Shanghai Noodles', price: '₹85 / ₹140', img: 'n9', veg: true },
    ]
  },
  friedrice: {
    title: '🍚 FRIED RICE',
    id: 'friedrice',
    color: 'from-green-500 to-emerald-600',
    items: [
      { name: 'Veg Fried Rice', price: '₹65 / ₹105', img: 'r1', veg: true },
      { name: 'Paneer Fried Rice', price: '₹75 / ₹120', img: 'r2', veg: true },
      { name: 'Mushroom Fried Rice', price: '₹70 / ₹110', img: 'r3', veg: true },
      { name: 'Schezwan Fried Rice', price: '₹80 / ₹120', img: 'r4', veg: true },
    ]
  },
  fries: {
    title: '🍟 FRIES & SIDES',
    id: 'fries',
    color: 'from-yellow-400 to-amber-500',
    items: [
      { name: 'French Fries', price: '₹65', img: 'f1', veg: true },
      { name: 'Peri Peri Fries', price: '₹80', img: 'f2', veg: true },
      { name: 'Chilli Potato', price: '₹79', img: 'f3', veg: true },
      { name: 'Honey Chilli Potato', price: '₹89', img: 'f4', veg: true },
    ]
  },
  shakes: {
    title: '🥤 SHAKES & DRINKS',
    id: 'shakes',
    color: 'from-pink-400 to-purple-500',
    items: [
      { name: 'Mango Shake', price: '₹80', img: 's1', veg: true },
      { name: 'Strawberry Shake', price: '₹80', img: 's2', veg: true },
      { name: 'Oreo Shake', price: '₹90', img: 's3', veg: true },
      { name: 'KitKat Shake', price: '₹90', img: 's4', veg: true },
      { name: 'Choco Hazelnut Shake', price: '₹110', img: 's5', veg: true },
      { name: 'Tiramisu Shake', price: '₹110', img: 's6', veg: true },
      { name: 'Cold Coffee', price: '₹90', img: 's7', veg: true },
    ]
  },
  coffee: {
    title: '☕ COFFEE & TEA',
    id: 'coffee',
    color: 'from-amber-700 to-yellow-600',
    items: [
      { name: 'Hot Coffee', price: '₹40', img: 'c1', veg: true },
      { name: 'Hazelnut Coffee', price: '₹69', img: 'c2', veg: true },
      { name: 'Cappuccino', price: '₹69', img: 'c3', veg: true },
      { name: 'Masala Tea', price: '₹45', img: 'c4', veg: true },
    ]
  },
  maggi: {
    title: '🍝 MAGGI',
    id: 'maggi',
    color: 'from-yellow-500 to-red-500',
    items: [
      { name: 'Plain Maggi', price: '₹50', img: 'mg1', veg: true },
      { name: 'Masala Maggi', price: '₹60', img: 'mg2', veg: true },
      { name: 'Cheese Maggi', price: '₹80', img: 'mg3', veg: true },
      { name: 'Vegetable Maggi', price: '₹70', img: 'mg4', veg: true },
    ]
  }
};

const categories = [
  { id: 'momos', label: 'Momos' },
  { id: 'pizza', label: 'Pizza' },
  { id: 'burgers', label: 'Burgers' },
  { id: 'noodles', label: 'Noodles' },
  { id: 'friedrice', label: 'Fried Rice' },
  { id: 'fries', label: 'Fries' },
  { id: 'shakes', label: 'Shakes' },
  { id: 'coffee', label: 'Coffee' },
  { id: 'maggi', label: 'Maggi' },
];

// Components
function SteamEffect() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="absolute animate-steam"
          style={{
            left: `${15 + i * 15}%`,
            bottom: '20%',
            animationDelay: `${i * 0.4}s`,
          }}
        >
          <div className="w-8 h-8 bg-white/20 rounded-full blur-xl" />
        </div>
      ))}
    </div>
  );
}

<div className="flex items-center gap-1 bg-green-500/20 px-2 py-0.5 rounded-full border border-green-500">
  <span className="text-green-500 text-xs font-semibold">🌱 VEG</span>
</div>
  );
}

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: { name: string; price: string } | null;
}

function OrderModal({ isOpen, onClose, item }: OrderModalProps) {
  if (!isOpen || !item) return null;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name');
    const phone = formData.get('phone');
    const address = formData.get('address');
    const quantity = formData.get('quantity');

    // Owner Number
    const ownerPhone = '916394929715';

    // Format Message
    const message = `*New Order Request via Website* 🍽️%0A%0A` +
      `*Item:* ${item.name} (${item.price})%0A` +
      `*Quantity:* ${quantity}%0A` +
      `------------------%0A` +
      `*Name:* ${name}%0A` +
      `*Phone:* ${phone}%0A` +
      `*Address:* ${address}`;

    window.open(`https://wa.me/${ownerPhone}?text=${message}`, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-charcoal w-full max-w-md rounded-2xl border border-spicy-orange p-6 shadow-2xl transform transition-all animate-slide-in-up duration-300">
        <button onClick={onClose} className="absolute top-4 right-4 text-white/50 hover:text-white text-xl">✕</button>

        <h3 className="text-2xl font-display text-spicy-orange text-center mb-6">Own Order Request</h3>
        <p className="text-white text-center mb-6 font-semibold border-b border-white/10 pb-4">
          Ordering: <span className="text-spicy-orange">{item.name}</span>
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-white/70 text-sm mb-1">Your Name</label>
            <input name="name" required type="text" className="w-full bg-charcoal-light border border-white/10 rounded-lg p-3 text-white focus:border-spicy-orange focus:outline-none transition-colors" placeholder="Enter your name" />
          </div>
          <div>
            <label className="block text-white/70 text-sm mb-1">Phone Number</label>
            <input name="phone" required type="tel" className="w-full bg-charcoal-light border border-white/10 rounded-lg p-3 text-white focus:border-spicy-orange focus:outline-none transition-colors" placeholder="Your mobile number" />
          </div>
          <div>
            <label className="block text-white/70 text-sm mb-1">Quantity</label>
            <select name="quantity" className="w-full bg-charcoal-light border border-white/10 rounded-lg p-3 text-white focus:border-spicy-orange focus:outline-none transition-colors">
              {[1, 2, 3, 4, 5, '5+'].map(num => (
                <option key={num} value={num}>{num}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-white/70 text-sm mb-1">Address / Table No.</label>
            <textarea name="address" required rows={2} className="w-full bg-charcoal-light border border-white/10 rounded-lg p-3 text-white focus:border-spicy-orange focus:outline-none transition-colors" placeholder="e.g. Near Bus Stand OR Table 4"></textarea>
          </div>

          <button type="submit" className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-3.5 rounded-xl shadow-lg shadow-green-500/20 transform transition-all hover:scale-[1.02] flex items-center justify-center gap-2 mt-2">
            <span>Send on WhatsApp</span>
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.008-.57-.008-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
          </button>
        </form>
      </div>
    </div>
  );
}

// --- THIS IS THE UPDATED FUNCTION ---
function FoodCard({ item, index, onOrder }: { item: typeof menuData.momos.items[0]; index: number; onOrder: (item: any) => void }) {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      onClick={() => window.open(ZOMATO_URL, '_blank')}
      className={`
        relative bg-charcoal-light rounded-2xl overflow-hidden cursor-pointer
        transform transition-all duration-500 hover:scale-[1.03] hover:shadow-xl hover:shadow-spicy-orange/20
        active:scale-[0.98] group
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
      `}
      style={{ transitionDelay: `${index * 50}ms` }}
    >
      {/* Image Display */}
      <div className="relative h-36 bg-charcoal-light flex items-center justify-center overflow-hidden">
        {/* Actual Image Tag */}
        <img
          src={`/images/${item.img}.jpg`}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          onError={(e) => {
            // Hide image and show fallback text if image not found
            (e.target as HTMLImageElement).style.display = 'none';
            (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
          }}
        />

        {/* Fallback Text (Hidden unless image fails) */}
        <div className="absolute text-4xl font-bold text-white/10 font-heading tracking-wider hidden">
          {item.img.toUpperCase()}
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-light via-transparent to-transparent" />

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-spicy-orange/0 group-hover:bg-spicy-orange/20 transition-all duration-300 flex items-center justify-center">
          <span className="opacity-0 group-hover:opacity-100 text-white font-semibold text-sm bg-spicy-orange px-4 py-2 rounded-full transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
            Order Now →
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          {item.veg && <VegBadge />}
        </div>
        <h3 className="text-white font-semibold text-sm leading-tight mb-2 line-clamp-2">
          {item.name}
        </h3>
        <div className="flex items-center justify-between mt-3 gap-2">
          <span className="text-spicy-orange font-bold text-lg font-heading tracking-wide">
            {item.price}
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOrder(item);
            }}
            className="flex items-center gap-1.5 bg-charcoal border border-white/20 hover:border-spicy-orange hover:text-spicy-orange text-white/80 text-[10px] uppercase font-bold px-3 py-1.5 rounded-full transition-all"
          >
            Order Direct 💬
          </button>
        </div>
      </div>
    </div>
  );
}

function MenuSection({ category, onOrder }: { category: keyof typeof menuData; onOrder: (item: any) => void }) {
  const section = menuData[category];
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id={section.id} className="py-8 scroll-mt-32">
      <div className={`
        mb-6 transform transition-all duration-700
        ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}
      `}>
        <h2 className={`
          text-3xl md:text-4xl font-display tracking-wider text-transparent bg-clip-text bg-gradient-to-r ${section.color}
        `}>
          {section.title}
        </h2>
        <div className={`h-1 w-24 bg-gradient-to-r ${section.color} rounded-full mt-2`} />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {section.items.map((item, index) => (
          <FoodCard key={item.name} item={item} index={index} onOrder={onOrder} />
        ))}
      </div>
    </section>
  );
}

function CategoryNav({ activeCategory }: { activeCategory: string }) {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="sticky top-0 z-40 bg-charcoal/95 backdrop-blur-lg border-b border-white/10 py-3">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => scrollToSection(cat.id)}
              className={`
                flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300
                ${activeCategory === cat.id
                  ? 'bg-spicy-orange text-white shadow-lg shadow-spicy-orange/30'
                  : 'bg-charcoal-light text-white/70 hover:bg-charcoal-light hover:text-white'
                }
              `}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

function HeroSection() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-charcoal via-charcoal to-charcoal-light">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <SteamEffect />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Logo */}
        <div className={`
          mb-6 transform transition-all duration-1000
          ${loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}
        `}>
          <div className="inline-block">
            <span className="text-spicy-orange text-lg font-semibold tracking-[0.3em] uppercase">Welcome to</span>
          </div>
        </div>

        {/* Main Title */}
        <h1 className={`
          font-display text-5xl md:text-7xl lg:text-8xl text-white mb-4 leading-none tracking-tight
          transform transition-all duration-1000 delay-200
          ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
        `}>
          FLAVOUR
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-spicy-orange via-chilli-red to-spicy-orange animate-pulse">
            JUNCTION
          </span>
        </h1>

        {/* Tagline */}
        <p className={`
          text-2xl md:text-4xl font-heading text-white/90 mb-4 tracking-wide
          transform transition-all duration-1000 delay-400
          ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
        `}>
          Good Food. Crazy Cravings. Zero Control.
        </p>

        <p className={`
          text-lg md:text-xl text-white/60 mb-8 max-w-2xl mx-auto
          transform transition-all duration-1000 delay-500
          ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
        `}>
          Fast food, momos, pizza & shakes that Akbarpur is obsessed with.
        </p>

        {/* CTAs */}
        <div className={`
          flex flex-col sm:flex-row gap-4 justify-center items-center
          transform transition-all duration-1000 delay-700
          ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
        `}>
          <a
            href={ZOMATO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative px-8 py-4 bg-gradient-to-r from-chilli-red to-spicy-orange rounded-full font-bold text-white text-lg shadow-lg shadow-spicy-orange/30 hover:shadow-xl hover:shadow-spicy-orange/50 transition-all duration-300 hover:scale-105 animate-pulse-glow"
          >
            <span className="flex items-center gap-2">
              🍴 Order on Zomato
              <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </a>

          <a
            href={`tel:${PHONE}`}
            className="px-8 py-4 bg-white/10 backdrop-blur border border-white/20 rounded-full font-bold text-white text-lg hover:bg-white/20 transition-all duration-300 hover:scale-105"
          >
            📞 Call Now
          </a>
        </div>

        {/* Location Tag */}
        <div className={`
          mt-8 inline-flex items-center gap-2 text-white/50 text-sm
          transform transition-all duration-1000 delay-900
          ${loaded ? 'opacity-100' : 'opacity-0'}
        `}>
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
          </svg>
          Akbarpur, Ambedkar Nagar
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-spicy-orange rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}

function WhySection() {
  const features = [
    { icon: '🔥', title: 'Freshly Cooked', desc: 'Made to order, always hot' },
    { icon: '🌶️', title: 'Street-Style Taste', desc: 'Authentic flavors you crave' },
    { icon: '💰', title: 'Pocket-Friendly', desc: 'Great taste, great prices' },
    { icon: '❤️', title: 'Loved by Locals', desc: 'Akbarpur\'s favorite spot' },
    { icon: '🎉', title: 'Perfect Hangout', desc: 'Chill vibes, good times' },
  ];

  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 bg-gradient-to-b from-charcoal-light to-charcoal">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className={`
          text-4xl md:text-5xl font-display text-center text-white mb-12 tracking-wide
          transform transition-all duration-700
          ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
        `}>
          WHY <span className="text-spicy-orange">FLAVOUR JUNCTION</span>?
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`
                bg-charcoal-light rounded-2xl p-6 text-center transform transition-all duration-700 hover:scale-105 hover:bg-spicy-orange/10 border border-transparent hover:border-spicy-orange/30
                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
              `}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="text-4xl mb-3 animate-float" style={{ animationDelay: `${index * 0.2}s` }}>
                {feature.icon}
              </div>
              <h3 className="text-white font-bold text-sm md:text-base mb-1">{feature.title}</h3>
              <p className="text-white/50 text-xs md:text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LocationSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="location" className="py-16 bg-charcoal">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className={`
          text-4xl md:text-5xl font-display text-center text-white mb-12 tracking-wide
          transform transition-all duration-700
          ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
        `}>
          FIND <span className="text-spicy-orange">US</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Map */}
          <div className={`
            rounded-2xl overflow-hidden shadow-2xl transform transition-all duration-700
            ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}
          `}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3571.9045307809!2d82.53371531504455!3d26.42891798333036!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399c18a2c9f9f9f9%3A0x9f9f9f9f9f9f9f9f!2sAkbarpur%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale hover:grayscale-0 transition-all duration-500"
            />
          </div>

          {/* Info */}
          <div className={`
            space-y-6 transform transition-all duration-700 delay-200
            ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}
          `}>
            <div className="bg-charcoal-light rounded-2xl p-6 border border-white/10">
              <h3 className="text-white font-bold text-xl mb-3 flex items-center gap-2">
                <svg className="w-6 h-6 text-spicy-orange" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
                Address
              </h3>
              <p className="text-white/70">
                Pahtipur Road, Akbarpur,<br />
                Ambedkar Nagar – 224122
              </p>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-spicy-orange font-semibold mt-3 hover:underline"
              >
                Open in Google Maps →
              </a>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <a
                href={`tel:${PHONE}`}
                className="bg-fresh-green rounded-2xl p-6 text-center transform hover:scale-105 transition-all duration-300 shadow-lg shadow-fresh-green/20"
              >
                <div className="text-3xl mb-2">📞</div>
                <div className="text-white font-bold">Call Now</div>
                <div className="text-white/70 text-sm">+91 6394929715</div>
              </a>

              <a
                href={ZOMATO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-chilli-red to-spicy-orange rounded-2xl p-6 text-center transform hover:scale-105 transition-all duration-300 shadow-lg shadow-spicy-orange/30 animate-pulse-glow"
              >
                <div className="text-3xl mb-2">🍴</div>
                <div className="text-white font-bold">Order Now</div>
                <div className="text-white/70 text-sm">on Zomato</div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-charcoal-light py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="font-display text-4xl text-white mb-2">
          FLAVOUR <span className="text-spicy-orange">JUNCTION</span>
        </h2>
        <p className="text-white/50 mb-6">Café | Fast Food | Chinese | Momos | Pizza | Burgers | Shakes</p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-white/70 text-sm mb-8">
          <span>📍 Akbarpur, Ambedkar Nagar</span>
          <span className="hidden md:inline">•</span>
          <a href={`tel:${PHONE}`} className="hover:text-spicy-orange transition-colors">📞 +91 6394929715</a>
        </div>

        <div className="border-t border-white/10 pt-8 mt-8">
          <p className="text-2xl font-heading text-transparent bg-clip-text bg-gradient-to-r from-spicy-orange to-chilli-red">
            "Once you scroll, you order."
          </p>
        </div>

        <p className="text-white/30 text-xs mt-8">
          © 2024 Flavour Junction. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

function StickyOrderButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`
      fixed bottom-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500
      ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20 pointer-events-none'}
    `}>
      <a
        href={ZOMATO_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-chilli-red to-spicy-orange rounded-full font-bold text-white shadow-xl shadow-spicy-orange/40 hover:scale-105 transition-transform animate-pulse-glow"
      >
        🍴 Order on Zomato
      </a>
    </div>
  );
}

export function App() {
  const [activeCategory, setActiveCategory] = useState('momos');
  const [orderModal, setOrderModal] = useState<{ isOpen: boolean; item: { name: string, price: string } | null }>({
    isOpen: false,
    item: null
  });

  useEffect(() => {
    const handleScroll = () => {
      const sections = categories.map(cat => ({
        id: cat.id,
        element: document.getElementById(cat.id)
      }));

      for (const section of sections) {
        if (section.element) {
          const rect = section.element.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveCategory(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-charcoal text-white">
      <HeroSection />
      <CategoryNav activeCategory={activeCategory} />

      <main className="max-w-7xl mx-auto px-4 pb-24">
        {Object.keys(menuData).map((category) => (
          <MenuSection
            key={category}
            category={category as keyof typeof menuData}
            onOrder={(item) => setOrderModal({ isOpen: true, item })}
          />
        ))}
      </main>

      <WhySection />
      <LocationSection />
      <Footer />
      <StickyOrderButton />
      <OrderModal
        isOpen={orderModal.isOpen}
        onClose={() => setOrderModal({ ...orderModal, isOpen: false })}
        item={orderModal.item}
      />
    </div>
  );
}
