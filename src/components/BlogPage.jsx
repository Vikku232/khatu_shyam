import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Calendar,
  Play,
  Image as ImageIcon,
  Film,
  Flag,
  Clock,
  Users,
} from 'lucide-react';
import { playClickSound, playHoverSound } from '../utils/sound';

const imageItems = [
  {
    id: 'nishan-yatra-rath',
    type: 'image',
    category: 'NISHAN YATRA 2026',
    title: 'Shri Shyam Das Baba Nishan Yatra 2026 — Sacred Rath',
    date: '22 November 2026 (Sunday)',
    src: '/assets/nishan-yatra-rath.jpg',
    description:
      '22 नवंबर 2026 (रविवार), प्रातः 8 बजे राधा कृष्ण मठ, कॉलेज रोड से बॉटनिकल गार्डन मंदिर तक निकाली गई भव्य निशान यात्रा का पावन रथ।',
  },
  {
    id: 'seva-samiti-1',
    type: 'image',
    category: 'SEVA SAMITI',
    title: 'Shri Shyam Mandir Seva Samiti — Nishan Yatra 2026',
    date: '22 November 2026',
    src: '/assets/seva-samiti-1.jpg',
    description:
      'निशान यात्रा 2026 के पावन अवसर पर हाथों में बाबा का निशान लिए श्री श्याम मंदिर सेवा समिति (बॉटनिकल गार्डन, हावड़ा) के सदस्यगण।',
  },
  {
    id: 'nishan-yatra-bhakt',
    type: 'image',
    category: 'NISHAN YATRA 2026',
    title: 'Devotees Carrying Saffron Nishan Flags',
    date: '22 November 2026',
    src: '/assets/nishan-yatra-bhakt.jpg',
    description:
      'केसरिया निशान ध्वज हाथों में लेकर बाबा श्याम के जयकारों के साथ निशान यात्रा 2026 में श्रद्धापूर्वक चलती हुईं माताएं एवं बहनें।',
  },
  {
    id: 'seva-samiti-2',
    type: 'image',
    category: 'SEVA SAMITI',
    title: 'Shyam Mandir Seva Samiti — Devotion & Service',
    date: '22 November 2026',
    src: '/assets/seva-samiti-2.jpg',
    description:
      'निशान यात्रा 2026 की व्यवस्था, सेवा और संचालन में समर्पित श्री श्याम मंदिर सेवा समिति, बॉटनिकल गार्डन, हावड़ा - 711103।',
  },
  {
    id: 'darshan-1',
    type: 'image',
    category: 'BABA DARSHAN',
    title: 'Baba Shyam Divine Flower Shringar Darshan',
    date: 'Daily Sacred Darshan',
    src: '/assets/shyam-darshan-1.jpg',
    description:
      'बॉटनिकल गार्डन, हावड़ा दरबार में चमेली, गुलाब, गेंदा के पुष्पों और मोरपंख मुकुट से सजे श्री खाटू श्याम बाबा का अलौकिक दर्शन।',
  },
  {
    id: 'darshan-2',
    type: 'image',
    category: 'BABA DARSHAN',
    title: 'Morchhadi & Golden Mukut Shringar Darshan',
    date: 'Special Shringar Darshan',
    src: '/assets/shyam-darshan-2.jpg',
    description:
      'मोरछड़ी, सुंदर मुकुट और सुगंधित फूलों की मालाओं से सुशोभित शीश के दानी बाबा श्याम का पावन स्वरूप।',
  },
];

