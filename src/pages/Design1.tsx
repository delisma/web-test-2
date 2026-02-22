import { useState, useEffect } from 'react'

/**
 * Design 1: "Nebula Genesis"
 * 
 * Concept: A cosmic, space-themed design with floating orbs representing AI models,
 * particle effects, and deep space gradients. Features a 3D-like depth with parallax
 * scrolling and aurora borealis effects.
 */

const aiModels = [
  { name: 'Gemini 3 Flash', color: '#4285f4', icon: '✦', desc: 'Lightning-fast ideation' },
  { name: 'Claude Opus 4.5', color: '#cc8b65', icon: '◈', desc: 'Deep creative analysis' },
  { name: 'GPT-OSS', color: '#10a37f', icon: '◉', desc: 'Open-source innovation' },
  { name: 'Kimi 2.5', color: '#ff6b6b', icon: '◐', desc: 'Multilingual mastery' },
]

const features = [
  { title: 'Domain Discovery', desc: 'Instant availability checks across 500+ TLDs', icon: '🌐' },
  { title: 'Social Sync', desc: 'Real-time handle availability on all platforms', icon: '📱' },
  { title: 'Trademark Shield', desc: 'Global trademark database verification', icon: '🛡️' },
  { title: 'Registry Search', desc: 'Business registry checks in 180+ countries', icon: '🏢' },
]

