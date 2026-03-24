const Footer = () => {
  return (
    <footer className="py-16 bg-bg-primary border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-left">
           <h3 className="text-xl font-black text-white tracking-widest mb-2">JAFAR ABASS</h3>
           <p className="text-[10px] text-zinc-500 font-bold tracking-[0.3em] uppercase">CREATIVE DESIGNER // DIGITAL INNOVATOR</p>
        </div>
        
        <div className="flex gap-12 text-[10px] font-bold tracking-[0.2em] text-white/40">
           <div className="flex flex-col gap-2">
             <span className="text-accent uppercase opacity-100">LAG_NGA</span>
             <span>UTC +1</span>
           </div>
           <div className="flex flex-col gap-2">
             <span className="text-accent uppercase opacity-100">AVAILABILITY</span>
             <span>OPEN FOR COLLAB</span>
           </div>
        </div>

        <div className="text-right flex flex-col items-center md:items-end">
           <p className="text-[10px] text-zinc-600 font-bold mb-2">© 2026 DESIGNED BY J.A</p>
           <div className="w-32 h-[1px] bg-gradient-to-r from-transparent to-white/10"></div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
