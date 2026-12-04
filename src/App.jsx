import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutMe from './components/AboutMe';
import SevaDaan from './components/SevaDaan';
import BlogPage from './components/BlogPage';
import ContactFooter from './components/ContactFooter';
import MediaModal from './components/MediaModal';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [selectedMedia, setSelectedMedia] = useState(null);
  const [blogTab, setBlogTab] = useState(() =>
    window.location.hash === '#ravivar' ? 'ravivar' : 'images'
  );
  const [currentPage, setCurrentPage] = useState(() =>
    window.location.hash === '#blog' || window.location.hash === '#ravivar' ? 'blog' : 'home'
  );

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#ravivar') {
        setBlogTab('ravivar');
        setCurrentPage('blog');
      } else if (window.location.hash === '#blog') {
        setBlogTab('images');
        setCurrentPage('blog');
      } else {
        setCurrentPage('home');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.8,
    });

    window.lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const updateRaf = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateRaf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateRaf);
      lenis.destroy();
      delete window.lenis;
    };
  }, [currentPage]);

  const handleOpenBlog = (tab = 'images') => {
    const targetTab = tab === 'ravivar' || tab === 'videos' ? tab : 'images';
    setBlogTab(targetTab);
    setCurrentPage('blog');
    const targetHash = targetTab === 'ravivar' ? '#ravivar' : '#blog';
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleBackHome = () => {
    setCurrentPage('home');
    if (window.location.hash === '#blog' || window.location.hash === '#ravivar') {
      window.history.pushState(null, '', window.location.pathname);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleOpenContact = () => {
    if (currentPage !== 'home') {
      setCurrentPage('home');
      window.history.pushState(null, '', '#contact');
      setTimeout(() => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return;
    }

    if (window.lenis) {
      window.lenis.scrollTo('#contact');
    } else {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0A0507] text-white selection:bg-[#7A1926] selection:text-white overflow-x-hidden font-sans">
      {currentPage === 'blog' ? (
        <BlogPage
          activeTab={blogTab}
          onChangeTab={handleOpenBlog}
          onBack={handleBackHome}
          onSelectMedia={setSelectedMedia}
        />
      ) : (
        <>
          {/* English Navigation Header */}
          <Navbar onOpenContact={handleOpenContact} onOpenBlog={handleOpenBlog} />

          {/* Main Home Page Layout */}
          <main className="w-full flex flex-col">
            {/* 1. Hero Section */}
            <Hero onOpenBlog={handleOpenBlog} />

            {/* 2. About Section (Sheesh Ke Dani Story) */}
            <AboutMe />

            {/* 3. Baba Seva & Donation QR Section */}
            <SevaDaan />

            {/* 4. Contact & Connect With Us Footer */}
            <ContactFooter onOpenBlog={handleOpenBlog} />
          </main>
        </>
      )}

      {/* Interactive Image & Video Lightbox Modal */}
      {selectedMedia && (
        <MediaModal
          item={selectedMedia}
          onClose={() => setSelectedMedia(null)}
        />
      )}
    </div>
  );
}
