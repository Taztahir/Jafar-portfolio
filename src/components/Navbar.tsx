import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'HOME', href: '#hero' },
    { name: 'ABOUT', href: '#about' },
    { name: 'SKILLS', href: '#skills' },
    { name: 'WORK', href: '#projects' },
    { name: 'CONTACT', href: '#contact' },
  ];

  return (
    <nav className={`nav-header fixed top-0 left-0 w-full z-[1000] transition-all duration-500 py-8 ${isScrolled ? 'bg-[#050505]/80 backdrop-blur-xl py-4' : ''}`}>
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex justify-between items-center">
        <a href="#hero" className="text-2xl font-black text-white tracking-widest">
          J<span className="text-accent">.</span>A
        </a>

        <div className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-[10px] font-bold text-zinc-400 tracking-[0.2em] hover:text-accent transition-all duration-300 hover:-translate-y-0.5">
              {link.name}
            </a>
          ))}
        </div>

        <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <div className={`md:hidden fixed inset-0 bg-[#050505] flex flex-col items-center justify-center gap-8 transition-all duration-700 ease-in-out z-[999] ${isMenuOpen ? 'opacity-100 pointer-events-auto translate-y-0' : 'opacity-0 pointer-events-none -translate-y-10'}`}>
        {navLinks.map((link) => (
          <a key={link.name} href={link.href} className="text-4xl font-black text-white tracking-wider hover:text-accent transition-colors" onClick={() => setIsMenuOpen(false)}>
            {link.name}
          </a>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
