import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { MapPin, HeartHandshake, Sparkles, ArrowRight, Sun } from 'lucide-react';
import { playClickSound, playHoverSound } from '../utils/sound';

export default function Hero({ onOpenBlog }) {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.hero-reveal',
        { y: 36, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.12 }
      ).fromTo(
        frameRef.current,
        { scale: 0.92, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.05, ease: 'back.out(1.1)' },
        '-=0.7'
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);

    gsap.to(el, {
      rotateY: x * 7,
      rotateX: -y * 5,
      duration: 0.4,
      ease: 'power1.out',
    });
  };

  const handleMouseLeave = () => {
    if (!frameRef.current) return;
    gsap.to(frameRef.current, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.7,
      ease: 'power2.out',
    });
  };

  const scrollToSection = (id) => {
    playClickSound();
    if (window.lenis) {
      window.lenis.scrollTo(id);
    } else {
      document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[100dvh] w-full flex items-center justify-center overflow-hidden bg-[#FBF7F0] px-4 sm:px-6 md:px-12 pt-24 pb-12 sm:py-24"
      style={{
        backgroundImage:
          'radial-gradient(circle at 50% 35%, #FFFDF8 0%, #F7EFE2 55%, #EEDFC8 100%)',
      }}
    >
      {/* Subtle Sacred Background Watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden opacity-[0.045]">
        <span
          className="font-black text-[#7A1926] font-display whitespace-nowrap uppercase"
          style={{ fontSize: 'clamp(44px, 13vw, 220px)' }}
        >
          JAI SHRI SHYAM
        </span>
      </div>

      {/* Soft Divine Golden Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[540px] h-[300px] sm:h-[540px] rounded-full blur-[90px] sm:blur-[110px] pointer-events-none opacity-45"
        style={{
          background: 'radial-gradient(circle, rgba(229,169,60,0.45) 0%, rgba(122,25,38,0.12) 60%, transparent 100%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
        {/* Left Devotional Title & Info */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
          <div className="hero-reveal inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-[#7A1926]/10 border border-[#7A1926]/25 text-[#7A1926] text-[10px] sm:text-xs font-mono font-bold tracking-wider uppercase mb-4 sm:mb-5 shadow-sm max-w-full">
            <Sparkles size={14} className="text-[#B87D14] shrink-0" />
            <span className="truncate sm:whitespace-normal">HAARE KA SAHARA — BABA SHYAM HAMARA</span>
          </div>

          <h1
            ref={titleRef}
            className="hero-reveal font-black font-display text-[#2B080E] leading-[1.04] tracking-tight uppercase mb-4 sm:mb-5"
            style={{ fontSize: 'clamp(30px, 5.6vw, 76px)' }}
          >
            SHRI KHATU SHYAM
            <span className="block text-[#7A1926]">BABA DARBAR</span>
          </h1>

          <p className="hero-reveal text-sm sm:text-lg text-[#4A2028] font-hindi leading-relaxed max-w-xl mb-5 sm:mb-6 font-medium px-1 sm:px-0">
            शीश के दानी, कलियुग के अवतारी श्री श्याम बाबा एवं उनके अनन्य भक्त पंडित जी के पावन चरणों में कोटि-कोटि नमन।
            भक्ति, सेवा, रविवारीय दर्शन और निशान यात्रा का पावन संगम।
          </p>

          {/* Address Pill */}
          <div className="hero-reveal inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-2xl bg-white/85 backdrop-blur border border-[#E5A93C]/50 text-[#2B080E] text-[11px] sm:text-sm font-mono font-semibold shadow-sm mb-6 sm:mb-8 max-w-full">
            <MapPin size={15} className="text-[#7A1926] shrink-0" />
            <span>Address: Botanical Garden, Howrah - 711103</span>
          </div>

          {/* Action Buttons */}
          <div className="hero-reveal w-full sm:w-auto flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-3">
            <button
              onClick={() => scrollToSection('#seva')}
              onMouseEnter={playHoverSound}
              className="w-full sm:w-auto justify-center px-6 py-3.5 rounded-full bg-gradient-to-r from-[#7A1926] to-[#4A0E17] hover:from-[#962031] hover:to-[#5E121D] text-white font-mono font-bold text-xs sm:text-sm tracking-wider shadow-[0_12px_30px_rgba(122,25,38,0.3)] border border-[#E5A93C]/50 inline-flex items-center gap-2 cursor-pointer transition-all hover:scale-[1.03]"
            >
              <HeartHandshake size={17} className="text-[#FFD166]" />
              <span>BABA SEVA &amp; DONATION</span>
            </button>

            <button
              onClick={() => {
                playClickSound();
                if (onOpenBlog) onOpenBlog('ravivar');
              }}
              onMouseEnter={playHoverSound}
              className="w-full sm:w-auto justify-center px-6 py-3.5 rounded-full bg-gradient-to-r from-[#E5A93C] to-[#C8841E] hover:from-[#F2B94B] hover:to-[#D48E24] text-[#2B080E] font-mono font-extrabold text-xs sm:text-sm tracking-wider border border-[#7A1926]/25 shadow-md inline-flex items-center gap-2 cursor-pointer transition-all hover:scale-[1.03]"
            >
              <Sun size={16} />
              <span>RAVIVAR BLOG</span>
            </button>

            <button
              onClick={() => {
                playClickSound();
                if (onOpenBlog) onOpenBlog('images');
              }}
              onMouseEnter={playHoverSound}
              className="w-full sm:w-auto justify-center px-6 py-3.5 rounded-full bg-white/90 hover:bg-white text-[#2B080E] font-mono font-bold text-xs sm:text-sm tracking-wider border border-[#7A1926]/25 hover:border-[#7A1926] shadow-sm inline-flex items-center gap-2 cursor-pointer transition-all hover:scale-[1.03]"
            >
              <span>OPEN BLOG GALLERY</span>
              <ArrowRight size={16} className="text-[#7A1926]" />
            </button>
          </div>
        </div>

        {/* Right Framed Khatu Shyam Baba & Bhakt Pandit Ji Portrait */}
        <div
          className="lg:col-span-5 flex justify-center mt-2 lg:mt-0"
          style={{ perspective: '1200px' }}
        >
          <div
            ref={frameRef}
            className="relative w-full max-w-[300px] sm:max-w-[360px] lg:max-w-[390px] aspect-[3/4] rounded-[1.75rem] sm:rounded-[2rem] p-2.5 sm:p-3 bg-gradient-to-b from-[#E5A93C] via-[#7A1926] to-[#2B080E] shadow-[0_24px_60px_rgba(74,16,24,0.35)]"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div className="relative w-full h-full rounded-[1.55rem] overflow-hidden bg-[#1A0509] border border-[#FFD166]/40">
              <img
                src="/assets/ravivar-baba-panditji.jpg"
                alt="Shri Khatu Shyam Baba with Bhakt Pandit Ji"
                className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A0407]/95 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3.5 left-3.5 right-3.5 bg-[#140306]/85 backdrop-blur-md border border-[#E5A93C]/40 rounded-2xl px-3.5 py-2.5 text-center">
                <span className="block text-[11px] sm:text-xs font-display font-extrabold tracking-wider text-[#FFD166] uppercase">
                  BABA SHYAM &amp; BHAKT PANDIT JI
                </span>
                <span className="block text-[10px] sm:text-[11px] font-mono text-neutral-200 mt-0.5">
                  Botanical Garden, Howrah - 711103
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
