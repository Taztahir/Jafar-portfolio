import portrait from "../assets/Profile.jpeg";
const About = () => {
  return (
    <section id="about" className="py-32 bg-bg-primary border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-32">
          <div className="reveal w-full lg:w-1/2">
            <div className="relative group mx-auto lg:mx-0 max-w-[450px]">
              <img
                src={portrait}
                alt="Jafar Abass"
                className="w-full aspect-[4/5] object-cover grayscale contrast-125 transition-all duration-700 group-hover:grayscale-0 group-hover:contrast-100 group-hover:translate-x-3 group-hover:-translate-y-3 border border-white/10 relative z-10 shadow-2xl"
              />
              <div className="absolute inset-0 border-2 border-accent transition-all duration-500 group-hover:-translate-x-3 group-hover:translate-y-3 z-0"></div>
              <div className="absolute -inset-8 bg-accent/20 blur-[60px] opacity-30 z-[-1]"></div>
            </div>
          </div>

          <div className="reveal w-full lg:w-1/2">
            <p className="text-accent font-black tracking-[0.4em] uppercase text-xs mb-4">The Creative Visionary</p>
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-black text-white leading-none mb-8">
              CRAFTING <span className="text-outline">DYNAMIC</span> EXPERIENCES.
            </h2>

            <div className="space-y-6 text-zinc-400 text-lg sm:text-xl font-light leading-relaxed mb-12 max-w-2xl">
              <p>
                I’m Jafar, a creative designer and digital innovator passionate about building impactful visual and digital experiences. I specialize in graphic design, branding, and creative media.
              </p>
              <p>
                My work combines creative thinking, modern design principles, and strategic problem-solving to produce designs that are both visually compelling and meaningful.
              </p>
              <p className="border-l-2 border-accent pl-6 italic text-white/90">
                "I believe great design goes beyond aesthetics, it’s about telling stories, inspiring people, and creating real impact."
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div className="border-l border-white/10 pl-6">
                <h3 className="text-4xl font-black text-white">05+</h3>
                <p className="text-[10px] text-accent tracking-[0.2em] font-black">YEARS OF IMPACT</p>
              </div>
              <div className="border-l border-white/10 pl-6">
                <h3 className="text-4xl font-black text-white">100+</h3>
                <p className="text-[10px] text-accent tracking-[0.2em] font-black">DESIGN SOLUTIONS</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .text-outline {
          -webkit-text-stroke: 1px rgba(255, 255, 255, 0.2);
          color: transparent;
        }
      `}} />
    </section>
  );
};

export default About;
