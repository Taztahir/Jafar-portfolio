import { Palette, PenTool, Image as LucideImage, Megaphone, Monitor, Sparkles, Box } from 'lucide-react';

const Skills = () => {
  const skills = [
    { name: 'Branding & Identity', icon: Palette, desc: 'Crafting unique visual identities and brand stories.' },
    { name: 'Graphic Design', icon: PenTool, desc: 'Professional level typography and layout design.' },
    { name: 'Creative Media', icon: LucideImage, desc: 'High-impact visuals for digital and physical platforms.' },
    { name: 'Digital Innovation', icon: Sparkles, desc: 'Modern design solutions for emerging technologies.' },
    { name: 'Promotion & Ads', icon: Megaphone, desc: 'Strategic graphics that communicate and convert.' },
    { name: 'Motion Graphics', icon: Monitor, desc: 'Bringing designs to life with dynamic movement.' }
  ];

  return (
    <section id="skills" className="py-32 bg-bg-secondary border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="reveal mb-16 text-center lg:text-left">
          <p className="text-accent font-black tracking-[0.4em] uppercase text-xs mb-4">Core Expertise</p>
          <h2 className="text-4xl sm:text-5xl lg:text-7xl font-black text-white leading-none">
            DESIGN <span className="text-outline">DNA</span>.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, i) => (
            <div
              key={skill.name}
              className={`reveal delay-${(i % 4) + 1} bento-item group p-8 bg-black/40 border border-white/5 rounded-3xl transition-all duration-500 hover:border-accent hover:shadow-[0_0_50px_rgba(168,85,247,0.1)] relative overflow-hidden`}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
                e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
              }}
            >
              <div className="absolute inset-0 bg-radial-at-mouse from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>

              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                  <skill.icon className="text-accent" size={28} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 tracking-tight">{skill.name}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{skill.desc}</p>
              </div>

              <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-100 transition-opacity">
                <Box size={100} className="text-accent/20 -rotate-12 translate-x-8 translate-y-8" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .text-outline {
          -webkit-text-stroke: 1px rgba(255, 255, 255, 0.2);
          color: transparent;
        }
        .bg-radial-at-mouse {
          background-image: radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), var(--accent-soft) 0%, transparent 60%);
        }
      `}} />
    </section>
  );
};

export default Skills;
