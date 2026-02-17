import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ChevronDown } from 'lucide-react';

interface LogoSlideProps {
  isActive: boolean;
  onScrollDown: () => void;
  isMobile: boolean;
}

const LogoSlide = ({ isActive, onScrollDown, isMobile }: LogoSlideProps) => {
  const logoRef = useRef<HTMLImageElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isActive) return;

    const logo = logoRef.current;
    const text = textRef.current;

    if (logo && text) {
      // Reset states
      gsap.set(logo, { opacity: 0, scale: 0.95 });
      gsap.set(text, { opacity: 0, y: 20 });

      // Animate logo
      gsap.to(logo, {
        opacity: 1,
        scale: 1,
        duration: 1,
        ease: 'power2.out',
      });

      // Animate scroll indicator
      gsap.to(text, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
        delay: 0.5,
      });
    }
  }, [isActive]);

  // Mobile: normal section height, Desktop: full viewport
  const slideClasses = isMobile 
    ? 'slide slide-even flex flex-col items-center justify-center bg-white px-4 py-16 min-h-[80vh]'
    : 'slide slide-even flex flex-col items-center justify-center bg-white px-4 pt-14 md:pt-16';

  return (
    <div className={slideClasses}>
      {/* Logo - Responsive sizing */}
      <div className={`flex items-center justify-center w-full ${isMobile ? '' : 'flex-1'}`}>
        <img
          ref={logoRef}
          src="/images/logo.png"
          alt="SUPERMERCADO"
          className="w-[85vw] md:w-[70vw] lg:w-[50vw] max-w-[900px] h-auto object-contain"
          style={{ willChange: 'transform, opacity' }}
        />
      </div>

      {/* Scroll Indicator */}
      <div
        ref={textRef}
        className={`flex flex-col items-center cursor-pointer scroll-indicator ${isMobile ? 'mt-8' : 'pb-8 md:pb-16'}`}
        onClick={onScrollDown}
        style={{ willChange: 'transform, opacity' }}
      >
        <span className="text-[#c41e3a] text-base md:text-lg tracking-widest mb-2 flex items-center gap-2" style={{ fontFamily: 'VT323, monospace' }}>
          <ChevronDown size={20} className="md:w-5 md:h-5" />
          Scroll naar beneden
          <ChevronDown size={20} className="md:w-5 md:h-5" />
        </span>
      </div>
    </div>
  );
};

export default LogoSlide;
