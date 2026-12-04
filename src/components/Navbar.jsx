import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, User, HeartHandshake, BookOpen, PhoneCall, Sun } from 'lucide-react';
import { playClickSound, playHoverSound } from '../utils/sound';

export default function Navbar({ onOpenContact, onOpenBlog }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDarkBg, setIsDarkBg] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 20);

      const darkSectionIds = ['about', 'seva', 'contact'];
      let inDark = false;

      for (const id of darkSectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 70 && rect.bottom >= 25) {
            inDark = true;
            break;
          }
        }
      }
      setIsDarkBg(inDark);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (link) => {
    playClickSound();
    setMobileMenuOpen(false);

    if (link.isBlog && onOpenBlog) {
      onOpenBlog(link.blogTab || 'images');
      return;
    }

    if (window.lenis) {
      window.lenis.scrollTo(link.href);
    } else {
      document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { label: 'ABOUT', href: '#about', icon: <User size={16} /> },
    { label: 'SEVA & DONATION', href: '#seva', icon: <HeartHandshake size={16} /> },
    { label: 'RAVIVAR', href: '#blog', icon: <Sun size={16} />, isBlog: true, blogTab: 'ravivar' },
    { label: 'BLOG', href: '#blog', icon: <BookOpen size={16} />, isBlog: true, blogTab: 'images' },
    { label: 'CONTACT', href: '#contact', icon: <PhoneCall size={16} /> },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 px-3.5 sm:px-6 md:px-12 py-3 sm:py-4 transition-all duration-300 ${
        isScrolled
          ? isDarkBg
            ? 'bg-[#120306]/90 backdrop-blur-xl border-b border-[#4A1018]/40 shadow-[0_10px_30px_rgba(0,0,0,0.6)]'
            : 'bg-[#FBF7F0]/90 backdrop-blur-xl border-b border-[#7A1926]/15 shadow-[0_10px_30px_rgba(0,0,0,0.06)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
        {/* Brand / Logo */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            playClickSound();
            if (window.lenis) {
              window.lenis.scrollTo(0);
            } else {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          onMouseEnter={playHoverSound}
          className="group flex items-center gap-2.5 sm:gap-3 tracking-tight cursor-pointer shrink-0 min-w-0"
        >
          <div
            className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center font-bold text-[11px] sm:text-xs transition-all duration-300 group-hover:scale-105 shrink-0 ${
              isDarkBg
                ? 'bg-gradient-to-br from-[#7A1926] to-[#2A060C] text-[#FFD166] border border-[#E5A93C]/50 shadow-[0_0_14px_rgba(229,169,60,0.3)]'
                : 'bg-gradient-to-br from-[#7A1926] to-[#3B0A11] text-[#FFD166] border border-[#E5A93C]/40 shadow-sm'
            }`}
          >
            KS
          </div>
          <div className="flex flex-col min-w-0">
            <span
              className={`font-extrabold text-xs sm:text-sm tracking-wider font-display transition-colors duration-300 truncate ${
                isDarkBg ? 'text-white' : 'text-[#2B080E]'
              }`}
            >
              KHATU SHYAM BABA
            </span>
            <span
              className={`text-[9px] sm:text-[10px] tracking-widest font-mono transition-colors duration-300 truncate ${
                isDarkBg ? 'text-[#F3B3BC] font-semibold' : 'text-[#7A1926]'
              }`}
            >
              Botanical Garden, Howrah
            </span>
          </div>
        </a>

        {/* Center Desktop Navigation Pill */}
        <nav
          className={`hidden md:flex items-center gap-1 p-1 rounded-full transition-all duration-300 ${
            isDarkBg
              ? 'bg-[#180508]/90 backdrop-blur-md border border-[#4A1018]/45 shadow-lg'
              : 'bg-white/85 backdrop-blur-md border border-[#7A1926]/15 shadow-sm'
          }`}
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onMouseEnter={playHoverSound}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link);
              }}
              className={`px-3.5 xl:px-4 py-1.5 text-[11px] xl:text-xs font-semibold rounded-full transition-all duration-200 tracking-wider font-mono cursor-pointer ${
                isDarkBg
                  ? 'text-neutral-300 hover:text-white hover:bg-white/10'
                  : 'text-[#3B0A11] hover:text-[#7A1926] hover:bg-[#7A1926]/5'
              }`}
            >
              <span className="hover-underline-maroon">{link.label}</span>
            </a>
          ))}
        </nav>

        {/* Right Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={() => handleNavClick({ href: '#seva' })}
              onMouseEnter={playHoverSound}
              className={`h-9 inline-flex items-center gap-1.5 px-3.5 rounded-full text-xs font-semibold tracking-wider transition-all font-mono cursor-pointer border select-none ${
                isDarkBg
                  ? 'bg-gradient-to-r from-[#320810] to-[#180508] hover:from-[#5A121E] hover:to-[#2A080E] text-[#FFD166] hover:text-white border-[#E5A93C]/50 shadow-[0_0_15px_rgba(229,169,60,0.2)] hover:scale-105'
                  : 'bg-white hover:bg-[#FFF9ED] text-[#7A1926] border-[#E5A93C] shadow-sm hover:scale-105'
              }`}
            >
              <HeartHandshake size={14} className="shrink-0" />
              <span>BABA SEVA</span>
            </button>

            <button
              onClick={() => {
                playClickSound();
                if (onOpenContact) onOpenContact();
                else handleNavClick({ href: '#contact' });
              }}
              onMouseEnter={playHoverSound}
              className={`h-9 inline-flex items-center gap-1.5 px-4 rounded-full text-xs font-semibold tracking-wider transition-all font-mono select-none cursor-pointer ${
                isDarkBg
                  ? 'bg-gradient-to-r from-[#7A1926] to-[#3B0A11] hover:from-[#962031] text-white border border-[#E5A93C]/40 shadow-[0_0_15px_rgba(122,25,38,0.4)]'
                  : 'bg-[#7A1926] text-white hover:bg-[#5A121C] shadow'
              }`}
            >
              <span>CONNECT WITH US</span>
              <ArrowUpRight size={14} />
            </button>
          </div>

          <button
            onClick={() => {
              playClickSound();
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            aria-label="Toggle Navigation Menu"
            className={`md:hidden p-2 rounded-xl transition-all cursor-pointer flex items-center justify-center ${
              isDarkBg
                ? 'text-white hover:bg-white/10 active:scale-95'
                : 'text-[#2B080E] hover:bg-black/5 active:scale-95'
            }`}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          data-lenis-prevent
          style={{
            backgroundColor: isDarkBg ? '#100204' : '#FFFFFF',
            color: isDarkBg ? '#FFFFFF' : '#2B080E',
          }}
          className={`md:hidden mt-3 mx-auto w-full max-w-sm sm:max-w-md max-h-[calc(100dvh-5rem)] overflow-y-auto rounded-2xl p-4 sm:p-5 border-2 shadow-2xl flex flex-col gap-2.5 animate-fadeIn transition-colors duration-300 ${
            isDarkBg
              ? 'border-[#7A1926] shadow-[0_30px_90px_rgba(0,0,0,0.98)] text-white'
              : 'border-[#7A1926] shadow-[0_25px_70px_rgba(0,0,0,0.22)] text-[#2B080E]'
          }`}
        >
          <div className="flex flex-col space-y-1.5">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link);
                }}
                className={`flex items-center justify-between px-4 py-3 rounded-xl font-mono font-bold text-xs tracking-wider transition-all cursor-pointer shadow-sm border ${
                  isDarkBg
                    ? 'bg-[#1E0508] hover:bg-[#340910] border-[#5A141E] text-white'
                    : 'bg-[#FBF7F0] hover:bg-[#F3E9D8] border-[#E5A93C]/40 text-[#2B080E]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={isDarkBg ? 'text-[#FFD166]' : 'text-[#7A1926]'}>
                    {link.icon}
                  </span>
                  <span className="font-extrabold tracking-wider">{link.label}</span>
                </div>
                <span className={`text-sm font-bold ${isDarkBg ? 'text-[#FFD166]' : 'text-[#7A1926]'}`}>
                  →
                </span>
              </a>
            ))}
          </div>

          <div className={`h-[1px] w-full my-0.5 ${isDarkBg ? 'bg-[#5A141E]/70' : 'bg-neutral-200'}`} />

          <button
            onClick={() => handleNavClick({ href: '#seva' })}
            className={`w-full py-3.5 px-4 rounded-xl text-xs font-black font-mono tracking-wider flex items-center justify-center gap-2 border-2 cursor-pointer active:scale-95 transition-all text-center ${
              isDarkBg
                ? 'bg-[#2A060C] hover:bg-[#3D0A13] text-[#FFD166] border-[#E5A93C]/60'
                : 'bg-[#FFF9ED] hover:bg-[#F7EBD2] text-[#7A1926] border-[#E5A93C]'
            }`}
          >
            <HeartHandshake size={16} className="shrink-0" />
            <span>BABA SEVA &amp; DONATION QR</span>
          </button>

          <button
            onClick={() => {
              playClickSound();
              setMobileMenuOpen(false);
              if (onOpenContact) onOpenContact();
              else handleNavClick({ href: '#contact' });
            }}
            className="w-full py-3.5 px-4 rounded-xl text-xs font-black font-mono tracking-wider flex items-center justify-center gap-2 border cursor-pointer active:scale-95 transition-all text-center bg-[#7A1926] hover:bg-[#962031] text-white border-[#E5A93C]/50 shadow-md"
          >
            <span>CONNECT WITH US</span>
            <ArrowUpRight size={16} className="shrink-0" />
          </button>
        </div>
      )}
    </header>
  );
}
