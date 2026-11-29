import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, Crown, Heart, Flame } from 'lucide-react';
import { playHoverSound } from '../utils/sound';

gsap.registerPlugin(ScrollTrigger);

export default function AboutMe() {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-reveal',
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const rotateX = (-y / rect.height) * 10;
    const rotateY = (x / rect.width) * 10;

    gsap.to(card, {
      rotateX,
      rotateY,
      duration: 0.4,
      ease: 'power1.out',
    });
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    gsap.to(cardRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: 'power2.out',
    });
  };

  const titles = [
    { label: 'Sheesh Ke Dani', icon: <Crown size={14} className="text-[#FFD166]" /> },
    { label: 'Haare Ka Sahara', icon: <Heart size={14} className="text-[#FF758F]" /> },
    { label: 'Lakhdatar Shyam', icon: <Sparkles size={14} className="text-[#FFD166]" /> },
    { label: 'Morchhadi Dharak', icon: <Flame size={14} className="text-[#FFD166]" /> },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full py-12 sm:py-16 md:py-24 px-4 sm:px-6 md:px-12 bg-[#0A0507] text-white overflow-hidden"
      style={{
        backgroundImage:
          'radial-gradient(ellipse at 50% 15%, rgba(92, 16, 28, 0.45) 0%, rgba(28, 5, 10, 0.3) 50%, rgba(10, 5, 7, 1) 92%)',
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header (English) */}
        <div className="about-reveal mb-8 sm:mb-10">
          <span className="inline-block text-[11px] sm:text-xs font-mono font-bold tracking-widest text-[#FFD166] uppercase mb-2">
            GLORY OF SHRI SHYAM BABA
          </span>
          <h2
            className="text-2xl sm:text-4xl md:text-5xl font-black font-display tracking-tight uppercase leading-tight"
            style={{
              background: 'linear-gradient(180deg, #FFFFFF 0%, #FFD166 55%, #C87A28 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            ABOUT KHATU SHYAM BABA
          </h2>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
          {/* Left Text / Story Column */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="about-reveal space-y-4 sm:space-y-5 font-hindi text-neutral-200 leading-relaxed">
              <p className="text-base sm:text-lg md:text-xl text-white font-semibold leading-relaxed">
                महाभारत काल के परम पराक्रमी वीर <span className="text-[#FFD166]">बर्बरीक</span> (भीम के पौत्र और घटोत्कच के पुत्र) ने भगवान श्रीकृष्ण के मांगने पर बिना किसी संकोच के अपना <span className="text-[#FFD166]">शीश काटकर श्रीकृष्ण को दान</span> कर दिया था।
              </p>
              <p className="text-neutral-300 text-sm md:text-base leading-loose">
                उनके इस अद्वितीय त्याग, सत्यनिष्ठा और भक्ति से प्रसन्न होकर भगवान श्रीकृष्ण ने उन्हें वरदान दिया कि कलियुग में वे उन्हीं के नाम <strong className="text-white">'श्याम'</strong> से घर-घर पूजे जाएंगे और जो भी भक्त सच्चे मन से उनके दरबार में आएगा, उसकी हर विपदा दूर होगी। इसी परम बलिदान के कारण बाबा को पूरे विश्व में श्रद्धा और प्रेम से <strong className="text-[#FFD166]">'शीश के दानी'</strong> तथा <strong className="text-[#FFD166]">'हारे का सहारा'</strong> कहा जाता है।
              </p>
            </div>

            {/* Sacred Highlights */}
            <div className="about-reveal grid grid-cols-2 sm:grid-cols-3 gap-4 my-6 sm:my-7 py-4 sm:py-5 border-y border-[#E5A93C]/20">
              <div>
                <span className="block text-base sm:text-lg md:text-xl font-black font-display text-[#FFD166] uppercase">
                  SHEESH DAAN
                </span>
                <span className="text-xs font-hindi text-neutral-300">
                  श्रीकृष्ण को महाबलिदान
                </span>
              </div>
              <div>
                <span className="block text-base sm:text-lg md:text-xl font-black font-display text-[#FFD166] uppercase">
                  KALIYUG DEV
                </span>
                <span className="text-xs font-hindi text-neutral-300">
                  हारे का सहारा बाबा श्याम
                </span>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="block text-base sm:text-lg md:text-xl font-black font-display text-[#FFD166] uppercase">
                  HOWRAH DARBAR
                </span>
                <span className="text-xs font-hindi text-neutral-300">
                  बॉटनिकल गार्डन - 711103
                </span>
              </div>
            </div>

            {/* Devotional Titles Pills */}
            <div className="about-reveal">
              <span className="text-xs font-mono font-bold tracking-widest text-[#F3B3BC] block mb-3 uppercase">
                SACRED TITLES OF BABA
              </span>
              <div className="flex flex-wrap gap-2">
                {titles.map((item) => (
                  <span
                    key={item.label}
                    onMouseEnter={playHoverSound}
                    className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-[#180508]/90 border border-[#E5A93C]/35 text-[11px] sm:text-xs font-mono font-medium text-neutral-100 hover:text-white hover:bg-[#2B080E] hover:border-[#FFD166]/60 transition-colors cursor-default shadow-sm"
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Portrait Column */}
          <div className="lg:col-span-5 flex justify-center perspective-1000">
            <div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="about-reveal relative w-full max-w-[290px] sm:max-w-[340px] aspect-[4/5] rounded-2xl overflow-hidden shadow-xl bg-gradient-to-b from-[#2A070D] via-[#120306] to-[#0A0507] border border-[#E5A93C]/40 p-2 sm:p-2.5 transition-all duration-500 hover:border-[#FFD166]/70 hover:shadow-[0_20px_50px_rgba(229,169,60,0.2)]"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="relative w-full h-full rounded-xl overflow-hidden bg-black">
                <img
                  src="/assets/shyam-darshan-2.jpg"
                  alt="Sheesh Ke Dani Khatu Shyam Baba"
                  className="w-full h-full object-cover object-top scale-100 hover:scale-105 transition-transform duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-[#25060B]/20 to-transparent pointer-events-none" />

                <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between gap-2">
                  <div className="bg-[#0F0305]/90 backdrop-blur-md px-3.5 py-2 rounded-xl border border-[#E5A93C]/40">
                    <span className="block text-xs font-display font-bold text-[#FFD166]">
                      SHEESH KE DANI
                    </span>
                    <span className="block text-[10px] font-mono text-neutral-200">
                      Botanical Garden, Howrah
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-[#0F0305]/85 backdrop-blur px-2.5 py-1 rounded-full border border-[#E5A93C]/40 shrink-0">
                    <span className="w-2 h-2 rounded-full bg-[#FFD166] animate-pulse" />
                    <span className="text-[10px] font-mono text-white/95">JAI SHRI SHYAM</span>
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
