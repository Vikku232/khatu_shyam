import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { QrCode, Copy, Check, HeartHandshake, Sparkles, ShieldCheck } from 'lucide-react';
import { playClickSound, playHoverSound } from '../utils/sound';

gsap.registerPlugin(ScrollTrigger);

export default function SevaDaan() {
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef(null);
  const upiId = 'bgardenbaba@okaxis';

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.seva-reveal',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 84%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCopyUpi = async () => {
    playClickSound();
    try {
      await navigator.clipboard.writeText(upiId);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      // Fallback
    }
  };

  return (
    <section
      id="seva"
      ref={sectionRef}
      className="relative w-full py-12 sm:py-16 md:py-22 px-4 sm:px-6 md:px-12 bg-[#0D0508] text-white border-t border-[#E5A93C]/15 overflow-hidden"
      style={{
        backgroundImage:
          'radial-gradient(circle at 80% 30%, rgba(122, 25, 38, 0.32) 0%, rgba(13, 5, 8, 1) 70%)',
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="seva-reveal rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#19070C] via-[#110408] to-[#0A0305] border border-[#E5A93C]/30 p-5 sm:p-8 md:p-12 shadow-[0_25px_70px_rgba(0,0,0,0.65)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Seva Description */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2B0A12] border border-[#E5A93C]/40 text-[#FFD166] text-[11px] sm:text-xs font-mono font-bold tracking-wider uppercase w-fit mb-4">
                <HeartHandshake size={15} />
                <span>BABA SEVA &amp; DONATION</span>
              </div>

              <h2 className="text-2xl sm:text-4xl md:text-5xl font-black font-display text-white leading-tight uppercase mb-4">
                DONATE FOR
                <span className="block text-[#FFD166]">BABA SHYAM SEVA</span>
              </h2>

              <p className="text-sm sm:text-base text-neutral-300 font-hindi leading-loose mb-6 max-w-2xl">
                यदि कोई भक्त बाबा खाटू श्याम की पावन सेवा, नित्य श्रृंगार, भोग-प्रसाद, अखंड ज्योत या निशान यात्रा के पुण्य कार्य में अपनी श्रद्धा अनुसार दान या सेवा राशि अर्पित करना चाहते हैं, तो वे साथ दिए गए UPI QR कोड को स्कैन करके सीधे सहयोग कर सकते हैं।
              </p>

              {/* UPI Details Box */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 p-3.5 sm:p-4 rounded-2xl bg-black/40 border border-white/10 mb-5">
                <div className="flex-1 min-w-0">
                  <span className="block text-[11px] font-mono text-neutral-400">
                    ACCOUNT NAME: <strong className="text-white">Shyam Das Baba</strong>
                  </span>
                  <div className="flex items-center gap-2 mt-1">
                    <QrCode size={15} className="text-[#FFD166] shrink-0" />
                    <span className="text-xs sm:text-base font-mono font-bold text-[#FFD166] break-all">
                      {upiId}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyUpi}
                  onMouseEnter={playHoverSound}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#7A1926] to-[#4A0E17] hover:from-[#962031] hover:to-[#5C121D] text-white text-xs font-mono font-bold tracking-wider border border-[#E5A93C]/40 cursor-pointer transition-all shrink-0 shadow-md"
                >
                  {copied ? (
                    <>
                      <Check size={14} className="text-emerald-400" />
                      <span>UPI ID COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} />
                      <span>COPY UPI ID</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-4 text-xs font-hindi text-neutral-300">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck size={15} className="text-emerald-400 shrink-0" />
                  <span>GPay, PhonePe, Paytm, BHIM सभी UPI ऐप मान्य</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles size={15} className="text-[#FFD166] shrink-0" />
                  <span>बाबा आपकी सभी मनोकामनाएं पूर्ण करें</span>
                </span>
              </div>
            </div>

            {/* Right Scannable QR Card */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-[270px] sm:max-w-[320px] rounded-2xl sm:rounded-3xl bg-white p-3.5 sm:p-5 shadow-[0_20px_60px_rgba(229,169,60,0.22)] border-4 border-[#E5A93C]/70 text-center">
                <img
                  src="/assets/shyam-qr.jpg"
                  alt="Shyam Das Baba UPI QR Code - bgardenbaba@okaxis"
                  className="w-full h-auto rounded-2xl object-contain"
                />
                <div className="mt-3 pt-3 border-t border-neutral-200">
                  <p className="text-xs font-mono font-bold text-[#7A1926] uppercase">
                    SCAN TO PAY FOR BABA SEVA
                  </p>
                  <p className="text-[11px] font-mono text-neutral-600 mt-0.5">
                    UPI: {upiId}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
