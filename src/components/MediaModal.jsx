import React, { useEffect } from 'react';
import { X, Calendar, MapPin, Film, Image as ImageIcon } from 'lucide-react';
import { playClickSound } from '../utils/sound';

export default function MediaModal({ item, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (window.lenis) {
      window.lenis.stop();
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow || 'unset';
      if (window.lenis) {
        window.lenis.start();
      }
    };
  }, [onClose]);

  if (!item) return null;

  return (
    <div
      data-lenis-prevent
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-6 bg-black/90 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        data-lenis-prevent
        className="relative w-full max-w-4xl max-h-[92dvh] bg-[#140509] text-white rounded-2xl md:rounded-3xl shadow-2xl border border-[#E5A93C]/35 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => {
            playClickSound();
            onClose();
          }}
          className="absolute top-2.5 right-2.5 sm:top-4 sm:right-4 z-30 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/85 hover:bg-[#7A1926] text-white flex items-center justify-center transition-all border border-[#E5A93C]/40 cursor-pointer shadow-xl"
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        <div className="w-full bg-black flex items-center justify-center max-h-[52dvh] sm:max-h-[64vh] overflow-hidden relative shrink-0">
          {item.type === 'video' ? (
            <video
              src={item.src}
              controls
              autoPlay
              playsInline
              className="w-full max-h-[52dvh] sm:max-h-[64vh] object-contain bg-black"
            />
          ) : (
            <img
              src={item.src}
              alt={item.title}
              className="w-full max-h-[52dvh] sm:max-h-[64vh] object-contain"
            />
          )}
        </div>

        <div className="p-4 sm:p-7 bg-gradient-to-b from-[#18060B] to-[#0E0306] border-t border-[#E5A93C]/20 overflow-y-auto modal-scroll">
          <div className="flex flex-wrap items-center gap-2 text-[11px] sm:text-xs font-mono text-[#FFD166] mb-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-[#2B0A12] border border-[#E5A93C]/35 font-bold">
              {item.type === 'video' ? <Film size={12} /> : <ImageIcon size={12} />}
              <span>{item.category}</span>
            </span>
            {item.date && (
              <span className="inline-flex items-center gap-1.5 text-neutral-300">
                <Calendar size={12} className="text-[#FFD166]" />
                <span>{item.date}</span>
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 text-neutral-300">
              <MapPin size={12} className="text-[#F3B3BC]" />
              <span>Botanical Garden, Howrah - 711103</span>
            </span>
          </div>

          <h3 className="text-lg sm:text-2xl font-black font-display text-white mb-1.5 sm:mb-2 leading-snug">
            {item.title}
          </h3>
          <p className="text-xs sm:text-sm text-neutral-300 font-hindi leading-relaxed">
            {item.description}
          </p>
        </div>
      </div>
    </div>
  );
}
