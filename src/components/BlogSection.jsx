import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, MapPin, Play, Image as ImageIcon, Sparkles, Flag, Clock, Users } from 'lucide-react';
import { playClickSound, playHoverSound } from '../utils/sound';

gsap.registerPlugin(ScrollTrigger);

const blogPosts = [
  {
    id: 'nishan-yatra-rath',
    type: 'image',
    category: 'निशान यात्रा 2026',
    tags: ['निशान यात्रा 2026', 'तस्वीरें'],
    title: 'श्री श्याम दास बाबा निशान यात्रा 2026 — पावन रथ एवं यात्रा विवरण',
    date: '22 नवंबर 2026 (रविवार)',
    src: '/assets/nishan-yatra-rath.jpg',
    description:
      'दिनांक 22 नवंबर 2026 (रविवार), प्रातः 8 बजे राधा कृष्ण मठ (कॉलेज रोड) से बॉटनिकल गार्डन मंदिर तक निकाली गई भव्य श्री श्याम दास बाबा निशान यात्रा का पावन रथ।',
  },
  {
    id: 'seva-samiti-1',
    type: 'image',
    category: 'सेवा समिति',
    tags: ['निशान यात्रा 2026', 'सेवा समिति', 'तस्वीरें'],
    title: 'श्री श्याम मंदिर सेवा समिति — निशान यात्रा 2026',
    date: '22 नवंबर 2026',
    src: '/assets/seva-samiti-1.jpg',
    description:
      'निशान यात्रा 2026 के पावन अवसर पर हाथों में बाबा का निशान लिए श्री श्याम मंदिर सेवा समिति (बॉटनिकल गार्डन, हावड़ा) के समर्पित सेवादार एवं सदस्यगण।',
  },
  {
    id: 'nishan-yatra-bhakt',
    type: 'image',
    category: 'निशान यात्रा 2026',
    tags: ['निशान यात्रा 2026', 'तस्वीरें'],
    title: 'निशान ध्वज के साथ श्याम भक्तों की पावन पदयात्रा',
    date: '22 नवंबर 2026',
    src: '/assets/nishan-yatra-bhakt.jpg',
    description:
      'केसरिया निशान ध्वज हाथों में लेकर बाबा श्याम के जयकारों के साथ निशान यात्रा 2026 में श्रद्धापूर्वक चलती हुईं माताएं एवं बहनें।',
  },
  {
    id: 'seva-samiti-2',
    type: 'image',
    category: 'सेवा समिति',
    tags: ['निशान यात्रा 2026', 'सेवा समिति', 'तस्वीरें'],
    title: 'श्याम मंदिर सेवा समिति — भक्ति एवं सेवा भाव',
    date: '22 नवंबर 2026',
    src: '/assets/seva-samiti-2.jpg',
    description:
      'निशान यात्रा 2026 की व्यवस्था, सेवा और संचालन में निरंतर समर्पित श्री श्याम मंदिर सेवा समिति, बॉटनिकल गार्डन, हावड़ा - 711103।',
  },
  {
    id: 'nishan-video-1',
    type: 'video',
    category: 'निशान यात्रा 2026',
    tags: ['निशान यात्रा 2026', 'वीडियो'],
    title: 'निशान यात्रा 2026 — पावन यात्रा झलक (वीडियो 1)',
    date: '22 नवंबर 2026',
    src: '/assets/nishan-yatra-video-1.mp4',
    poster: '/assets/nishan-yatra-rath.jpg',
    description:
      '22 नवंबर 2026 को निकली श्री खाटू श्याम बाबा निशान यात्रा की दिव्य झलक, जयकारे और भक्तिमय वातावरण।',
  },
  {
    id: 'nishan-video-2',
    type: 'video',
    category: 'निशान यात्रा 2026',
    tags: ['निशान यात्रा 2026', 'वीडियो'],
    title: 'निशान यात्रा 2026 — भजन एवं ध्वज यात्रा (वीडियो 2)',
    date: '22 नवंबर 2026',
    src: '/assets/nishan-yatra-video-2.mp4',
    poster: '/assets/nishan-yatra-bhakt.jpg',
    description:
      'बाबा के भजनों पर झूमते श्याम प्रेमी और लहराते केसरिया निशान — निशान यात्रा 2026, बॉटनिकल गार्डन, हावड़ा।',
  },
  {
    id: 'nishan-video-3',
    type: 'video',
    category: 'निशान यात्रा 2026',
    tags: ['निशान यात्रा 2026', 'वीडियो'],
    title: 'निशान यात्रा 2026 — श्याम भक्तों का उत्साह (वीडियो 3)',
    date: '22 नवंबर 2026',
    src: '/assets/nishan-yatra-video-3.mp4',
    poster: '/assets/seva-samiti-1.jpg',
    description:
      'कॉलेज रोड से बॉटनिकल गार्डन मंदिर की ओर बढ़ती निशान यात्रा 2026 का भक्तिमय दृश्य।',
  },
  {
    id: 'nishan-video-4',
    type: 'video',
    category: 'निशान यात्रा 2026',
    tags: ['निशान यात्रा 2026', 'वीडियो'],
    title: 'निशान यात्रा 2026 — भव्य शोभायात्रा (वीडियो 4)',
    date: '22 नवंबर 2026',
    src: '/assets/nishan-yatra-video-4.mp4',
    poster: '/assets/nishan-yatra-rath.jpg',
    description:
      'श्री श्याम दास बाबा निशान यात्रा 2026 की संपूर्ण शोभायात्रा, पुष्प वर्षा एवं भक्तों की अपार भीड़।',
  },
  {
    id: 'nishan-video-5',
    type: 'video',
    category: 'निशान यात्रा 2026',
    tags: ['निशान यात्रा 2026', 'वीडियो'],
    title: 'निशान यात्रा 2026 — जय श्री श्याम संकीर्तन (वीडियो 5)',
    date: '22 नवंबर 2026',
    src: '/assets/nishan-yatra-video-5.mp4',
    poster: '/assets/seva-samiti-2.jpg',
    description:
      'निशान यात्रा 2026 के दौरान श्याम संकीर्तन, ढोल-नगाड़े और सेवा समिति के साथ भक्तों की पदयात्रा।',
  },
  {
    id: 'nishan-video-6',
    type: 'video',
    category: 'निशान यात्रा 2026',
    tags: ['निशान यात्रा 2026', 'वीडियो'],
    title: 'निशान यात्रा 2026 — मंदिर आगमन एवं आरती दर्शन (वीडियो 6)',
    date: '22 नवंबर 2026',
    src: '/assets/nishan-yatra-video-6.mp4',
    poster: '/assets/shyam-darshan-1.jpg',
    description:
      'बॉटनिकल गार्डन श्याम मंदिर में निशान अर्पण, भव्य आरती और निशान यात्रा 2026 का पावन समापन।',
  },
  {
    id: 'darshan-1',
    type: 'image',
    category: 'तस्वीरें',
    tags: ['तस्वीरें'],
    title: 'बाबा श्याम दिव्य पुष्प श्रृंगार दर्शन',
    date: 'नित्य पावन दर्शन',
    src: '/assets/shyam-darshan-1.jpg',
    description:
      'बॉटनिकल गार्डन, हावड़ा दरबार में चमेली, गुलाब, गेंदा के पुष्पों और मोरपंख मुकुट से सजे श्री खाटू श्याम बाबा का अलौकिक एवं मनमोहक श्रृंगार दर्शन।',
  },
  {
    id: 'darshan-2',
    type: 'image',
    category: 'तस्वीरें',
    tags: ['तस्वीरें'],
    title: 'मोरछड़ी एवं स्वर्ण मुकुट श्रृंगार दर्शन',
    date: 'विशेष श्रृंगार दर्शन',
    src: '/assets/shyam-darshan-2.jpg',
    description:
      'मोरछड़ी, सुंदर मुकुट और सुगंधित फूलों की मालाओं से सुशोभित हारे के सहारे, शीश के दानी बाबा श्याम का पावन स्वरूप।',
  },
  {
    id: 'darshan-video-1',
    type: 'video',
    category: 'वीडियो',
    tags: ['वीडियो'],
    title: 'बाबा श्याम दरबार — भक्ति एवं दर्शन वीडियो',
    date: 'दरबार वीडियो झलक',
    src: '/assets/shyam-darshan-video.mp4',
    poster: '/assets/shyam-darshan-1.jpg',
    description:
      'श्री खाटू श्याम बाबा के पावन दरबार, भजन एवं आरती दर्शन की दिव्य झलक। वीडियो देखने के लिए क्लिक करें।',
  },
];

