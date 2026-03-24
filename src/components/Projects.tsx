import { ChevronRight, Eye } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      id: '01',
      title: 'AURA BRANDING',
      category: 'IDENTITY DESIGN',
      desc: 'Complete visual overhaul for a luxury tech brand.',
      tech: ['Branding', 'Logos', 'UX/UI'],
      image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000'
    },
    {
      id: '02',
      title: 'MOTION CAMPAIGN',
      category: 'CREATIVE MEDIA',
      desc: 'Dynamic social media ad campaign for global retail.',
      tech: ['Motion', 'Ad Design', 'Strategy'],
      image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1000'
    },
    {
      id: '03',
      title: 'ZENITH LOGOS',
      category: 'GRAPHIC DESIGN',
      desc: 'Minimalist logo collection for creative agencies.',
      tech: ['Vector', 'Typography', 'Iconography'],
      image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=1000'
    }
  ];

  return (
    <section id="projects" className="py-32 bg-bg-primary relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="reveal mb-24 flex flex-col md:flex-row justify-between items-end gap-8">
           <div>
              <p className="text-accent font-black tracking-[0.4em] uppercase text-xs mb-4">Latest Work</p>
              <h2 className="text-4xl sm:text-5xl lg:text-7xl font-black text-white leading-none">
                SELECTED <br/> <span className="text-outline">WORKS</span>.
              </h2>
           </div>
           <button className="text-accent underline underline-offset-8 font-black tracking-widest text-xs hover:text-white transition-colors">
              VIEW ARCHIVE_
           </button>
        </div>

        <div className="space-y-32">
          {projects.map((project, i) => (
            <div key={project.id} className="reveal group relative flex flex-col lg:flex-row gap-12 items-center">
              <div className={`w-full lg:w-[60%] overflow-hidden rounded-2xl border border-white/5 relative group ${i % 2 !== 0 ? 'lg:order-2' : ''}`}>
                <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center">
                   <Eye size={48} className="text-white scale-50 group-hover:scale-100 transition-transform duration-500" />
                </div>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full aspect-video object-cover transition-transform duration-700 group-hover:scale-110" 
                />
              </div>

              <div className={`w-full lg:w-[40%] ${i % 2 !== 0 ? 'lg:order-1' : ''}`}>
                <span className="text-accent font-black text-sm tracking-widest mb-4 block underline underline-offset-4">{project.category}</span>
                <h3 className="text-5xl lg:text-6xl font-black text-white mb-6 group-hover:text-accent transition-colors">{project.title}</h3>
                <p className="text-zinc-500 text-lg mb-8 max-w-md italic">"{project.desc}"</p>
                
                <div className="flex flex-wrap gap-2 mb-10">
                  {project.tech.map(t => (
                    <span key={t} className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-[10px] text-white/80 font-bold tracking-widest uppercase">
                      {t}
                    </span>
                  ))}
                </div>

                <a href="#" className="inline-flex items-center gap-4 text-white font-black tracking-widest text-xs hover:gap-6 transition-all duration-300">
                  VIEW CASE STUDY <ChevronRight size={18} className="text-accent" />
                </a>
              </div>

              <div className="absolute -top-12 -left-12 text-[10rem] font-black text-white/5 pointer-events-none select-none z-[-1] tracking-tighter">
                {project.id}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
