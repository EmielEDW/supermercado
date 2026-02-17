import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface ContentSlideProps {
  id: string;
  title: string;
  content: React.ReactNode;
  imageSrc: string;
  imageAlt: string;
  isActive: boolean;
  isEven: boolean;
  isMobile: boolean;
}

const ContentSlide = ({ id, title, content, imageSrc, imageAlt, isActive, isEven, isMobile }: ContentSlideProps) => {
  const slideRef = useRef<HTMLDivElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isActive) return;

    const imageContainer = imageContainerRef.current;
    const text = textRef.current;

    if (imageContainer && text) {
      // Reset states - image starts off-screen to the left
      gsap.set(imageContainer, { opacity: 0, x: -100 });
      gsap.set(text.children, { opacity: 0, y: 30 });

      // Animate image flying in from left
      gsap.to(imageContainer, {
        opacity: 1,
        x: 0,
        duration: 0.8,
        ease: 'power2.out',
      });

      // Animate text with stagger
      gsap.to(text.children, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        delay: 0.3,
      });
    }
  }, [isActive]);

  // Mobile: free scrolling section, Desktop: fixed height slide
  if (isMobile) {
    return (
      <div
        ref={slideRef}
        id={id}
        className={`slide flex flex-col ${isEven ? 'slide-even' : 'slide-odd'} py-8`}
      >
        {/* Image - Full width on mobile */}
        <div className="w-full px-4 mb-6">
          <div
            ref={imageContainerRef}
            className="w-full aspect-[4/3] relative"
            style={{ willChange: 'transform, opacity' }}
          >
            <img
              src={imageSrc}
              alt={imageAlt}
              className="w-full h-full object-cover rounded-lg shadow-xl"
            />
          </div>
        </div>

        {/* Text - Below image */}
        <div className="w-full px-4">
          <div ref={textRef} className="max-w-lg mx-auto">
            <h2 className="text-4xl font-normal tracking-wide mb-4 text-gray-900" style={{ fontFamily: 'Playfair Display, serif' }}>
              {title}
            </h2>
            <div className="text-xl leading-relaxed text-gray-600 space-y-3" style={{ fontFamily: 'VT323, monospace' }}>
              {content}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Desktop: side by side layout with fixed height
  return (
    <div
      ref={slideRef}
      id={id}
      className={`slide flex flex-row pt-14 md:pt-16 ${isEven ? 'slide-even' : 'slide-odd'}`}
    >
      {/* Image - Left side on desktop */}
      <div className="w-1/2 h-full flex items-center justify-center p-3 md:p-8">
        <div
          ref={imageContainerRef}
          className="w-full h-full md:w-[80%] md:h-[80%] relative"
          style={{ willChange: 'transform, opacity' }}
        >
          <img
            src={imageSrc}
            alt={imageAlt}
            className="w-full h-full object-cover rounded-lg shadow-xl"
          />
        </div>
      </div>

      {/* Text - Right side on desktop */}
      <div className="w-1/2 h-full flex items-start md:items-center justify-center p-4 md:px-16 overflow-y-auto">
        <div ref={textRef} className="max-w-lg">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-normal tracking-wide mb-3 md:mb-8 text-gray-900" style={{ fontFamily: 'Playfair Display, serif' }}>
            {title}
          </h2>
          <div className="text-lg md:text-xl lg:text-2xl leading-relaxed text-gray-600 space-y-2 md:space-y-4" style={{ fontFamily: 'VT323, monospace' }}>
            {content}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentSlide;