export default function BlogSection({ onSelectMedia }) {
  const [activeFilter, setActiveFilter] = useState('सभी');
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.blog-reveal',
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

  const filters = ['सभी', 'निशान यात्रा 2026', 'सेवा समिति', 'तस्वीरें', 'वीडियो'];

  const filteredPosts =
    activeFilter === 'सभी'
      ? blogPosts
      : blogPosts.filter((post) => post.tags.includes(activeFilter));

  return (
    <section
      id="blog"
      ref={sectionRef}
      className="relative w-full py-16 md:py-24 px-4 md:px-12 bg-[#0A0507] text-white border-t border-white/10 overflow-hidden"
      style={{
        backgroundImage:
          'radial-gradient(ellipse at 20% 20%, rgba(92, 16, 28, 0.35) 0%, rgba(10, 5, 7, 1) 70%)',
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="blog-reveal flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-hindi font-bold text-[#FFD166] mb-2">
              <Sparkles size={14} />
              <span>भक्ति ब्लॉग, तस्वीरें एवं वीडियो</span>
            </span>
            <h2
              className="text-3xl md:text-5xl font-black font-hindi tracking-tight"
              style={{
                background: 'linear-gradient(180deg, #FFFFFF 0%, #FFD166 55%, #C87A28 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              श्याम दर्शन ब्लॉग एवं निशान यात्रा 2026
            </h2>
          </div>

          {/* Category Filter Tabs (Hindi) */}
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => {
                  playClickSound();
                  setActiveFilter(filter);
                }}
                onMouseEnter={playHoverSound}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-hindi font-bold transition-all cursor-pointer border ${
                  activeFilter === filter
                    ? 'bg-gradient-to-r from-[#7A1926] to-[#4A0E17] text-white border-[#E5A93C] shadow-[0_0_20px_rgba(229,169,60,0.25)]'
                    : 'bg-[#180508]/80 text-neutral-300 border-[#4A1018]/60 hover:text-white hover:border-[#E5A93C]/50'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Nishan Yatra 2026 Banner Card */}
        {(activeFilter === 'सभी' || activeFilter === 'निशान यात्रा 2026' || activeFilter === 'सेवा समिति') && (
          <div className="blog-reveal mb-10 rounded-3xl bg-gradient-to-r from-[#22070E] via-[#150408] to-[#0E0305] border border-[#E5A93C]/40 p-6 sm:p-8 shadow-xl">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-3 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#7A1926] text-[#FFD166] text-xs font-hindi font-bold border border-[#E5A93C]/40">
                    <Flag size={13} />
                    <span>निशान यात्रा 2026</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/40 text-white text-xs font-hindi font-bold border border-[#E5A93C]/30">
                    <Calendar size={13} className="text-[#FFD166]" />
                    <span>दिनांक: 22 नवंबर 2026 (रविवार)</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/40 text-neutral-200 text-xs font-hindi border border-white/10">
                    <Clock size={13} className="text-[#FFD166]" />
                    <span>प्रातः 8:00 बजे</span>
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-black font-hindi text-white">
                  श्री श्याम दास बाबा निशान यात्रा 2026 — पावन पदयात्रा एवं सेवा समिति
                </h3>
                <p className="text-sm sm:text-base text-neutral-300 font-hindi leading-relaxed">
                  <strong>यात्रा मार्ग:</strong> राधा कृष्ण मठ, कॉलेज रोड से बॉटनिकल गार्डन मंदिर (हावड़ा - 711103) तक।
                  श्याम मंदिर सेवा समिति एवं समस्त श्याम भक्तों की सहभागिता से संपन्न भव्य निशान यात्रा 2026 की पावन तस्वीरें और वीडियो नीचे देखें।
                </p>
              </div>

              <div className="shrink-0 flex flex-col items-start lg:items-end gap-2 bg-black/45 border border-[#E5A93C]/30 rounded-2xl p-4 sm:p-5">
                <span className="inline-flex items-center gap-1.5 text-xs font-hindi text-[#FFD166] font-bold">
                  <Users size={14} />
                  <span>श्याम मंदिर सेवा समिति</span>
                </span>
                <span className="text-sm font-hindi text-white font-semibold">
                  आयोजक: श्री श्याम दास बाबा
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-hindi text-neutral-300">
                  <MapPin size={12} className="text-[#F3B3BC]" />
                  <span>बॉटनिकल गार्डन, हावड़ा - 711103</span>
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Images & Videos Grid */}
        <div className="blog-reveal grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              onClick={() => {
                playClickSound();
                if (onSelectMedia) onSelectMedia(post);
              }}
              onMouseEnter={playHoverSound}
              className="group rounded-2xl bg-[#140509] border border-[#5A141E]/60 hover:border-[#E5A93C]/70 overflow-hidden shadow-lg hover:shadow-[0_18px_45px_rgba(229,169,60,0.18)] transition-all duration-300 cursor-pointer flex flex-col"
            >
              {/* Media Preview */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
                {post.type === 'video' ? (
                  <>
                    <video
                      src={post.src}
                      poster={post.poster}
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
                  </>
                ) : (
                  <img
                    src={post.src}
                    alt={post.title}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                )}

                {/* Top Badge */}
                <div className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-[#E5A93C]/40 text-xs font-hindi font-bold text-[#FFD166]">
                  {post.type === 'video' ? <Play size={12} /> : <ImageIcon size={12} />}
                  <span>{post.category}</span>
                </div>
              </div>

              {/* Card Content (Hindi) */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-hindi text-[#F3B3BC] mb-2">
                    <Calendar size={13} />
                    <span>{post.date}</span>
                  </div>
                  <h3 className="text-lg font-bold font-hindi text-white group-hover:text-[#FFD166] transition-colors mb-2 leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-300 font-hindi leading-relaxed line-clamp-3">
                    {post.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-hindi text-[#FFD166] font-semibold">
                  <span>{post.type === 'video' ? 'वीडियो चलाएं' : 'पूरा दर्शन देखें'}</span>
                  <span>→</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
