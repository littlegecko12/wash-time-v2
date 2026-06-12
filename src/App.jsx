import { useState, useEffect, useRef, useContext } from 'react';
import { useLanguage, LanguageProvider } from './context/LanguageContext';

function Header() {
  const { lang, t, toggleLang } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { key: 'services', href: '#services' },
    { key: 'prices', href: '#prices' },
    { key: 'cafe', href: '#cafe' },
    { key: 'contacts', href: '#contacts' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-electric-green to-green-400 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all">
              <span className="text-white font-black text-lg md:text-xl">WT</span>
            </div>
            <span className="text-xl md:text-2xl font-black tracking-tight text-deep-charcoal">
              WASH <span className="text-electric-green">TIME</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map(link => (
              <a
                key={link.key}
                href={link.href}
                className="nav-link text-sm font-medium text-deep-charcoal/80 hover:text-electric-green transition-colors"
              >
                {t.nav[link.key] || link.key}
              </a>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* Language Toggle */}
            <button
              onClick={toggleLang}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border-2 border-electric-green/30 bg-white/80 text-sm font-bold text-deep-charcoal hover:border-electric-green hover:bg-electric-green hover:text-white transition-all"
            >
              <span className={`${lang === 'ro' ? 'text-electric-green' : 'text-deep-charcoal/50'} hover:text-inherit transition-colors`}>RO</span>
              <span className="text-deep-charcoal/30">|</span>
              <span className={`${lang === 'ru' ? 'text-electric-green' : 'text-deep-charcoal/50'} hover:text-inherit transition-colors`}>RU</span>
            </button>

            {/* Desktop Call Button */}
            <a
              href="tel:+37360500003"
              className="hidden md:inline-flex items-center gap-2 bg-electric-green hover:bg-green-500 text-white font-bold px-5 py-2.5 rounded-full transition-all shadow-lg hover:shadow-xl cta-pulse"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              {t.nav.call}
            </a>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Toggle menu"
            >
              <div className="w-6 h-5 relative flex flex-col justify-between">
                <span className={`block h-0.5 w-full bg-deep-charcoal transition-all ${menuOpen ? 'rotate-45 translate-y-[9px]' : ''}`} />
                <span className={`block h-0.5 w-full bg-deep-charcoal transition-all ${menuOpen ? 'opacity-0' : ''}`} />
                <span className={`block h-0.5 w-full bg-deep-charcoal transition-all ${menuOpen ? '-rotate-45 -translate-y-[9px]' : ''}`} />
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden overflow-hidden transition-all duration-300 ${menuOpen ? 'max-h-96 pb-4' : 'max-h-0'}`}>
          <div className="flex flex-col gap-2 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-xl">
            {navLinks.map(link => (
              <a
                key={link.key}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="px-4 py-3 rounded-xl text-deep-charcoal/80 hover:bg-electric-green/10 hover:text-electric-green font-medium transition-all"
              >
                {t.nav[link.key] || link.key}
              </a>
            ))}
            <a
              href="tel:+37360500003"
              className="mt-2 flex items-center justify-center gap-2 bg-electric-green hover:bg-green-500 text-white font-bold px-5 py-3 rounded-full transition-all"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              {t.nav.call}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden foam-bg">
      {/* Background bubbles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="bubble w-64 h-64 top-10 -left-20 opacity-20" />
        <div className="bubble w-96 h-96 bottom-20 -right-32 opacity-10" style={{ animationDelay: '2s' }} />
        <div className="bubble w-48 h-48 top-1/3 right-1/4 opacity-15" style={{ animationDelay: '4s' }} />
        <div className="bubble w-72 h-72 bottom-1/4 left-1/4 opacity-10" style={{ animationDelay: '3s' }} />
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-deep-charcoal/5 via-transparent to-electric-green/10" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 md:pt-32 md:pb-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <div className="text-center lg:text-left">
            <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-electric-green/10 border border-electric-green/20 text-electric-green text-sm font-semibold">
              ★ {t.hero.subtitle}
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-none mb-6">
              <span className="text-deep-charcoal">WASH</span>
              <br />
              <span className="text-electric-green text-3d inline-block">TIME</span>
            </h1>

            <p className="text-lg md:text-xl text-slate-gray/80 max-w-xl mb-8 leading-relaxed">
              {t.hero.subtitle2}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="tel:+37360500003"
                className="group relative inline-flex items-center justify-center gap-3 bg-electric-green hover:bg-green-500 text-white font-bold text-lg px-8 py-4 rounded-full transition-all shadow-xl hover:shadow-2xl cta-pulse"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                {t.hero.ctaCall}
              </a>

              <a
                href="https://maps.google.com/?q=Strada+Bariera+Sculeni+9/3+Chișinău"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-white border-2 border-deep-charcoal/20 hover:border-electric-green text-deep-charcoal hover:text-electric-green font-bold text-lg px-8 py-4 rounded-full transition-all shadow-lg hover:shadow-xl"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {t.hero.ctaMap}
              </a>
            </div>

            {/* Trust badges */}
            <div className="mt-10 flex flex-wrap gap-6 justify-center lg:justify-start text-sm text-slate-gray/60">
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4 text-electric-green" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Profesioniști cu experiență
              </span>
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4 text-electric-green" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Echipament modern
              </span>
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4 text-electric-green" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Rezultate garantate
              </span>
            </div>
          </div>

          {/* Right: Car Showcase */}
          <div className="relative hidden lg:block">
            <div className="relative">
              {/* Glossy car visualization */}
              <div className="relative bg-gradient-to-br from-deep-charcoal to-slate-gray rounded-3xl p-8 shadow-2xl overflow-hidden">
                {/* Shine overlay */}
                <div className="shine-overlay absolute inset-0" />

                {/* Car silhouette with water droplets */}
                <div className="relative z-10">
                  <svg viewBox="0 0 400 250" className="w-full h-auto" fill="none">
                    {/* Car body */}
                    <defs>
                      <linearGradient id="carGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#424242" />
                        <stop offset="50%" stopColor="#616161" />
                        <stop offset="100%" stopColor="#212121" />
                      </linearGradient>
                      <linearGradient id="gloss" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="rgba(255,255,255,0.3)" />
                        <stop offset="50%" stopColor="rgba(255,255,255,0)" />
                        <stop offset="100%" stopColor="rgba(255,255,255,0.1)" />
                      </linearGradient>
                    </defs>
                    {/* Car body */}
                    <path d="M60 180 L80 100 L120 70 L280 70 L320 100 L340 180 Z" fill="url(#carGrad)" stroke="#555" strokeWidth="2" />
                    {/* Glossy highlight */}
                    <path d="M80 100 L120 70 L280 70 L320 100 Z" fill="url(#gloss)" />
                    {/* Windows */}
                    <path d="M120 75 L130 95 L270 95 L280 75 Z" fill="rgba(0,0,0,0.4)" />
                    <path d="M135 78 L145 92 L260 92 L265 78 Z" fill="rgba(100,200,255,0.15)" />
                    {/* Wheels */}
                    <circle cx="120" cy="180" r="30" fill="#1a1a1a" stroke="#333" strokeWidth="3" />
                    <circle cx="120" cy="180" r="15" fill="#333" />
                    <circle cx="120" cy="180" r="5" fill="#555" />
                    <circle cx="280" cy="180" r="30" fill="#1a1a1a" stroke="#333" strokeWidth="3" />
                    <circle cx="280" cy="180" r="15" fill="#333" />
                    <circle cx="280" cy="180" r="5" fill="#555" />
                    {/* Headlights */}
                    <rect x="310" y="110" width="20" height="15" rx="3" fill="#FFD700" opacity="0.8" />
                    <rect x="310" y="130" width="15" height="10" rx="2" fill="#FF6600" opacity="0.6" />
                    {/* Tail lights */}
                    <rect x="65" y="110" width="15" height="20" rx="3" fill="#FF2222" opacity="0.7" />
                    {/* Water droplets */}
                    <circle cx="150" cy="90" r="3" fill="rgba(255,255,255,0.5)" />
                    <circle cx="200" cy="85" r="2" fill="rgba(255,255,255,0.4)" />
                    <circle cx="250" cy="92" r="2.5" fill="rgba(255,255,255,0.5)" />
                    <circle cx="170" cy="95" r="1.5" fill="rgba(255,255,255,0.3)" />
                    <circle cx="230" cy="88" r="2" fill="rgba(255,255,255,0.4)" />
                    <circle cx="180" cy="105" r="1" fill="rgba(255,255,255,0.3)" />
                    <circle cx="260" cy="100" r="1.5" fill="rgba(255,255,255,0.4)" />
                    <circle cx="140" cy="100" r="2" fill="rgba(255,255,255,0.35)" />
                    {/* Ground reflection */}
                    <ellipse cx="200" cy="215" rx="160" ry="10" fill="rgba(0,200,83,0.15)" />
                  </svg>
                </div>

                {/* Stats overlay */}
                <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
                    <div className="text-electric-green font-black text-xl">5+</div>
                    <div className="text-white/60 text-xs">Ani experiență</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
                    <div className="text-electric-green font-black text-xl">5000+</div>
                    <div className="text-white/60 text-xs">Mașini service</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
                    <div className="text-electric-green font-black text-xl">4.9★</div>
                    <div className="text-white/60 text-xs">Rating clienți</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  const { lang, t } = useLanguage();

  const cards = [
    {
      id: 'carWash',
      icon: (
        <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none">
          <rect x="5" y="15" width="30" height="20" rx="3" stroke="currentColor" strokeWidth="2" />
          <path d="M8 25 L12 18 L28 18 L32 25" stroke="currentColor" strokeWidth="1.5" fill="none" />
          <circle cx="12" cy="33" r="3" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="28" cy="33" r="3" stroke="currentColor" strokeWidth="1.5" />
          <path d="M15 10 Q20 6 25 10" stroke="currentColor" strokeWidth="1.5" fill="none" />
          <path d="M18 8 Q20 5 22 8" stroke="currentColor" strokeWidth="1.5" fill="none" />
        </svg>
      ),
      items: t.services.carWash.items,
      title: t.services.carWash.title,
    },
    {
      id: 'vulcanization',
      icon: (
        <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none">
          <circle cx="20" cy="20" r="14" stroke="currentColor" strokeWidth="2" />
          <circle cx="20" cy="20" r="8" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="20" cy="20" r="3" stroke="currentColor" strokeWidth="1.5" />
          <path d="M10 35 L12 28 L28 28 L30 35" stroke="currentColor" strokeWidth="1.5" />
          <path d="M20 34 L20 28" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      ),
      items: t.services.vulcanization.items,
      title: t.services.vulcanization.title,
    },
    {
      id: 'cafe',
      icon: (
        <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none">
          <rect x="6" y="12" width="22" height="20" rx="3" stroke="currentColor" strokeWidth="2" />
          <path d="M28 18 C34 18 34 24 28 24" stroke="currentColor" strokeWidth="2" />
          <path d="M10 32 L12 36 L22 36 L24 32" stroke="currentColor" strokeWidth="1.5" />
          <path d="M14 10 Q16 7 20 7 Q24 7 26 10" stroke="currentColor" strokeWidth="1.5" />
          <path d="M15 8 Q17 5 20 5 Q23 5 25 8" stroke="currentColor" strokeWidth="1" opacity="0.5" />
          <path d="M14 15 L18 15 L16 19 L20 19 L18 23" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
        </svg>
      ),
      title: t.services.cafe.title,
      isCafe: true,
      desc1: t.services.cafe.desc1,
      desc2: t.services.cafe.desc2,
      desc3: t.services.cafe.desc3,
    },
  ];

  return (
    <section id="services" className="py-20 md:py-28 foam-bg relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="bubble w-80 h-80 top-1/4 -left-40 opacity-5" />
        <div className="bubble w-96 h-96 bottom-1/3 -right-48 opacity-5" style={{ animationDelay: '2.5s' }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-electric-green font-semibold text-sm uppercase tracking-widest">Services</span>
          <h2 className="text-4xl md:text-5xl font-black text-deep-charcoal mt-3 mb-4">{t.services.title}</h2>
          <p className="text-slate-gray/70 text-lg max-w-2xl mx-auto">{t.services.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((card) => (
            <div
              key={card.id}
              id={card.id === 'cafe' ? 'cafe' : ''}
              className={`group relative rounded-3xl transition-all duration-500 hover:-translate-y-2 ${
                card.isCafe
                  ? 'bg-gradient-to-br from-electric-green to-green-600 text-white shadow-xl hover:shadow-2xl'
                  : 'bg-white border border-gray-100 shadow-lg hover:shadow-xl'
              }`}
            >
              <div className="p-8">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all ${
                  card.isCafe
                    ? 'bg-white/20 text-white'
                    : 'bg-electric-green/10 text-electric-green group-hover:bg-electric-green group-hover:text-white'
                }`}>
                  {card.icon}
                </div>

                <h3 className={`text-2xl font-bold mb-6 ${
                  card.isCafe ? 'text-white' : 'text-deep-charcoal'
                }`}>
                  {card.title}
                </h3>

                {card.isCafe ? (
                  <div className="space-y-4">
                    <p className="text-white/90 leading-relaxed">{card.desc1}</p>
                    <p className="text-white/90 leading-relaxed">{card.desc2}</p>
                    <div className="mt-6 flex items-center gap-3 text-white/80">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.858 15.355-5.858 21.213 0" />
                      </svg>
                      <span className="text-sm font-medium">Wi-Fi Gratuit</span>
                    </div>
                    <p className="text-white/80 text-sm italic mt-4">{card.desc3}</p>
                  </div>
                ) : (
                  <ul className="space-y-4">
                    {card.items.map((item, i) => (
                      <li key={i} className="flex items-center justify-between pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                        <span className="text-deep-charcoal/80 font-medium">{item.name}</span>
                        <span className="text-electric-green font-bold text-lg whitespace-nowrap ml-4">{item.price}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className={`absolute top-0 right-0 w-16 h-16 rounded-bl-3xl ${
                card.isCafe ? 'bg-white/10' : 'bg-electric-green/5'
              }`} />
            </div>
          ))}
        </div>

        {/* CTA under services */}
        <div className="text-center mt-12">
          <a
            href="tel:+37360500003"
            className="inline-flex items-center gap-3 bg-deep-charcoal hover:bg-slate-gray text-white font-bold px-8 py-4 rounded-full transition-all shadow-lg hover:shadow-xl"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            {t.hero.ctaCall}
          </a>
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  const { lang } = useLanguage();

  const plansRo = [
    {
      name: 'Express Exterior',
      price: '120 MDL',
      features: ['Spălare presiune', 'Șamponare activă', 'Clătire și uscare', 'Protecție ceară'],
      icon: '🚗',
    },
    {
      name: 'Standard (Interior + Exterior)',
      price: '220 MDL',
      features: ['Tot de la Express', 'Aspirare interior', 'Curățare panouri', 'Curățare geamuri', 'Uscare completă'],
      icon: '✨',
      popular: true,
    },
    {
      name: 'Premium Detail',
      price: '450 MDL',
      features: ['Tot de la Standard', 'Curățare profundă', 'Tratament ceramic', 'Lustruire faruri', 'Aromatizare habitaclu'],
      icon: '👑',
    },
  ];

  const plansRu = [
    {
      name: 'Экспресс (Кузов)',
      price: '120 MDL',
      features: ['Мойка давлением', 'Активное мытье', 'Ополаскивание и сушка', 'Восковая защита'],
      icon: '🚗',
    },
    {
      name: 'Стандарт (Салон + Кузов)',
      price: '220 MDL',
      features: ['Всё из Экспресс', 'Пылесос салона', 'Чистка панелей', 'Чистка стекол', 'Полная сушка'],
      icon: '✨',
      popular: true,
    },
    {
      name: 'Премиум Детейлинг',
      price: '450 MDL',
      features: ['Всё из Стандарт', 'Глубокая чистка', 'Керамическое покрытие', 'Полировка фар', 'Ароматизация'],
      icon: '👑',
    },
  ];

  const plans = lang === 'ro' ? plansRo : plansRu;

  return (
    <section id="prices" className="py-20 md:py-28 bg-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="bubble w-72 h-72 top-10 right-1/4 opacity-5" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-electric-green font-semibold text-sm uppercase tracking-widest">Prețuri</span>
          <h2 className="text-4xl md:text-5xl font-black text-deep-charcoal mt-3 mb-4">
            {lang === 'ro' ? 'Planuri de Spălare' : 'Планы Мойки'}
          </h2>
          <p className="text-slate-gray/70 text-lg max-w-2xl mx-auto">
            {lang === 'ro' ? 'Alege pachetul potrivit pentru mașina ta' : 'Выберите подходящий пакет для вашего автомобиля'}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`relative rounded-3xl transition-all duration-500 hover:-translate-y-2 ${
                plan.popular
                  ? 'bg-gradient-to-br from-deep-charcoal to-slate-gray text-white shadow-2xl scale-105 md:scale-110'
                  : 'bg-white border border-gray-100 shadow-lg hover:shadow-xl'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-electric-green text-white text-xs font-bold px-4 py-1 rounded-full">
                  {lang === 'ro' ? 'Cel Mai Popular' : 'Самый Популярный'}
                </div>
              )}

              <div className="p-8">
                <div className="text-4xl mb-4">{plan.icon}</div>
                <h3 className={`text-xl font-bold mb-4 ${plan.popular ? 'text-white' : 'text-deep-charcoal'}`}>
                  {plan.name}
                </h3>
                <div className={`text-3xl font-black mb-6 ${plan.popular ? 'text-electric-green' : 'text-electric-green'}`}>
                  {plan.price}
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feat, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <svg className={`w-5 h-5 mt-0.5 flex-shrink-0 text-electric-green`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className={`text-sm ${plan.popular ? 'text-white/80' : 'text-slate-gray/70'}`}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href="tel:+37360500003"
                  className={`block text-center font-bold py-3 rounded-full transition-all ${
                    plan.popular
                      ? 'bg-electric-green hover:bg-green-500 text-white'
                      : 'bg-electric-green/10 hover:bg-electric-green text-electric-green hover:text-white'
                  }`}
                >
                  {lang === 'ro' ? 'Rezervă Acum' : 'Забронировать Сейчас'}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const { lang } = useLanguage();
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = lang === 'ro'
    ? [
        { name: 'Andrei M.', text: 'Managerul este extrem de plăcut și amabil. Serviciu rapid și de calitate!', rating: 5 },
        { name: 'Elena C.', text: 'Cea mai bună spălătorie din Chișinău. Cafeaua de la cafenea este delicioasă!', rating: 5 },
        { name: 'Dmitrii P.', text: 'Am schimbat anvelopele în 30 de minute. Prețuri corecte, personal profesionist.', rating: 5 },
        { name: 'Maria T.', text: 'Spălarea premium merită fiecare leu. Mașina strălucește ca nouă!', rating: 5 },
        { name: 'Victor R.', text: 'Wi-Fi rapid, cafea excelentă, iar mașina e gata într-un timp record. Recomand!', rating: 5 },
      ]
    : [
        { name: 'Андрей М.', text: 'Менеджер очень приятный и любезный. Быстрое и качественное обслуживание!', rating: 5 },
        { name: 'Елена К.', text: 'Лучшая мойка в Кишиневе. Кофе в кафе просто восхитительный!', rating: 5 },
        { name: 'Дмитрий П.', text: 'Поменял шины за 30 минут. Адекватные цены, профессиональный персонал.', rating: 5 },
        { name: 'Мария Т.', text: 'Премиум мойка стоит каждой леи. Машина сияет как новая!', rating: 5 },
        { name: 'Виктор Р.', text: 'Быстрый Wi-Fi, отличный кофе, а машина готова в рекордные сроки. Рекомендую!', rating: 5 },
      ];

  const scrollTo = (index) => {
    setActiveIndex(index);
    if (scrollRef.current) {
      const cardWidth = scrollRef.current.scrollWidth / testimonials.length;
      scrollRef.current.scrollTo({ left: cardWidth * index, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 md:py-28 foam-bg relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="bubble w-96 h-96 bottom-0 left-1/4 opacity-5" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-electric-green font-semibold text-sm uppercase tracking-widest">Reviews</span>
          <h2 className="text-4xl md:text-5xl font-black text-deep-charcoal mt-3 mb-4">
            {lang === 'ro' ? 'Ce Spun Clienții Noștri' : 'Отзывы Клиентов'}
          </h2>
        </div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-3xl mx-auto">
          <div
            ref={scrollRef}
            className="testimonial-carousel flex overflow-x-auto snap-x snap-mandatory gap-6 pb-4"
          >
            {testimonials.map((item, i) => (
              <div key={i} className="min-w-full snap-center">
                <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 text-center">
                  {/* Stars */}
                  <div className="flex justify-center gap-1 mb-4">
                    {[...Array(5)].map((_, j) => (
                      <svg key={j} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>

                  <p className="text-lg text-deep-charcoal/80 leading-relaxed mb-6 italic">
                    "{item.text}"
                  </p>

                  <div className="flex items-center justify-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-electric-green/20 text-electric-green flex items-center justify-center font-bold text-sm">
                      {item.name.charAt(0)}
                    </div>
                    <span className="font-semibold text-deep-charcoal">{item.name}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => scrollTo(i)}
                className={`w-3 h-3 rounded-full transition-all ${
                  i === activeIndex ? 'bg-electric-green w-8' : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const { lang, t } = useLanguage();

  return (
    <footer id="contacts" className="bg-deep-charcoal text-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="bubble w-64 h-64 top-10 right-10 opacity-5" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Info */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-full bg-electric-green flex items-center justify-center">
                <span className="text-white font-black text-xl">WT</span>
              </div>
              <span className="text-2xl font-black">
                WASH <span className="text-electric-green">TIME</span>
              </span>
            </div>

            <div className="space-y-6">
              {/* Schedule */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-electric-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">{t.footer.schedule}</h4>
                  <p className="text-white/70">{t.footer.scheduleTime}</p>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-electric-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">{lang === 'ro' ? 'Adresă' : 'Адрес'}</h4>
                  <a
                    href="https://maps.google.com/?q=Strada+Bariera+Sculeni+9/3+Chișinău"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/70 hover:text-electric-green transition-colors"
                  >
                    {t.footer.address}
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-electric-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">{lang === 'ro' ? 'Telefon' : 'Телефон'}</h4>
                  <a
                    href="tel:+37360500003"
                    className="text-electric-green hover:text-green-400 font-bold text-xl transition-colors"
                  >
                    {t.footer.phone}
                  </a>
                </div>
              </div>
            </div>

            {/* Quick CTA */}
            <a
              href="tel:+37360500003"
              className="mt-10 inline-flex items-center gap-3 bg-electric-green hover:bg-green-500 text-white font-bold px-8 py-4 rounded-full transition-all shadow-lg hover:shadow-xl cta-pulse"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              {lang === 'ro' ? 'Rezervă Acum' : 'Забронировать Сейчас'}
            </a>
          </div>

          {/* Right: Map */}
          <div className="rounded-3xl overflow-hidden shadow-xl h-full min-h-[300px] lg:min-h-[450px]">
            <iframe
              title="Wash Time Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2717.4567!2d28.8478!3d47.0186!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40c97df38e5b8c3f%3A0x9b8a7c5f3e2d1a0!2sStrada%20Bariera%20Sculeni%209%2F3%2C%20Chi%C8%99in%C4%83u!5e0!3m2!1sro!2s!4v1"
              width="100%"
              height="100%"
              style={{ minHeight: '300px' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            />
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mt-12 pt-8 text-center text-white/40 text-sm">
          {t.footer.rights}
        </div>
      </div>
    </footer>
  );
}

function FloatingButton() {
  const { lang } = useLanguage();

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 md:hidden">
      <a
        href="tel:+37360500003"
        className="flex items-center gap-3 bg-electric-green hover:bg-green-500 text-white font-bold px-8 py-3.5 rounded-full shadow-2xl transition-all cta-pulse"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
        {lang === 'ro' ? 'Rezervă Acum' : 'Забронировать'}
      </a>
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-white font-sans antialiased">
        <Header />
        <main>
          <Hero />
          <ServicesSection />
          <PricingSection />
          <TestimonialsSection />
        </main>
        <Footer />
        <FloatingButton />
      </div>
    </LanguageProvider>
  );
}

export default App;