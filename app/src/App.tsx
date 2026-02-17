import { useState, useEffect, useRef, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from './components/Navigation';
import LogoSlide from './components/LogoSlide';
import ContentSlide from './components/ContentSlide';
import ContactSlide from './components/ContactSlide';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const isScrolling = useRef(false);

  // Detect mobile on mount and resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Slide content
  const slides = [
    {
      id: 'kaixo',
      title: 'KAIXO.',
      image: '/images/kaixo.jpg',
      imageAlt: 'Basque pintxos spread',
      content: (
        <>
          <p>
            Catering en event-service, gevestigd in Gent. Onze roots liggen diep verankerd in de Baskische cultuur. SUPERMERCADO brengt krachtige, seizoensgebonden gerechten met een subtiele knipoog naar het País Vasco.
          </p>
          <p>
            Wij maken van elke samenkomst een smaakvol feest. Van corporate events tot verjaardagsfeesten: wij transformeren elke bijeenkomst tot een culinaire beleving.
          </p>
          <p className="text-[#c41e3a] font-medium mt-8">AGUR.</p>
        </>
      ),
    },
    {
      id: 'roots',
      title: 'ABOUT.',
      image: '/images/roots.jpg',
      imageAlt: 'Basque fishermen heritage',
      content: (
        <>
          <p>
            Mijn grootouders vluchten als kind voor de tirannie die zich in 1936 in hun vaderland afspeelde. Via enkele omwegen kwamen ze in Gent terecht, waar ze uiteindelijk de rest van hun leven zouden blijven. Zo werd Gent mijn geboortestad.
          </p>
          <p>
            José-Luis & Elvira, waren bourgondiërs met hart en nieren. Als kind bracht ik vele zomers door in het noorden van Spanje. Ik zag mijn grootvader 's ochtends vroeg vertrekken. Vissen was een van hun geliefkoosde bezigheden.
          </p>
          <p>
            Terwijl de mannen op zee waren, bereidde de rest van de familie het diner voor dat we 's avonds zouden hebben met de schatten die de mannen zouden meebrengen uit de Golf Van Biskaje.
          </p>
          <p>
            Urenlang voorbereiden – wat ik als kind niet altijd kon appreciëren – mondde telkens uit in een tafel vol lekkernijen. Warmte en smaak dicteerden mijn jeugd.
          </p>
          <p>
            Twintig jaar later sta ik zelf achter het fornuis. Mijn naam is Jaime Larrea-Betolaza, welkom bij SUPERMERCADO.
          </p>
        </>
      ),
    },
    {
      id: 'paella',
      title: 'PAELLA.',
      image: '/images/paella.jpg',
      imageAlt: 'Traditional Spanish paella',
      content: (
        <>
          <p>
            Een staple die niet kan ontbreken, paella. Een familierecept dat al meer dan 40 jaar gesmaakt wordt. Hetzelfde vertrouwde recept in een nieuw jasje.
          </p>
          <p>
            Ideaal voor grotere groepen, maar ook perfect te combineren in menuvorm met onze pintxos.
          </p>
          <p className="text-[#c41e3a] font-medium mt-8">TRADITIE.</p>
        </>
      ),
    },
  ];

  // Handle navigation click
  const handleNavigate = useCallback((index: number) => {
    if (isScrolling.current) return;
    
    const container = containerRef.current;
    if (!container) return;

    // On mobile, just scroll to section without snap
    if (isMobile) {
      const slideHeight = window.innerHeight;
      container.scrollTo({
        top: index * slideHeight * 0.8,
        behavior: 'smooth',
      });
      setActiveSlide(index);
      return;
    }

    // Desktop snap behavior
    isScrolling.current = true;
    const slideHeight = window.innerHeight;
    
    container.scrollTo({
      top: index * slideHeight,
      behavior: 'smooth',
    });

    setActiveSlide(index);

    setTimeout(() => {
      isScrolling.current = false;
    }, 800);
  }, [isMobile]);

  // Handle scroll to next slide from logo
  const handleScrollDownFromLogo = useCallback(() => {
    handleNavigate(1);
  }, [handleNavigate]);

  // Handle scroll to update active slide (desktop only)
  useEffect(() => {
    if (isMobile) return; // Skip on mobile

    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      if (isScrolling.current) return;
      
      const scrollTop = container.scrollTop;
      const slideHeight = window.innerHeight;
      const newSlide = Math.round(scrollTop / slideHeight);
      
      if (newSlide !== activeSlide && newSlide >= 0 && newSlide < 5) {
        setActiveSlide(newSlide);
      }
    };

    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleScroll);
  }, [activeSlide, isMobile]);

  // Handle wheel events for snap scrolling (desktop only)
  useEffect(() => {
    if (isMobile) return; // Skip on mobile

    const container = containerRef.current;
    if (!container) return;

    let accumulatedDelta = 0;
    const deltaThreshold = 50;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      
      if (isScrolling.current) return;

      accumulatedDelta += e.deltaY;

      if (Math.abs(accumulatedDelta) >= deltaThreshold) {
        const direction = accumulatedDelta > 0 ? 1 : -1;
        const newSlide = activeSlide + direction;

        if (newSlide >= 0 && newSlide < 5) {
          handleNavigate(newSlide);
        }

        accumulatedDelta = 0;
      }
    };

    container.addEventListener('wheel', handleWheel, { passive: false });
    return () => container.removeEventListener('wheel', handleWheel);
  }, [activeSlide, handleNavigate, isMobile]);

  // Handle keyboard navigation (desktop only)
  useEffect(() => {
    if (isMobile) return; // Skip on mobile

    const handleKeyDown = (e: KeyboardEvent) => {
      if (isScrolling.current) return;

      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        if (activeSlide < 4) {
          handleNavigate(activeSlide + 1);
        }
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        if (activeSlide > 0) {
          handleNavigate(activeSlide - 1);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSlide, handleNavigate, isMobile]);

  return (
    <div className="h-screen w-full bg-white overflow-hidden">
      <Navigation activeSlide={activeSlide} onNavigate={handleNavigate} />
      
      <div
        ref={containerRef}
        className={`h-full w-full ${isMobile ? 'mobile-scroll' : 'slides-container'}`}
      >
        {/* Logo Intro Slide */}
        <LogoSlide 
          isActive={activeSlide === 0} 
          onScrollDown={handleScrollDownFromLogo}
          isMobile={isMobile}
        />

        {/* Content Slides */}
        {slides.map((slide, index) => (
          <ContentSlide
            key={slide.id}
            id={slide.id}
            title={slide.title}
            content={slide.content}
            imageSrc={slide.image}
            imageAlt={slide.imageAlt}
            isActive={activeSlide === index + 1}
            isEven={index % 2 === 0}
            isMobile={isMobile}
          />
        ))}
        
        {/* Contact Slide */}
        <ContactSlide isActive={activeSlide === 4} isMobile={isMobile} />
      </div>
    </div>
  );
}

export default App;
