import React from 'react';
import { Link } from 'react-router-dom';

const designs = [
  { id: 1, title: 'Nebula Genesis', description: 'Cosmic & Atmospheric', color: '#d946ef', icon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/></svg>
  )},
  { id: 2, title: 'Liquid Mercury', description: 'Sleek & Monochromatic', color: '#0c8ce9', icon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>
  )},
  { id: 3, title: 'Neon Dynasty', description: 'Cyberpunk & Vibrant', color: '#22d3ee', icon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
  )},
  { id: 4, title: 'Morphic Garden', description: 'Organic & Calm', color: '#8b5cf6', icon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M4.5 16.5c-1.5 1.26-2 2.67-2 3.5 0 1.21 1.96 1.16 2.5 1 1.05-.29 2.14-1.12 3-2M15 11l-3 3M19 10l-1-1-5 5-2-2-4 4-2-2M12.5 3.5c-.8-1.5-2.5-1.5-3.5-1.5-1.3 0-3 1.7-3 3 0 1 0 2.7 1.5 3.5l3.5 3.5 5.5-5.5-4-3.5z"/></svg>
  )},
  { id: 5, title: 'Prism Dimension', description: 'Bold & Geometric', color: '#10b981', icon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.5 1.5"/></svg>
  )},
];

const Home: React.FC = () => {
  return (
    <div className="aurora-bg min-h-screen text-white overflow-x-hidden relative">
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in {
          animation: fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-scale-in {
          animation: scaleIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
        pre {
          white-space: pre-wrap;
          word-wrap: break-word;
        }
      `}</style>
      
      <div className="noise absolute inset-0 opacity-20 pointer-events-none" />
      <div className="pattern-grid absolute inset-0 pointer-events-none" />
      
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/20 blur-[120px] rounded-full" />

      {/* Disclaimer Banner */}
      <div className="relative z-50 bg-purple-600/20 backdrop-blur-md border-b border-white/10 py-2 text-center text-[10px] font-bold tracking-[0.2em] uppercase text-purple-200">
        Note: This navigation page was added as a subsequent enhancement and was not part of the original design generation.
      </div>

      <main className="container-intrinsic py-20 relative z-10 flex flex-col items-center">
        
        <div className="hero-content text-center mb-16 space-y-6 max-w-2xl">
          <div className="animate-fade-in opacity-0" style={{ animationDelay: '0.1s' }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-white/10 text-[10px] font-bold tracking-[0.2em] uppercase text-purple-400 mb-4">
              Selection of Excellence
            </div>
          </div>
        {/* Project Brief Section */}
        <section className="animate-fade-in opacity-0 w-full max-w-4xl mt-32 px-4 md:px-0" style={{ animationDelay: '1.2s' }}>
          <div className="glass-dark rounded-3xl p-8 border border-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-24 h-24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
            </div>
            
            <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-purple-400 mb-8 flex items-center gap-3">
              <span className="w-8 h-[1px] bg-purple-400/30"></span>
              One-shot prompt
            </h2>
            
            <pre className="text-gray-400 font-mono text-sm leading-relaxed p-6 rounded-2xl bg-black/30 border border-white/5 overflow-x-auto max-h-[500px] custom-scrollbar">
{`I am building a high-end, AI-powered brand discovery and monitoring platform. It bridges the gap between creative brainstorming and technical execution by allowing users to generate brand names using different models and instantly verify their availability across domains, social media, business registries, and trademark databases. The models would be:

- Gemini 3 Flash
- Claude Opus 4.5
- GPT-OSS
- Kimi 2.5

The platform will enable users to generate and monitor brand names using all of those models for a single, flat fee every month.

Your task is to build an incredible marketing homepage for this app. I want it to be creative and unique. Really push the limits of your design capabilities.

You have an empty directory here. I want you to initialize a project with the following specs:

- Vite
- Tailwind
- React
- Typescript
- Bun

Once initialized, I want you to create FIVE different designs.

Each design should be creative and unique from all the others that you create. They should be hosted on /1, /2, /3, /4 and /5 respectively.

Before you use your frontend design SKILL to make these designs, use the intrinsic layout SKILL to make the design exceptionally responsive.

Use the following port for the dev server: 4000`}
            </pre>
          </div>
        </section>          
          <h1 className="animate-fade-in opacity-0 text-6xl md:text-8xl font-black tracking-tighter leading-none mb-4" style={{ animationDelay: '0.2s' }}>
            T4 <span className="gradient-text">CANVAS</span>
          </h1>
          
          <p className="animate-fade-in opacity-0 text-xl md:text-2xl text-slate-300 font-light text-balance leading-relaxed" style={{ animationDelay: '0.3s' }}>
            Experience the future of AI-driven creative design.
            Explore our curated collection of aesthetic landing pages.
          </p>
        </div>

        <div className="grid w-full gap-6 px-4 md:px-0" style={{ '--min': '320px' } as any}>
          {designs.map((design, idx) => (
            <Link
              key={design.id}
              to={`/${design.id}`}
              className="animate-scale-in opacity-0 group relative block"
              style={{ animationDelay: `${0.4 + idx * 0.1}s` }}
            >
              <div className="glass-dark p-8 rounded-3xl border border-white/5 h-full transition-all duration-500 group-hover:border-white/20 group-hover:bg-white/5 group-hover:-translate-y-2 overflow-hidden flex flex-col justify-between min-h-[220px]">
                <div 
                   className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500"
                  style={{ 
                    background: `radial-gradient(circle at center, ${design.color}, transparent 70%)` 
                  }}
                />
                
                <div className="relative z-10">
                  <div 
                    className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6"
                    style={{ backgroundColor: `${design.color}20`, color: design.color }}
                  >
                    {design.icon}
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-white transition-colors">
                    {design.title}
                  </h3>
                  <p className="text-gray-400 font-medium group-hover:text-gray-300 transition-colors">
                    {design.description}
                  </p>
                </div>

                <div className="relative z-10 mt-6 flex items-center gap-2 text-sm font-bold text-white/50 group-hover:text-white transition-colors">
                  Explore Concept
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"><path d="M4.5 16.5c-1.5 1.26-2 2.67-2 3.5 0 1.21 1.96 1.16 2.5 1 1.05-.29 2.14-1.12 3-2M15 11l-3 3M19 10l-1-1-5 5-2-2-4 4-2-2M12.5 3.5c-.8-1.5-2.5-1.5-3.5-1.5-1.3 0-3 1.7-3 3 0 1 0 2.7 1.5 3.5l3.5 3.5 5.5-5.5-4-3.5z"/></svg>
                </div>
              </div>
            </Link>
          ))}
        </div>



        <footer className="animate-fade-in opacity-0 mt-32 text-center opacity-40 hover:opacity-100 transition-opacity duration-500 pb-12" style={{ animationDelay: '1.4s' }}>
          <p className="text-sm font-medium tracking-wider uppercase">
            &copy; 2024 T4 Canvas • Built for Visionaries
          </p>
        </footer>
      </main>
    </div>
  );
};

export default Home;
