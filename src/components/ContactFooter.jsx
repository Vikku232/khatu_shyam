import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowUp,
  HeartHandshake,
  Send,
  Check,
  MessageCircle,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { playHoverSound, playClickSound } from '../utils/sound';

gsap.registerPlugin(ScrollTrigger);

const TEMPLE_EMAIL = 'shyammandirbgarden@gmail.com';

export default function ContactFooter({ onOpenBlog }) {
  const [time, setTime] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [messageSent, setMessageSent] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
  const sectionRef = useRef(null);
  const formRef = useRef(null);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString('en-IN', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        })
      );
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-reveal',
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    playClickSound();
    if (!formData.name || !formData.phone || !formData.message) return;

    setIsSubmitting(true);
    setSubmitError(false);

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${TEMPLE_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          message: formData.message,
          _subject: `🙏 New Message: ${formData.name} (Shri Khatu Shyam Mandir)`,
          _captcha: 'false',
          _template: 'table',
        }),
      });

      if (res.ok) {
        setMessageSent(true);
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.7 },
          colors: ['#7A1926', '#E5A93C', '#FFD166', '#ffffff'],
        });
        setFormData({ name: '', phone: '', message: '' });
        setTimeout(() => setMessageSent(false), 7000);
      } else {
        setSubmitError(true);
      }
    } catch {
      const mailtoUrl = `mailto:${TEMPLE_EMAIL}?subject=${encodeURIComponent(
        `New Message - ${formData.name} (Shri Khatu Shyam Mandir)`
      )}&body=${encodeURIComponent(
        `Name: ${formData.name}\nPhone: ${formData.phone}\n\nMessage:\n${formData.message}`
      )}`;
      window.location.href = mailtoUrl;
      setMessageSent(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToTop = () => {
    playClickSound();
    if (window.lenis) {
      window.lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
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
    <footer
      id="contact"
      ref={sectionRef}
      className="relative w-full pt-12 sm:pt-16 md:pt-22 pb-8 px-4 sm:px-6 md:px-12 bg-[#070305] text-white border-t border-[#E5A93C]/20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* 1. Connect With Us + Contact Info & Message Form */}
        <div className="contact-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-12 sm:mb-14">
          {/* Left Column: Connect With Us & Contact Details */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#2B0A12] border border-[#E5A93C]/40 text-[#FFD166] text-[11px] sm:text-xs font-mono font-bold tracking-wider uppercase mb-4">
                <MessageCircle size={14} />
                <span>CONNECT WITH US</span>
              </span>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-display tracking-tight text-white leading-tight uppercase mb-4">
                CONTACT &amp;
                <span className="block text-[#FFD166]">CONNECT WITH US</span>
              </h2>

              <p className="text-sm md:text-base text-neutral-300 font-hindi leading-relaxed mb-6">
                श्री खाटू श्याम बाबा की सेवा, आगामी निशान यात्रा, भजन संध्या या दर्शन से जुड़ी किसी भी जानकारी के लिए हमारे साथ जुड़ें।
              </p>
            </div>

            {/* Contact Details Cards */}
            <div className="space-y-3 sm:space-y-3.5 pt-5 border-t border-white/10">
              {/* Contact Number */}
              <div className="p-3.5 sm:p-4 rounded-2xl bg-[#140509] border border-[#E5A93C]/35 flex items-start gap-3">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#7A1926]/40 border border-[#E5A93C]/40 flex items-center justify-center text-[#FFD166] shrink-0">
                  <Phone size={17} />
                </div>
                <div className="min-w-0">
                  <span className="block text-[11px] sm:text-xs font-mono text-[#F3B3BC] font-semibold uppercase">
                    CONTACT NUMBER (PHONE / WHATSAPP)
                  </span>
                  <span className="block text-sm sm:text-lg font-mono font-bold text-white mt-0.5">
                    +91 XXXXX XXXXX
                  </span>
                  <span className="block text-[11px] font-hindi text-neutral-400 mt-0.5">
                    (कृपया अपना संपर्क नंबर बताएं, यहाँ तुरंत अपडेट कर दिया जाएगा)
                  </span>
                </div>
              </div>

              {/* Temple Email */}
              <div className="p-3.5 sm:p-4 rounded-2xl bg-[#140509] border border-white/10 flex items-start gap-3">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#7A1926]/40 border border-[#E5A93C]/40 flex items-center justify-center text-[#FFD166] shrink-0">
                  <Mail size={17} />
                </div>
                <div className="min-w-0">
                  <span className="block text-[11px] sm:text-xs font-mono text-[#F3B3BC] font-semibold uppercase">
                    TEMPLE EMAIL
                  </span>
                  <a
                    href={`mailto:${TEMPLE_EMAIL}`}
                    onClick={playClickSound}
                    className="block text-xs sm:text-base font-mono font-bold text-white hover:text-[#FFD166] transition-colors mt-0.5 break-all"
                  >
                    {TEMPLE_EMAIL}
                  </a>
                </div>
              </div>

              {/* Temple Address */}
              <div className="p-3.5 sm:p-4 rounded-2xl bg-[#140509] border border-white/10 flex items-start gap-3">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#7A1926]/40 border border-[#E5A93C]/40 flex items-center justify-center text-[#FFD166] shrink-0">
                  <MapPin size={17} />
                </div>
                <div className="min-w-0">
                  <span className="block text-[11px] sm:text-xs font-mono text-[#F3B3BC] font-semibold uppercase">
                    TEMPLE ADDRESS
                  </span>
                  <span className="block text-xs sm:text-base font-mono font-bold text-white mt-0.5">
                    Botanical Garden, Howrah - 711103
                  </span>
                  <span className="block text-xs font-hindi text-neutral-400 mt-0.5">
                    बॉटनिकल गार्डन, हावड़ा, पश्चिम बंगाल
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-[11px] sm:text-xs font-mono text-neutral-300 pt-1">
                <Clock size={14} className="text-[#FFD166] shrink-0" />
                <span>JAI SHRI SHYAM — DAILY DARSHAN &amp; SEVA</span>
              </div>
            </div>
          </div>

          {/* Right Column: Devotee Message Form */}
          <div
            ref={formRef}
            className="lg:col-span-7 bg-[#120408]/90 backdrop-blur-xl rounded-2xl p-5 sm:p-6 md:p-8 border border-[#5A141E]/70 shadow-2xl relative overflow-hidden"
          >
            <div className="flex items-center justify-between gap-2 mb-1">
              <h3 className="text-lg md:text-xl font-black font-display text-white uppercase">
                SEND US A MESSAGE
              </h3>
              <span className="text-[11px] font-mono text-[#FFD166] bg-[#22070E] border border-[#E5A93C]/40 px-3 py-0.5 rounded-full font-bold shrink-0">
                JAI SHRI SHYAM
              </span>
            </div>
            <p className="text-xs sm:text-sm text-neutral-300 font-hindi mb-5">
              अपना नाम, मोबाइल नंबर और संदेश लिखकर हमारे साथ जुड़ें।
            </p>

            {messageSent ? (
              <div className="p-6 bg-gradient-to-r from-[#1E060C] to-[#0D0406] border border-[#E5A93C]/50 rounded-xl flex flex-col gap-2 text-[#FFD166] font-hindi text-sm animate-fadeIn">
                <div className="flex items-center gap-2 font-bold text-white text-base">
                  <Check size={22} className="text-emerald-400" />
                  <span>जय श्री श्याम! आपका संदेश प्राप्त हुआ</span>
                </div>
                <p className="text-xs sm:text-sm text-neutral-300 font-hindi leading-relaxed">
                  आपका संदेश सीधे मंदिर के ईमेल (<span className="font-mono text-white">{TEMPLE_EMAIL}</span>) पर भेज दिया गया है। बाबा श्याम की कृपा सदैव आप पर बनी रहे।
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input type="text" name="_honey" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  <input
                    type="text"
                    required
                    disabled={isSubmitting}
                    placeholder="आपका शुभ नाम"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-white/15 bg-white/5 text-white placeholder-neutral-400 text-sm font-hindi focus:bg-black focus:border-[#E5A93C] focus:outline-none focus:ring-1 focus:ring-[#E5A93C] transition-all"
                  />
                  <input
                    type="tel"
                    required
                    disabled={isSubmitting}
                    placeholder="आपका मोबाइल नंबर"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-white/15 bg-white/5 text-white placeholder-neutral-400 text-sm font-hindi focus:bg-black focus:border-[#E5A93C] focus:outline-none focus:ring-1 focus:ring-[#E5A93C] transition-all"
                  />
                </div>

                <textarea
                  rows={4}
                  required
                  disabled={isSubmitting}
                  placeholder="आपका संदेश (निशान यात्रा, बाबा की सेवा या दर्शन के संबंध में)"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-white/15 bg-white/5 text-white placeholder-neutral-400 text-sm font-hindi focus:bg-black focus:border-[#E5A93C] focus:outline-none focus:ring-1 focus:ring-[#E5A93C] resize-none transition-all"
                />

                {submitError && (
                  <div className="p-3 bg-red-950/40 border border-red-500/30 rounded-xl flex items-center gap-2 text-xs font-hindi text-red-200">
                    <AlertCircle size={15} className="text-red-400 shrink-0" />
                    <span>संदेश भेजने में नेटवर्क समस्या आई। कृपया पुनः प्रयास करें या सीधे {TEMPLE_EMAIL} पर मेल करें।</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  onMouseEnter={playHoverSound}
                  className="w-full sm:w-auto justify-center px-6 py-3.5 bg-gradient-to-r from-[#7A1926] to-[#420B14] hover:from-[#962031] hover:to-[#5A101B] text-white text-xs sm:text-sm font-bold font-mono tracking-wider rounded-xl transition-all inline-flex items-center gap-2 shadow-[0_0_25px_rgba(122,25,38,0.4)] border border-[#E5A93C]/50 cursor-pointer disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={15} className="animate-spin" />
                      <span>SENDING MESSAGE...</span>
                    </>
                  ) : (
                    <>
                      <span>SEND MESSAGE</span>
                      <Send size={15} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* 2. Footer Links & Seva Reminder Row */}
        <div className="contact-reveal border-t border-white/10 pt-10 pb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-mono text-[#FFD166] font-bold uppercase tracking-wider">
              CONNECT WITH US · BOTANICAL GARDEN, HOWRAH - 711103
            </span>
            <p className="text-xl sm:text-2xl md:text-3xl font-black font-display text-white uppercase">
              SHRI KHATU SHYAM BABA DARBAR
            </p>
            <div className="flex items-center gap-3 sm:gap-4 text-xs font-mono text-neutral-300 mt-2 flex-wrap">
              <button
                type="button"
                onClick={scrollToTop}
                className="hover:text-[#FFD166] transition-colors cursor-pointer"
              >
                HOME
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={() => scrollToSection('#about')}
                className="hover:text-[#FFD166] transition-colors cursor-pointer"
              >
                ABOUT
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={() => scrollToSection('#seva')}
                className="hover:text-[#FFD166] transition-colors cursor-pointer"
              >
                SEVA &amp; DONATION
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={() => {
                  playClickSound();
                  if (onOpenBlog) onOpenBlog('ravivar');
                }}
                className="hover:text-[#FFD166] transition-colors cursor-pointer"
              >
                RAVIVAR
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={() => {
                  playClickSound();
                  if (onOpenBlog) onOpenBlog('images');
                }}
                className="hover:text-[#FFD166] transition-colors cursor-pointer"
              >
                BLOG
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={() => scrollToSection('#contact')}
                className="hover:text-[#FFD166] transition-colors cursor-pointer"
              >
                CONTACT
              </button>
            </div>
          </div>

          <div className="flex flex-col items-start md:items-end gap-2 max-w-sm">
            <h3 className="text-lg sm:text-xl font-bold font-display text-[#FFD166] uppercase">
              CONTRIBUTE TO BABA SEVA
            </h3>
            <p className="text-xs sm:text-sm text-neutral-300 font-hindi text-left md:text-right leading-relaxed mb-1">
              बाबा श्याम के श्रृंगार, प्रसाद व निशान यात्रा हेतु UPI QR द्वारा सेवा अर्पित करें।
            </p>
            <button
              type="button"
              onClick={() => scrollToSection('#seva')}
              onMouseEnter={playHoverSound}
              className="w-full sm:w-auto justify-center inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FFD166] text-[#2B080E] font-mono text-xs font-black tracking-wider hover:bg-[#ffe094] transition-all shadow-[0_0_20px_rgba(255,209,102,0.25)] cursor-pointer"
            >
              <HeartHandshake size={15} />
              <span>VIEW SEVA QR</span>
            </button>
          </div>
        </div>

        {/* 3. Giant Devotional Banner */}
        <div className="contact-reveal relative w-full overflow-hidden flex flex-col items-center justify-center pt-6 sm:pt-12 pb-6 sm:pb-10 my-2 sm:my-4 select-none">
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden">
            <div
              className="absolute w-[95%] max-w-5xl h-[200px] sm:h-[240px] rounded-full blur-[70px] sm:blur-[80px] opacity-70"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 50%, rgba(138, 26, 42, 0.75) 0%, rgba(68, 12, 22, 0.45) 45%, rgba(12, 2, 4, 0.95) 75%, transparent 100%)',
              }}
            />
          </div>

          <div className="relative z-10 w-full px-2 sm:px-4 flex flex-col items-center justify-center">
            <h2
              className="text-[10.5vw] sm:text-[9vw] md:text-[8vw] lg:text-[6.8rem] font-black font-display tracking-tight leading-none uppercase select-none text-center m-0 p-1 sm:p-2"
              style={{
                background:
                  'linear-gradient(180deg, #FFFFFF 0%, #FFE6A3 35%, #E5A93C 65%, #8F5312 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter: 'drop-shadow(0 16px 32px rgba(0, 0, 0, 0.9))',
              }}
            >
              JAI SHRI SHYAM
            </h2>
          </div>

          <p className="relative z-10 text-[10px] sm:text-sm font-mono tracking-widest text-neutral-300 mt-2 text-center px-2 sm:px-4 max-w-full uppercase leading-relaxed">
            HAARE KA SAHARA — BABA SHYAM HAMARA · BOTANICAL GARDEN, HOWRAH - 711103
          </p>
        </div>

        {/* 4. Bottom Metadata Bar & Clock */}
        <div className="pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] sm:text-xs font-mono text-neutral-400 text-center md:text-left">
          <div className="flex items-center gap-2 sm:gap-3 flex-wrap justify-center">
            <span className="text-white font-bold">SHRI KHATU SHYAM BABA DARBAR © 2026</span>
            <span className="hidden sm:inline">//</span>
            <span>BOTANICAL GARDEN, HOWRAH - 711103</span>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6">
            <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-full text-neutral-300 border border-white/10 font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>LOCAL TIME: {time || '12:00:00 PM'}</span>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              onMouseEnter={playHoverSound}
              className="flex items-center gap-1.5 text-white hover:text-[#FFD166] font-mono font-bold transition-colors cursor-pointer py-0.5"
            >
              <span>BACK TO TOP</span>
              <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
