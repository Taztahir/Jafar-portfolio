import { useState, useEffect } from 'react';
import { ChevronUp } from 'lucide-react';

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button 
      className={`fixed bottom-8 right-8 w-14 h-14 bg-black border border-accent text-accent flex items-center justify-center rounded-2xl z-[1000] cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] shadow-[0_0_20px_rgba(168,85,247,0.1)] hover:bg-accent hover:text-black hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] hover:-translate-y-2 ${isVisible ? 'translate-y-0 opacity-100 rotate-0' : 'translate-y-20 opacity-0 rotate-90'}`}
      onClick={scrollToTop}
      aria-label="Scroll to top"
    >
      <ChevronUp size={24} />
    </button>
  );
};

export default ScrollToTop;
