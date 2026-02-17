import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import emailjs from 'emailjs-com';

interface ContactSlideProps {
  isActive: boolean;
  isMobile: boolean;
}

// EmailJS Configuration
const EMAILJS_SERVICE_ID = 'service_25kako1';
const EMAILJS_TEMPLATE_ID = 'template_ar7l1wd';
const EMAILJS_PUBLIC_KEY = 'GePK_ewBJq6OCNS1I';

const ContactSlide = ({ isActive, isMobile }: ContactSlideProps) => {
  const slideRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    // Reset status when user starts typing again
    if (submitStatus !== 'idle') {
      setSubmitStatus('idle');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        phone: formData.phone || 'Not provided',
        message: formData.message,
      };

      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY
      );

      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (error) {
      console.error('EmailJS Error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (!isActive) return;

    const content = contentRef.current;
    const form = formRef.current;

    if (content && form) {
      // Reset states
      gsap.set(content.children, { opacity: 0, y: 30 });
      gsap.set(form.children, { opacity: 0, y: 30 });

      // Animate content
      gsap.to(content.children, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
      });

      // Animate form
      gsap.to(form.children, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        delay: 0.2,
      });
    }
  }, [isActive]);

  // Mobile: free scrolling section
  if (isMobile) {
    return (
      <div
        ref={slideRef}
        id="contact"
        className="slide flex flex-col bg-white py-8"
      >
        {/* Text */}
        <div className="w-full px-4 mb-6">
          <div ref={contentRef} className="max-w-lg mx-auto text-center">
            <h2 className="text-4xl font-normal tracking-wide mb-4 text-gray-900" style={{ fontFamily: 'Playfair Display, serif' }}>
              CONTACT.
            </h2>
            <p className="text-xl leading-relaxed text-gray-600 mb-4" style={{ fontFamily: 'VT323, monospace' }}>
              Wij bieden maatwerk voor elk evenement. Vul het formulier in en wij nemen contact met je op.
            </p>
            <p className="text-[#c41e3a] text-xl font-medium tracking-wider uppercase" style={{ fontFamily: 'VT323, monospace' }}>
              EUSKADI WITH LOVE.
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="w-full px-4 mb-8">
          <form ref={formRef} onSubmit={handleSubmit} className="w-full max-w-md mx-auto space-y-3">
            <input
              type="text"
              name="name"
              placeholder="Naam"
              value={formData.name}
              onChange={handleChange}
              className="form-input py-3"
              required
              disabled={isSubmitting}
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="form-input py-3"
              required
              disabled={isSubmitting}
            />
            <input
              type="tel"
              name="phone"
              placeholder="Telefoon"
              value={formData.phone}
              onChange={handleChange}
              className="form-input py-3"
              disabled={isSubmitting}
            />
            <textarea
              name="message"
              placeholder="Bericht"
              value={formData.message}
              onChange={handleChange}
              rows={3}
              className="form-input resize-none py-3"
              disabled={isSubmitting}
            />
            
            {/* Submit Button */}
            <button 
              type="submit" 
              className="submit-btn w-full py-3 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'VERSTUREN...' : 'VERSTUUR'}
            </button>

            {/* Status Messages */}
            {submitStatus === 'success' && (
              <p className="text-green-600 text-center text-lg" style={{ fontFamily: 'VT323, monospace' }}>
                Bedankt! Je bericht is verzonden.
              </p>
            )}
            {submitStatus === 'error' && (
              <p className="text-red-600 text-center text-lg" style={{ fontFamily: 'VT323, monospace' }}>
                Er ging iets mis. Probeer het opnieuw.
              </p>
            )}
          </form>
        </div>

        {/* Footer - Always visible on mobile */}
        <div className="bg-gray-50 py-4 px-4 border-t border-gray-100 mt-auto">
          <div className="text-center footer-text text-sm" style={{ fontFamily: 'VT323, monospace' }}>
            <p>Lange Kruisstraat 18, 9000 Gent BE</p>
            <p>info@superrrmercado.be | +32 478 09 83 83 | BE1011.539.358</p>
          </div>
        </div>
      </div>
    );
  }

  // Desktop: side by side layout
  return (
    <div
      ref={slideRef}
      id="contact"
      className="slide flex flex-col bg-white pt-14 md:pt-16"
    >
      {/* Main Content */}
      <div className="flex-1 flex flex-row overflow-y-auto">
        {/* Left - Text */}
        <div className="w-1/2 flex items-center justify-center p-4 md:px-16">
          <div ref={contentRef} className="max-w-lg text-center md:text-left">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-normal tracking-wide mb-3 md:mb-8 text-gray-900" style={{ fontFamily: 'Playfair Display, serif' }}>
              CONTACT.
            </h2>
            <p className="text-lg md:text-xl lg:text-2xl leading-relaxed text-gray-600 mb-4 md:mb-8" style={{ fontFamily: 'VT323, monospace' }}>
              Wij bieden maatwerk voor elk evenement. Vul het formulier in en wij nemen contact met je op.
            </p>
            <p className="text-[#c41e3a] text-lg md:text-xl lg:text-2xl font-medium tracking-wider uppercase" style={{ fontFamily: 'VT323, monospace' }}>
              EUSKADI WITH LOVE.
            </p>
          </div>
        </div>

        {/* Right - Form */}
        <div className="w-1/2 flex items-center justify-center p-4 md:px-16">
          <form ref={formRef} onSubmit={handleSubmit} className="w-full max-w-md space-y-2 md:space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Naam"
              value={formData.name}
              onChange={handleChange}
              className="form-input py-2 md:py-3"
              required
              disabled={isSubmitting}
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="form-input py-2 md:py-3"
              required
              disabled={isSubmitting}
            />
            <input
              type="tel"
              name="phone"
              placeholder="Telefoon"
              value={formData.phone}
              onChange={handleChange}
              className="form-input py-2 md:py-3"
              disabled={isSubmitting}
            />
            <textarea
              name="message"
              placeholder="Bericht"
              value={formData.message}
              onChange={handleChange}
              rows={2}
              className="form-input resize-none py-2 md:py-3"
              disabled={isSubmitting}
            />
            
            {/* Submit Button */}
            <button 
              type="submit" 
              className="submit-btn w-full py-2 md:py-4 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'VERSTUREN...' : 'VERSTUUR'}
            </button>

            {/* Status Messages */}
            {submitStatus === 'success' && (
              <p className="text-green-600 text-center text-lg md:text-xl" style={{ fontFamily: 'VT323, monospace' }}>
                Bedankt! Je bericht is verzonden.
              </p>
            )}
            {submitStatus === 'error' && (
              <p className="text-red-600 text-center text-lg md:text-xl" style={{ fontFamily: 'VT323, monospace' }}>
                Er ging iets mis. Probeer het opnieuw.
              </p>
            )}
          </form>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gray-50 py-3 px-8 border-t border-gray-100 flex-shrink-0">
        <div className="flex flex-row justify-between items-center footer-text text-sm" style={{ fontFamily: 'VT323, monospace' }}>
          <div>
            <p>Lange Kruisstraat 18, 9000 Gent BE</p>
          </div>
          <div className="text-right">
            <p>info@superrrmercado.be | +32 478 09 83 83 | BE1011.539.358</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactSlide;
