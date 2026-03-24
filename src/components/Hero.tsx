import { ChevronRight } from 'lucide-react';
import CyberCore from './CyberCore';

const Hero = () => {
  return (
    <section id="hero" className="bg-black min-h-screen flex flex-col justify-center relative overflow-hidden py-32">
      <CyberCore />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10 w-full">
        <div className="reveal">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-10 h-[1px] bg-accent"></div>
            <p className="text-accent font-black text-sm tracking-[0.4em] uppercase">Creative Designer</p>
          </div>

          <h1 className="hero-title text-[clamp(3.5rem,12vw,9rem)] leading-[0.85] font-black mb-16 relative">
            <span className="text-outline block hover:text-accent transition-all duration-300">JAFAR</span>
            <span className="gradient-purple block">ABASS</span>
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
            <div className="delay-2 reveal">
              <p className="text-xl sm:text-2xl text-zinc-400 max-w-lg font-light border-l-2 border-accent pl-6 leading-relaxed">
                Developing digital interfaces that bridge the gap between <span className="text-white font-medium">imagination</span> and reality.
              </p>
            </div>

            <div className="delay-3 reveal flex flex-wrap gap-4">
              <a href="#contact" className="px-10 py-5 bg-accent text-black font-black tracking-widest uppercase rounded-2xl flex items-center gap-3 hover:bg-white hover:shadow-[0_0_40px_rgba(168,85,247,0.4)] transition-all duration-500 active:scale-95">
                START PROJECT <ChevronRight size={20} />
              </a>
              <a href="#projects" className="px-10 py-5 border border-white/10 text-white font-black tracking-widest uppercase rounded-2xl hover:border-accent hover:bg-accent/5 transition-all duration-300">
                PORTFOLIO
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 right-10 flex flex-col items-center gap-4 text-accent font-black text-[10px] tracking-[0.3em] delay-4 reveal">
        <div className="w-6 h-11 border-2 border-accent rounded-full flex justify-center p-2">
          <div className="w-1 h-2 bg-accent rounded-full animate-bounce"></div>
        </div>
        <p>SCROLL</p>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .text-outline {
          -webkit-text-stroke: 1px rgba(255, 255, 255, 0.2);
          color: transparent;
        }
        .gradient-purple {
          background: linear-gradient(135deg, #fff 0%, var(--accent) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
      `}} />
    </section>
  );
};

export default Hero;