export default function Design1() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [activeModel, setActiveModel] = useState(0)
  const [brandName, setBrandName] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; size: number; speed: number }[]>([])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)

    // Generate particles
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      speed: Math.random() * 20 + 10,
    }))
    setParticles(newParticles)

    // Cycle through models
    const interval = setInterval(() => {
      setActiveModel((prev) => (prev + 1) % aiModels.length)
    }, 3000)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      clearInterval(interval)
    }
  }, [])

  const handleGenerate = () => {
    setIsGenerating(true)
    setTimeout(() => {
      setBrandName(['Nexium', 'Velorex', 'Zyphora', 'Quantis', 'Aethon'][Math.floor(Math.random() * 5)])
      setIsGenerating(false)
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-[#050510] text-white overflow-hidden relative">
      {/* Animated background */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Aurora effect */}
        <div 
          className="absolute inset-0 opacity-40"
          style={{
            background: `
              radial-gradient(ellipse 80% 50% at ${30 + mousePos.x * 0.01}% ${20 + mousePos.y * 0.01}%, rgba(76, 0, 255, 0.3) 0%, transparent 50%),
              radial-gradient(ellipse 60% 40% at ${70 - mousePos.x * 0.01}% ${60 - mousePos.y * 0.01}%, rgba(0, 200, 255, 0.25) 0%, transparent 50%),
              radial-gradient(ellipse 50% 60% at 50% 100%, rgba(255, 0, 150, 0.2) 0%, transparent 50%)
            `,
            transition: 'background 0.3s ease-out',
          }}
        />
        
        {/* Particle field */}
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute rounded-full bg-white/20"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: particle.size,
              height: particle.size,
              animation: `float ${particle.speed}s ease-in-out infinite`,
              animationDelay: `${particle.id * 0.1}s`,
            }}
          />
        ))}
        
        {/* Grid overlay */}
        <div className="absolute inset-0 pattern-grid opacity-30" />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 container-intrinsic py-6">
        <div className="cluster" style={{ '--justify': 'space-between' } as React.CSSProperties}>
          <div className="cluster" style={{ '--space': 'var(--s-1)' } as React.CSSProperties}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 via-blue-500 to-cyan-400 flex items-center justify-center text-xl font-bold">
              B
            </div>
            <span className="font-display text-xl font-bold">Brand1Plus<span className="text-cyan-400">AI</span></span>
          </div>
          <div className="cluster" style={{ '--space': 'var(--s2)' } as React.CSSProperties}>
            <a href="#features" className="text-white/70 hover:text-white transition-colors">Features</a>
            <a href="#models" className="text-white/70 hover:text-white transition-colors">AI Models</a>
            <a href="#pricing" className="text-white/70 hover:text-white transition-colors">Pricing</a>
            <button className="px-5 py-2.5 rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 font-semibold hover:shadow-glow-lg transition-all duration-300 hover:scale-105">
              Start Free
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="cover relative z-10" style={{ '--min-height': '90vh', '--padding': 'var(--s2)' } as React.CSSProperties}>
        <div className="cover-centered container-intrinsic">
          <div className="stack" style={{ '--space': 'var(--s2)' } as React.CSSProperties}>
            {/* Tagline */}
            <div className="cluster" style={{ '--justify': 'center' } as React.CSSProperties}>
              <span className="px-4 py-1.5 rounded-full text-sm font-medium bg-white/5 border border-white/10 backdrop-blur-sm">
                ✨ Powered by 4 Leading AI Models
              </span>
            </div>

            {/* Main headline */}
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-center text-balance leading-[1.1]">
              <span className="block">Discover Your</span>
              <span className="block gradient-text">Perfect Brand</span>
              <span className="block">in Seconds</span>
            </h1>

            {/* Subheadline */}
            <p className="center text-lg sm:text-xl text-white/60 text-balance" style={{ '--measure': '50ch' } as React.CSSProperties}>
              Generate unique brand names with AI, then instantly verify availability across domains, social media, trademarks, and business registries.
            </p>

            {/* Interactive demo */}
            <div className="center" style={{ '--measure': '40rem' } as React.CSSProperties}>
              <div className="glass rounded-2xl p-2 w-full">
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    placeholder="Describe your brand vision..."
                    className="flex-1 px-5 py-4 bg-white/5 rounded-xl border border-white/10 focus:border-purple-500 focus:outline-none text-white placeholder-white/40 transition-colors"
                  />
                  <button
                    onClick={handleGenerate}
                    disabled={isGenerating}
                    className="px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 font-semibold transition-all duration-300 hover:shadow-glow-lg disabled:opacity-50 flex items-center justify-center gap-2 min-w-[160px]"
                  >
                    {isGenerating ? (
                      <>
                        <span className="animate-spin">◐</span>
                        Generating...
                      </>
                    ) : (
                      <>Generate Names</>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Generated result */}
            {brandName && (
              <div className="center animate-scale-in">
                <div className="glass-dark rounded-2xl p-6 text-center">
                  <p className="text-white/60 text-sm mb-2">Generated Brand Name</p>
                  <p className="font-display text-4xl font-bold gradient-text">{brandName}</p>
                  <div className="cluster mt-4" style={{ '--justify': 'center', '--space': 'var(--s-1)' } as React.CSSProperties}>
                    <span className="px-3 py-1 rounded-full text-xs bg-green-500/20 text-green-400 border border-green-500/30">✓ Domain Available</span>
                    <span className="px-3 py-1 rounded-full text-xs bg-green-500/20 text-green-400 border border-green-500/30">✓ @Twitter</span>
                    <span className="px-3 py-1 rounded-full text-xs bg-yellow-500/20 text-yellow-400 border border-yellow-500/30">⚠ Trademark Check</span>
                  </div>
                </div>
              </div>
            )}

            {/* AI Model showcase */}
            <div className="cluster" style={{ '--justify': 'center', '--space': 'var(--s1)' } as React.CSSProperties}>
              {aiModels.map((model, idx) => (
                <div
                  key={model.name}
                  className={`px-4 py-2 rounded-full border transition-all duration-500 cursor-default ${
                    idx === activeModel
                      ? 'bg-white/10 border-white/30 scale-110'
                      : 'bg-white/5 border-white/10 opacity-60'
                  }`}
                  style={{ borderColor: idx === activeModel ? model.color : undefined }}
                >
                  <span className="mr-2">{model.icon}</span>
                  <span className="text-sm font-medium">{model.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="center">
          <div className="animate-bounce-subtle opacity-50">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 py-24 sm:py-32">
        <div className="container-intrinsic">
          <div className="stack" style={{ '--space': 'var(--s3)' } as React.CSSProperties}>
            <div className="center text-center">
              <div className="stack" style={{ '--space': 'var(--s1)' } as React.CSSProperties}>
                <span className="text-cyan-400 font-semibold tracking-wide uppercase text-sm">Complete Verification</span>
                <h2 className="font-display text-4xl sm:text-5xl font-bold">
                  One Search. <span className="gradient-text">Complete Clarity.</span>
                </h2>
                <p className="text-white/60 text-lg">Every aspect of brand availability, verified in real-time.</p>
              </div>
            </div>

            <div className="grid" style={{ '--min': '280px', '--gutter': 'var(--s1)' } as React.CSSProperties}>
              {features.map((feature, idx) => (
                <div
                  key={feature.title}
                  className="group glass rounded-2xl p-6 transition-all duration-500 hover:bg-white/10 hover:border-purple-500/50"
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  <div className="stack" style={{ '--space': 'var(--s0)' } as React.CSSProperties}>
                    <span className="text-4xl">{feature.icon}</span>
                    <h3 className="font-display text-xl font-semibold group-hover:text-cyan-400 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-white/60">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Models Section */}
      <section id="models" className="relative z-10 py-24 sm:py-32">
        <div className="container-intrinsic">
          <div className="stack" style={{ '--space': 'var(--s3)' } as React.CSSProperties}>
            <div className="center text-center">
              <div className="stack" style={{ '--space': 'var(--s1)' } as React.CSSProperties}>
                <span className="text-purple-400 font-semibold tracking-wide uppercase text-sm">AI Constellation</span>
                <h2 className="font-display text-4xl sm:text-5xl font-bold">
                  Four Minds. <span className="gradient-text">Infinite Ideas.</span>
                </h2>
              </div>
            </div>

            <div className="grid" style={{ '--min': '250px', '--gutter': 'var(--s1)' } as React.CSSProperties}>
              {aiModels.map((model) => (
                <div
                  key={model.name}
                  className="relative group"
                >
                  <div 
                    className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"
                    style={{ background: model.color }}
                  />
                  <div className="relative glass rounded-3xl p-8 transition-all duration-500 hover:scale-105">
                    <div className="stack" style={{ '--space': 'var(--s1)' } as React.CSSProperties}>
                      <div 
                        className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
                        style={{ background: `${model.color}20`, color: model.color }}
                      >
                        {model.icon}
                      </div>
                      <h3 className="font-display text-xl font-bold">{model.name}</h3>
                      <p className="text-white/60">{model.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="relative z-10 py-24 sm:py-32">
        <div className="container-intrinsic">
          <div className="stack" style={{ '--space': 'var(--s3)' } as React.CSSProperties}>
            <div className="center text-center">
              <div className="stack" style={{ '--space': 'var(--s1)' } as React.CSSProperties}>
                <span className="text-cyan-400 font-semibold tracking-wide uppercase text-sm">Simple Pricing</span>
                <h2 className="font-display text-4xl sm:text-5xl font-bold">
                  One Price. <span className="gradient-text">Unlimited Power.</span>
                </h2>
              </div>
            </div>

            <div className="center" style={{ '--measure': '28rem' } as React.CSSProperties}>
              <div className="relative group w-full">
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-cyan-500 to-purple-600 rounded-3xl blur-lg opacity-70 group-hover:opacity-100 transition-opacity animate-gradient" style={{ backgroundSize: '200% 200%' }} />
                <div className="relative glass-dark rounded-3xl p-8 sm:p-10">
                  <div className="stack" style={{ '--space': 'var(--s2)' } as React.CSSProperties}>
                    <div className="text-center">
                      <p className="text-white/60 mb-2">Everything you need</p>
                      <div className="cluster" style={{ '--justify': 'center', '--align': 'baseline', '--space': 'var(--s-2)' } as React.CSSProperties}>
                        <span className="font-display text-6xl font-bold">$49</span>
                        <span className="text-white/60">/month</span>
                      </div>
                    </div>

                    <ul className="stack" style={{ '--space': 'var(--s0)' } as React.CSSProperties}>
                      {[
                        'Unlimited AI name generations',
                        'All 4 AI models included',
                        'Real-time domain checks',
                        'Social media handle verification',
                        'Trademark database access',
                        'Business registry search',
                        'Priority support',
                      ].map((item) => (
                        <li key={item} className="cluster" style={{ '--space': 'var(--s-1)' } as React.CSSProperties}>
                          <span className="text-cyan-400">✓</span>
                          <span className="text-white/80">{item}</span>
                        </li>
                      ))}
                    </ul>

                    <button className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 font-semibold text-lg hover:shadow-glow-lg transition-all duration-300 hover:scale-[1.02]">
                      Start 14-Day Free Trial
                    </button>
                    <p className="text-center text-white/40 text-sm">No credit card required</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 py-12">
        <div className="container-intrinsic">
          <div className="cluster" style={{ '--justify': 'space-between' } as React.CSSProperties}>
            <div className="cluster" style={{ '--space': 'var(--s-1)' } as React.CSSProperties}>
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-cyan-400 flex items-center justify-center text-sm font-bold">
                B
              </div>
              <span className="font-display font-bold">Brand1Plus<span className="text-cyan-400">AI</span></span>
            </div>
            <p className="text-white/40 text-sm">© 2026 Brand1Plus AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