const videoItems = [
  {
    id: 'nishan-video-1',
    type: 'video',
    category: 'NISHAN YATRA 2026 VIDEO',
    title: 'Nishan Yatra 2026 — Sacred Procession Highlight (Part 1)',
    date: '22 November 2026',
    src: '/assets/nishan-yatra-video-1.mp4',
    poster: '/assets/nishan-yatra-rath.jpg',
    description:
      '22 नवंबर 2026 को निकली श्री खाटू श्याम बाबा निशान यात्रा की दिव्य झलक, जयकारे और भक्तिमय वातावरण।',
  },
  {
    id: 'nishan-video-2',
    type: 'video',
    category: 'NISHAN YATRA 2026 VIDEO',
    title: 'Nishan Yatra 2026 — Bhajan & Flag March (Part 2)',
    date: '22 November 2026',
    src: '/assets/nishan-yatra-video-2.mp4',
    poster: '/assets/nishan-yatra-bhakt.jpg',
    description:
      'बाबा के भजनों पर झूमते श्याम प्रेमी और लहराते केसरिया निशान — निशान यात्रा 2026, बॉटनिकल गार्डन, हावड़ा।',
  },
  {
    id: 'nishan-video-3',
    type: 'video',
    category: 'NISHAN YATRA 2026 VIDEO',
    title: 'Nishan Yatra 2026 — Devotees Spirit & Devotion (Part 3)',
    date: '22 November 2026',
    src: '/assets/nishan-yatra-video-3.mp4',
    poster: '/assets/seva-samiti-1.jpg',
    description:
      'कॉलेज रोड से बॉटनिकल गार्डन मंदिर की ओर बढ़ती निशान यात्रा 2026 का भक्तिमय दृश्य।',
  },
  {
    id: 'nishan-video-4',
    type: 'video',
    category: 'NISHAN YATRA 2026 VIDEO',
    title: 'Nishan Yatra 2026 — Grand Shobha Yatra (Part 4)',
    date: '22 November 2026',
    src: '/assets/nishan-yatra-video-4.mp4',
    poster: '/assets/nishan-yatra-rath.jpg',
    description:
      'श्री श्याम दास बाबा निशान यात्रा 2026 की संपूर्ण शोभायात्रा, पुष्प वर्षा एवं भक्तों की अपार भीड़।',
  },
  {
    id: 'nishan-video-5',
    type: 'video',
    category: 'NISHAN YATRA 2026 VIDEO',
    title: 'Nishan Yatra 2026 — Sankirtan & Seva Samiti (Part 5)',
    date: '22 November 2026',
    src: '/assets/nishan-yatra-video-5.mp4',
    poster: '/assets/seva-samiti-2.jpg',
    description:
      'निशान यात्रा 2026 के दौरान श्याम संकीर्तन, ढोल-नगाड़े और सेवा समिति के साथ भक्तों की पदयात्रा।',
  },
  {
    id: 'nishan-video-6',
    type: 'video',
    category: 'NISHAN YATRA 2026 VIDEO',
    title: 'Nishan Yatra 2026 — Temple Arrival & Aarti (Part 6)',
    date: '22 November 2026',
    src: '/assets/nishan-yatra-video-6.mp4',
    poster: '/assets/shyam-darshan-1.jpg',
    description:
      'बॉटनिकल गार्डन श्याम मंदिर में निशान अर्पण, भव्य आरती और निशान यात्रा 2026 का पावन समापन।',
  },
  {
    id: 'darshan-video-1',
    type: 'video',
    category: 'DARSHAN VIDEO',
    title: 'Baba Shyam Darbar — Bhajan & Aarti Darshan',
    date: 'Temple Darshan Video',
    src: '/assets/shyam-darshan-video.mp4',
    poster: '/assets/shyam-darshan-1.jpg',
    description:
      'श्री खाटू श्याम बाबा के पावन दरबार, भजन एवं आरती दर्शन की दिव्य झलक।',
  },
];

