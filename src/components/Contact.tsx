import { Mail, MapPin, Send, Instagram, Twitter, Linkedin, Github, ArrowUpRight } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-32 bg-bg-secondary relative overflow-hidden">
      {/* Background Ornaments */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/10 blur-[150px] rounded-full translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/5 blur-[120px] rounded-full -translate-x-1/2 translate-y-1/2 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

          {/* Left Column: Text & Info */}
          <div className="reveal flex flex-col justify-center">
            <div className="inline-flex items-center gap-3 mb-8">
              <span className="w-12 h-[2px] bg-accent transition-all duration-300"></span>
              <p className="text-accent font-black tracking-[0.3em] uppercase text-sm">Initiate Protocol</p>
            </div>

            <h2 className="text-5xl sm:text-7xl font-black text-white leading-[0.9] mb-10 uppercase">
              Let's Build <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-accent">Something</span> <br />
              <span className="text-outline text-white/10 hover:text-accent transition-colors duration-500">Exceptional</span>
            </h2>

            <p className="text-zinc-400 text-lg leading-relaxed max-w-md mb-12 font-light">
              Ready to redefine the digital landscape? Drop a message below and let's craft an experience that resonates.
            </p>

            <address className="not-italic space-y-8 mb-12 border-l-2 border-white/10 pl-8 relative group">
              <div className="absolute left-[-2px] top-0 w-[2px] h-0 bg-accent group-hover:h-full transition-all duration-700 ease-out"></div>

              <div className="flex items-center gap-6 group/item cursor-pointer">
                <div className="w-14 h-14 bg-black/50 border border-white/10 rounded-2xl flex items-center justify-center shrink-0 group-hover/item:border-accent group-hover/item:bg-accent/10 transition-all duration-300 group-hover/item:-rotate-6 hover:shadow-[4px_4px_0px_var(--color-accent)]">
                  <Mail className="text-accent" size={24} />
                </div>
                <div>
                  <p className="text-xs text-zinc-500 font-bold tracking-widest uppercase mb-1">Direct Line</p>
                  <a href="mailto:hello@jafar.design" className="text-xl font-bold text-white group-hover/item:text-accent transition-colors flex items-center gap-2">
                    hello@jafar.design <ArrowUpRight size={18} className="opacity-0 -translate-x-2 translate-y-2 group-hover/item:opacity-100 group-hover/item:translate-x-0 group-hover/item:translate-y-0 transition-all duration-300" />
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-6 group/item cursor-pointer">
                <div className="w-14 h-14 bg-black/50 border border-white/10 rounded-2xl flex items-center justify-center shrink-0 group-hover/item:border-accent group-hover/item:bg-accent/10 transition-all duration-300 group-hover/item:rotate-6 hover:shadow-[4px_4px_0px_var(--color-accent)]">
                  <MapPin className="text-accent" size={24} />
                </div>
                <div>
                  <p className="text-xs text-zinc-500 font-bold tracking-widest uppercase mb-1">Global HQ</p>
                  <p className="text-xl font-bold text-white group-hover/item:text-accent transition-colors">Lagos, Nigeria</p>
                </div>
              </div>
            </address>

            <div className="flex gap-4">
              {[Github, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <a key={i} href="#" aria-label={`Social link ${i}`} className="w-14 h-14 bg-black border border-white/10 rounded-full flex items-center justify-center text-zinc-400 hover:text-black hover:bg-accent hover:border-accent transition-all duration-500 hover:scale-110 hover:-translate-y-2 hover:shadow-[0_10px_20px_rgba(168,85,247,0.4)]">
                  <Icon size={22} />
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="reveal delay-2">
            <div className="relative group">
              {/* Neo-brutalist shadow behind form */}
              <div className="absolute inset-0 bg-accent rounded-[2.5rem] -translate-x-3 translate-y-3 opacity-50 transition-transform duration-500 group-hover:translate-x-4 group-hover:translate-y-4"></div>

              <form className="bg-[#0a0a0a] border border-white/10 p-8 sm:p-12 rounded-[2.5rem] relative z-10 backdrop-blur-xl flex flex-col gap-8 transition-transform duration-500 group-hover:-translate-x-2 group-hover:-translate-y-2">

                <div className="flex items-center gap-4 mb-2">
                  <div className="w-3 h-3 bg-accent rounded-full animate-pulse"></div>
                  <h3 className="text-xl font-black text-white tracking-widest uppercase">System Ready</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="relative">
                    <label htmlFor="user_name" className="text-xs text-accent font-black tracking-[0.2em] uppercase mb-3 block">Identity</label>
                    <input id="user_name" type="text" placeholder="John Doe" className="w-full bg-white/5 border border-white/10 p-5 text-white outline-none focus:border-accent focus:bg-accent/5 transition-all rounded-xl focus:shadow-[0_0_20px_rgba(168,85,247,0.2)] placeholder:text-zinc-600 peer" />
                  </div>
                  <div className="relative">
                    <label htmlFor="user_email" className="text-xs text-accent font-black tracking-[0.2em] uppercase mb-3 block">Comms Link</label>
                    <input id="user_email" type="email" placeholder="john@example.com" className="w-full bg-white/5 border border-white/10 p-5 text-white outline-none focus:border-accent focus:bg-accent/5 transition-all rounded-xl focus:shadow-[0_0_20px_rgba(168,85,247,0.2)] placeholder:text-zinc-600 peer" />
                  </div>
                </div>

                <div className="relative">
                  <label htmlFor="user_subject" className="text-xs text-accent font-black tracking-[0.2em] uppercase mb-3 block">Objective</label>
                  <div className="relative">
                    <select id="user_subject" className="w-full bg-white/5 border border-white/10 p-5 text-zinc-300 outline-none focus:border-accent focus:bg-accent/5 transition-all rounded-xl appearance-none cursor-pointer hover:bg-white/10">
                      <option className="bg-bg-primary text-white">Project Inquiry</option>
                      <option className="bg-bg-primary text-white">Brand Identity Design</option>
                      <option className="bg-bg-primary text-white">App / Web Interface</option>
                      <option className="bg-bg-primary text-white">Just Saying Hello</option>
                    </select>
                    <div className="absolute right-6 top-[22px] pointer-events-none text-accent">▼</div>
                  </div>
                </div>

                <div className="relative">
                  <label htmlFor="user_message" className="text-xs text-accent font-black tracking-[0.2em] uppercase mb-3 block">Transmission</label>
                  <textarea id="user_message" rows={5} placeholder="Describe your vision..." className="w-full bg-white/5 border border-white/10 p-5 text-white outline-none focus:border-accent focus:bg-accent/5 transition-all rounded-xl resize-none focus:shadow-[0_0_20px_rgba(168,85,247,0.2)] placeholder:text-zinc-600"></textarea>
                </div>

                <button
                  className="w-full py-6 mt-2 bg-white text-black rounded-xl font-black tracking-[0.2em] uppercase flex items-center justify-center gap-4 hover:bg-accent hover:text-white transition-all duration-500 active:scale-[0.98] group/btn overflow-hidden relative"
                  onClick={(e) => e.preventDefault()}
                >
                  <span className="relative z-10 flex items-center gap-3">
                    Send Message <Send size={20} className="group-hover/btn:translate-x-2 group-hover/btn:-translate-y-2 transition-transform duration-500" />
                  </span>
                  <div className="absolute inset-0 bg-accent translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500 ease-in-out"></div>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .text-outline { 
          -webkit-text-stroke: 1px rgba(255, 255, 255, 0.15); 
          color: transparent;
        }
      `}} />
    </section>
  );
};

export default Contact;