export default function BlogPage({ onBack, onSelectMedia }) {
  const [activeTab, setActiveTab] = useState('images');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (window.lenis) {
      window.lenis.scrollTo(0, { immediate: true });
    }
  }, []);

  const handleTabSwitch = (tab) => {
    playClickSound();
    setActiveTab(tab);
  };

  return (
    <div
      className="min-h-screen w-full bg-[#0A0507] text-white"
      style={{
        backgroundImage:
          'radial-gradient(ellipse at 50% 0%, rgba(102, 18, 32, 0.4) 0%, rgba(10, 5, 7, 1) 60%)',
      }}
    >
      {/* Top Sticky Bar with Back Button + IMAGES / VIDEOS Switcher */}
      <header className="sticky top-0 z-40 px-3.5 sm:px-8 md:px-12 py-3 sm:py-3.5 bg-[#120306]/95 backdrop-blur-xl border-b border-[#E5A93C]/25 shadow-lg">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-2.5 sm:gap-3">
          <div className="flex items-center justify-between gap-3 w-full md:w-auto">
            <button
              type="button"
              onClick={() => {
                playClickSound();
                onBack();
              }}
              onMouseEnter={playHoverSound}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-2 rounded-full bg-gradient-to-r from-[#7A1926] to-[#4A0E17] hover:from-[#962031] hover:to-[#5E121D] text-white text-[11px] sm:text-sm font-mono font-bold tracking-wider border border-[#E5A93C]/50 shadow-md cursor-pointer transition-all hover:scale-[1.03]"
            >
              <ArrowLeft size={15} />
              <span>BACK TO HOME</span>
            </button>

            <div className="md:hidden text-right">
              <span className="block text-[11px] font-display font-extrabold tracking-wider text-white">
                SHYAM BLOG
              </span>
              <span className="block text-[9px] font-mono tracking-widest text-[#FFD166]">
                GALLERY 2026
              </span>
            </div>
          </div>

          {/* Top IMAGES / VIDEOS Switch Buttons */}
          <div className="w-full md:w-auto grid grid-cols-2 md:flex items-center gap-1.5 p-1 rounded-full bg-[#1C060B] border border-[#E5A93C]/35 shadow-inner">
            <button
              type="button"
              onClick={() => handleTabSwitch('images')}
              onMouseEnter={playHoverSound}
              className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 rounded-full text-[11px] sm:text-sm font-mono font-bold tracking-wider cursor-pointer transition-all ${
                activeTab === 'images'
                  ? 'bg-gradient-to-r from-[#E5A93C] to-[#C8841E] text-[#1D0509] shadow-md'
                  : 'text-neutral-200 hover:text-white hover:bg-white/10'
              }`}
            >
              <ImageIcon size={14} />
              <span>IMAGES ({imageItems.length})</span>
            </button>

            <button
              type="button"
              onClick={() => handleTabSwitch('videos')}
              onMouseEnter={playHoverSound}
              className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 rounded-full text-[11px] sm:text-sm font-mono font-bold tracking-wider cursor-pointer transition-all ${
                activeTab === 'videos'
                  ? 'bg-gradient-to-r from-[#E5A93C] to-[#C8841E] text-[#1D0509] shadow-md'
                  : 'text-neutral-200 hover:text-white hover:bg-white/10'
              }`}
            >
              <Film size={14} />
              <span>VIDEOS ({videoItems.length})</span>
            </button>
          </div>

          <div className="hidden md:block text-right">
            <span className="block text-xs sm:text-sm font-display font-extrabold tracking-wider text-white">
              KHATU SHYAM BABA BLOG
            </span>
            <span className="block text-[10px] font-mono tracking-widest text-[#FFD166]">
              NISHAN YATRA 2026 GALLERY
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 py-8 sm:py-12 space-y-8 sm:space-y-10">
        {/* Page Heading & Nishan Yatra 2026 Summary */}
        <section>
          <div className="mb-6 sm:mb-8">
            <span className="inline-block text-[11px] sm:text-xs font-mono font-bold tracking-widest text-[#FFD166] uppercase mb-2">
              DARSHAN &amp; NISHAN YATRA 2026
            </span>
            <h1
              className="text-2xl sm:text-4xl md:text-5xl font-black font-display tracking-tight uppercase leading-tight"
              style={{
                background: 'linear-gradient(180deg, #FFFFFF 0%, #FFD166 55%, #C87A28 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {activeTab === 'images' ? 'BLOG — IMAGE GALLERY' : 'BLOG — VIDEO GALLERY'}
            </h1>
          </div>

          {/* Nishan Yatra 2026 Details Card */}
          <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#22070E] via-[#150408] to-[#0E0305] border border-[#E5A93C]/40 p-4 sm:p-7 md:p-8 shadow-xl">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-[#7A1926] text-[#FFD166] text-[10px] sm:text-xs font-mono font-bold border border-[#E5A93C]/40">
                <Flag size={12} />
                <span>NISHAN YATRA 2026</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-black/40 text-white text-[10px] sm:text-xs font-mono font-bold border border-[#E5A93C]/30">
                <Calendar size={12} className="text-[#FFD166]" />
                <span>22 NOV 2026 (SUNDAY)</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-black/40 text-neutral-200 text-[10px] sm:text-xs font-mono border border-white/10">
                <Clock size={12} className="text-[#FFD166]" />
                <span>8:00 AM</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-black/40 text-neutral-200 text-[10px] sm:text-xs font-mono border border-white/10">
                <Users size={12} className="text-[#FFD166]" />
                <span>SHYAM MANDIR SEVA SAMITI</span>
              </span>
            </div>

            <h2 className="text-lg sm:text-2xl font-black font-display text-white uppercase mb-1.5 sm:mb-2">
              SHRI SHYAM DAS BABA NISHAN YATRA 2026
            </h2>
            <p className="text-xs sm:text-sm text-neutral-300 font-hindi leading-relaxed">
              यात्रा मार्ग: राधा कृष्ण मठ, कॉलेज रोड से बॉटनिकल गार्डन मंदिर, हावड़ा - 711103 तक।
            </p>
          </div>
        </section>

        {/* IMAGES VIEW */}
        {activeTab === 'images' && (
          <section className="pb-10">
            <div className="flex items-center gap-3 pb-4 mb-6 border-b border-[#E5A93C]/25">
              <div className="w-10 h-10 rounded-xl bg-[#7A1926]/40 border border-[#E5A93C]/50 flex items-center justify-center text-[#FFD166]">
                <ImageIcon size={20} />
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-black font-display tracking-tight text-white uppercase">
                  ALL IMAGES
                </h2>
                <p className="text-xs font-mono text-[#F3B3BC]">
                  DARSHAN, NISHAN YATRA 2026 &amp; SEVA SAMITI ({imageItems.length} PHOTOS)
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {imageItems.map((item) => (
                <article
                  key={item.id}
                  onClick={() => {
                    playClickSound();
                    onSelectMedia(item);
                  }}
                  onMouseEnter={playHoverSound}
                  className="group rounded-2xl bg-[#140509] border border-[#5A141E]/60 hover:border-[#E5A93C]/75 overflow-hidden shadow-lg hover:shadow-[0_18px_45px_rgba(229,169,60,0.18)] transition-all duration-300 cursor-pointer flex flex-col"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
                    <img
                      src={item.src}
                      alt={item.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-[#E5A93C]/40 text-[10px] font-mono font-bold text-[#FFD166]">
                      <ImageIcon size={11} />
                      <span>{item.category}</span>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#F3B3BC] mb-1.5">
                        <Calendar size={12} />
                        <span>{item.date}</span>
                      </div>
                      <h3 className="text-base sm:text-lg font-bold font-display text-white group-hover:text-[#FFD166] transition-colors mb-2 leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-300 font-hindi leading-relaxed line-clamp-2">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono text-[#FFD166] font-bold">
                      <span>VIEW FULL IMAGE</span>
                      <span>→</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* VIDEOS VIEW */}
        {activeTab === 'videos' && (
          <section className="pb-10">
            <div className="flex items-center gap-3 pb-4 mb-6 border-b border-[#E5A93C]/25">
              <div className="w-10 h-10 rounded-xl bg-[#7A1926]/40 border border-[#E5A93C]/50 flex items-center justify-center text-[#FFD166]">
                <Film size={20} />
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-black font-display tracking-tight text-white uppercase">
                  ALL VIDEOS
                </h2>
                <p className="text-xs font-mono text-[#F3B3BC]">
                  NISHAN YATRA 2026 &amp; TEMPLE DARSHAN ({videoItems.length} VIDEOS)
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {videoItems.map((item) => (
                <article
                  key={item.id}
                  onClick={() => {
                    playClickSound();
                    onSelectMedia(item);
                  }}
                  onMouseEnter={playHoverSound}
                  className="group rounded-2xl bg-[#140509] border border-[#5A141E]/60 hover:border-[#E5A93C]/75 overflow-hidden shadow-lg hover:shadow-[0_18px_45px_rgba(229,169,60,0.18)] transition-all duration-300 cursor-pointer flex flex-col"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
                    <video
                      src={item.src}
                      poster={item.poster}
                      muted
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-black/35 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                      <div className="w-14 h-14 rounded-full bg-[#7A1926]/90 border-2 border-[#FFD166] flex items-center justify-center text-white shadow-xl group-hover:scale-110 transition-transform">
                        <Play size={22} className="ml-0.5 fill-current" />
                      </div>
                    </div>
                    <div className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-[#E5A93C]/40 text-[10px] font-mono font-bold text-[#FFD166]">
                      <Film size={11} />
                      <span>{item.category}</span>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#F3B3BC] mb-1.5">
                        <Calendar size={12} />
                        <span>{item.date}</span>
                      </div>
                      <h3 className="text-base sm:text-lg font-bold font-display text-white group-hover:text-[#FFD166] transition-colors mb-2 leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-300 font-hindi leading-relaxed line-clamp-2">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono text-[#FFD166] font-bold">
                      <span>PLAY VIDEO</span>
                      <span>→</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        <div className="pb-6 flex justify-center">
          <button
            type="button"
            onClick={() => {
              playClickSound();
              onBack();
            }}
            onMouseEnter={playHoverSound}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#180508] hover:bg-[#7A1926] text-white text-xs sm:text-sm font-mono font-bold tracking-wider border border-[#E5A93C]/50 cursor-pointer transition-all"
          >
            <ArrowLeft size={16} />
            <span>BACK TO HOME</span>
          </button>
        </div>
      </main>
    </div>
  );
}
