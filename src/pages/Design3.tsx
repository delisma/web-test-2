import { useState, useEffect } from 'react'

/**
 * Design 3: "Neon Dynasty"
 * 
 * Concept: A vibrant, cyberpunk-inspired design with neon gradients,
 * glitch effects, scanning lines, and a futuristic UI aesthetic.
 * Features bold geometric patterns and high-contrast color schemes.
 */

const aiModels = [
  { name: 'Gemini 3 Flash', tag: 'GEM', color: '#00f0ff', glowColor: 'rgba(0, 240, 255, 0.5)' },
  { name: 'Claude Opus 4.5', tag: 'CLO', color: '#ff6b9d', glowColor: 'rgba(255, 107, 157, 0.5)' },
  { name: 'GPT-OSS', tag: 'GPT', color: '#00ff88', glowColor: 'rgba(0, 255, 136, 0.5)' },
  { name: 'Kimi 2.5', tag: 'KMI', color: '#ffcc00', glowColor: 'rgba(255, 204, 0, 0.5)' },
]

const stats = [
  { value: '500+', label: 'Domain TLDs' },
  { value: '15', label: 'Social Platforms' },
  { value: '195', label: 'Trademark Countries' },
  { value: '180+', label: 'Business Registries' },
]

export default function Design3() {
  const [currentModel, setCurrentModel] = useState(0)
  const [glitchText, setGlitchText] = useState('')
  const [scanLine, setScanLine] = useState(0)
  const [generatedNames, setGeneratedNames] = useState<string[]>([])
  const [isGenerating, setIsGenerating] = useState(false)

  const brandNames = ['NEXUS', 'VORTEX', 'CIPHER', 'PRISM', 'HELIX', 'QUANTUM', 'VERTEX', 'SYNTH']

  useEffect(() => {
    const modelInterval = setInterval(() => {
      setCurrentModel((prev) => (prev + 1) % aiModels.length)
    }, 2000)

    const scanInterval = setInterval(() => {
      setScanLine((prev) => (prev + 1) % 100)
    }, 30)

    // Glitch effect
    const glitchInterval = setInterval(() => {
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%'
      let result = ''
      for (let i = 0; i < 8; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length))
      }
      setGlitchText(result)
    }, 50)

    return () => {
      clearInterval(modelInterval)
      clearInterval(scanInterval)
      clearInterval(glitchInterval)
    }
  }, [])

  const handleGenerate = () => {
    setIsGenerating(true)
    setGeneratedNames([])
    
    // Simulate sequential generation
    let count = 0
    const genInterval = setInterval(() => {
      if (count < 4) {
        setGeneratedNames((prev) => [...prev, brandNames[Math.floor(Math.random() * brandNames.length)]])
        count++
      } else {
        clearInterval(genInterval)
        setIsGenerating(false)
      }
    }, 500)
  }

  return (
    <div className="min-h-screen bg-[#0a0a12] text-white overflow-hidden relative">
      {/* Scan line overlay */}
      <div 
        className="fixed inset-0 pointer-events-none z-50"
        style={{
          background: `linear-gradient(transparent ${scanLine}%, rgba(0, 240, 255, 0.03) ${scanLine}%, rgba(0, 240, 255, 0.03) ${scanLine + 2}%, transparent ${scanLine + 2}%)`,
        }}
      />

      {/* CRT effect overlay */}
      <div className="fixed inset-0 pointer-events-none z-40 opacity-50"
        style={{
          backgroundImage: `repeating-linear-gradient(0deg, rgba(0,0,0,0.15), rgba(0,0,0,0.15) 1px, transparent 1px, transparent 2px)`,
        }}
      />

      {/* Geometric background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full">
          {/* Grid lines */}
          <svg className="absolute inset-0 w-full h-full opacity-10">
            <defs>
              <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#00f0ff" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)"/>
          </svg>
        </div>
        
        {/* Floating geometric shapes */}
        <div className="absolute top-20 right-20 w-40 h-40 border border-cyan-500/30 rotate-45 animate-spin-slow" />
        <div className="absolute bottom-40 left-10 w-60 h-60 border border-pink-500/20 rounded-full animate-pulse-slow" />
        <div className="absolute top-1/2 right-1/4 w-20 h-20 bg-gradient-to-br from-cyan-500/10 to-transparent rotate-12" />
      </div>

      {/* Navigation */}
      <nav className="relative z-30 container-intrinsic py-6">
        <div className="cluster" style={{ '--justify': 'space-between' } as React.CSSProperties}>
          <div className="cluster" style={{ '--space': 'var(--s-1)' } as React.CSSProperties}>
            <div className="relative">
              <div className="w-10 h-10 border-2 border-cyan-400 flex items-center justify-center font-mono font-bold text-cyan-400">
                BF
              </div>
              <div className="absolute -inset-1 border border-cyan-400/50 animate-pulse" />
            </div>
            <span className="font-mono text-lg tracking-widest">
              BRAND<span className="text-cyan-400">FORGE</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="font-mono text-sm text-white/60 hover:text-cyan-400 transition-colors tracking-wider">
              [FEATURES]
            </a>
            <a href="#models" className="font-mono text-sm text-white/60 hover:text-cyan-400 transition-colors tracking-wider">
              [MODELS]
            </a>
            <a href="#pricing" className="font-mono text-sm text-white/60 hover:text-cyan-400 transition-colors tracking-wider">
              [PRICING]
            </a>
            <button className="relative px-6 py-2 font-mono text-sm tracking-wider border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition-all duration-300 group">
              <span className="relative z-10">INITIALIZE</span>
              <div className="absolute inset-0 bg-cyan-400/20 translate-x-1 translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform -z-10" />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-20 min-h-[90vh] flex items-center">
        <div className="container-intrinsic">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left content */}
            <div className="stack" style={{ '--space': 'var(--s2)' } as React.CSSProperties}>
              {/* Status badge */}
              <div className="inline-flex items-center gap-3 px-4 py-2 border border-green-500/50 bg-green-500/10 w-fit font-mono text-sm">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-green-400">SYSTEM ONLINE</span>
                <span className="text-white/40">// 4 AI CORES ACTIVE</span>
              </div>

              {/* Headline with glitch effect */}
              <div className="relative">
                <h1 className="font-mono text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
                  <span className="block text-white">FORGE YOUR</span>
                  <span className="relative inline-block">
                    <span className="bg-gradient-to-r from-cyan-400 via-pink-500 to-yellow-400 text-transparent bg-clip-text">
                      BRAND IDENTITY
                    </span>
                    {/* Glitch layers */}
                    <span 
                      className="absolute inset-0 text-cyan-400 opacity-50"
                      style={{ transform: 'translate(-2px, 1px)', clipPath: 'inset(10% 0 80% 0)' }}
                      aria-hidden="true"
                    >
                      BRAND IDENTITY
                    </span>
                    <span 
                      className="absolute inset-0 text-pink-500 opacity-50"
                      style={{ transform: 'translate(2px, -1px)', clipPath: 'inset(60% 0 10% 0)' }}
                      aria-hidden="true"
                    >
                      BRAND IDENTITY
                    </span>
                  </span>
                </h1>
              </div>

              <p className="font-mono text-white/60 text-lg max-w-md leading-relaxed">
                {'>'} AI-powered naming engine with multi-model generation and real-time verification across the digital landscape.
              </p>

              {/* CTA */}
              <div className="cluster" style={{ '--space': 'var(--s1)' } as React.CSSProperties}>
                <button 
                  onClick={handleGenerate}
                  disabled={isGenerating}
                  className="relative px-8 py-4 font-mono text-lg tracking-wider bg-gradient-to-r from-cyan-500 to-pink-500 text-black font-bold hover:shadow-[0_0_30px_rgba(0,240,255,0.5)] transition-all duration-300 disabled:opacity-50"
                >
                  {isGenerating ? `GENERATING...` : '> EXECUTE'}
                  <div className="absolute -inset-px bg-gradient-to-r from-cyan-500 to-pink-500 -z-10 blur-sm" />
                </button>
                <button className="px-8 py-4 font-mono tracking-wider border border-white/30 text-white/80 hover:border-white hover:text-white transition-all">
                  [DOCS]
                </button>
              </div>

              {/* Active model indicator */}
              <div className="cluster" style={{ '--space': 'var(--s1)' } as React.CSSProperties}>
                {aiModels.map((model, idx) => (
                  <div 
                    key={model.tag}
                    className={`px-3 py-1 font-mono text-xs tracking-wider border transition-all duration-300 ${
                      idx === currentModel 
                        ? 'border-current bg-current/10' 
                        : 'border-white/20 text-white/40'
                    }`}
                    style={{ 
                      color: idx === currentModel ? model.color : undefined,
                      boxShadow: idx === currentModel ? `0 0 10px ${model.glowColor}` : undefined,
                    }}
                  >
                    [{model.tag}]
                  </div>
                ))}
              </div>
            </div>

            {/* Right terminal */}
            <div className="relative">
              <div className="bg-black/80 border border-white/20 rounded-lg overflow-hidden backdrop-blur-xl">
                {/* Terminal header */}
                <div className="flex items-center justify-between px-4 py-2 bg-white/5 border-b border-white/10">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <span className="font-mono text-xs text-white/40">brand1plus_v2.4.1</span>
                </div>

                {/* Terminal content */}
                <div className="p-6 font-mono text-sm">
                  <div className="stack" style={{ '--space': 'var(--s0)' } as React.CSSProperties}>
                    <p className="text-green-400">$ brand1plus init --models=all</p>
                    <p className="text-white/60">
                      {'>'} Loading AI cores... <span className="text-cyan-400">[DONE]</span>
                    </p>
                    <p className="text-white/60">
                      {'>'} Connecting to verification APIs... <span className="text-cyan-400">[DONE]</span>
                    </p>
                    <p className="text-white/60">
                      {'>'} Ready for generation
                    </p>
                    <div className="h-4" />
                    <p className="text-yellow-400">$ generate --query="tech startup"</p>
                    
                    {/* Generated names */}
                    {generatedNames.map((name, idx) => (
                      <div 
                        key={idx}
                        className="flex items-center gap-4 animate-fade-in"
                        style={{ animationDelay: `${idx * 100}ms` }}
                      >
                        <span style={{ color: aiModels[idx].color }}>[{aiModels[idx].tag}]</span>
                        <span className="text-white">{name}</span>
                        <span className="text-green-400">✓</span>
                      </div>
                    ))}

                    {isGenerating && (
                      <p className="text-cyan-400 animate-pulse">
                        {'>'} Processing {glitchText}...
                      </p>
                    )}

                    {!isGenerating && generatedNames.length === 0 && (
                      <p className="text-white/40 animate-pulse">
                        {'>'} Awaiting input<span className="animate-pulse">_</span>
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-2 -right-2 w-12 h-12 border-t-2 border-r-2 border-cyan-400" />
              <div className="absolute -bottom-2 -left-2 w-12 h-12 border-b-2 border-l-2 border-pink-500" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-20 py-16 border-y border-white/10">
        <div className="container-intrinsic">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-mono text-4xl font-bold bg-gradient-to-r from-cyan-400 to-pink-500 text-transparent bg-clip-text">
                  {stat.value}
                </p>
                <p className="font-mono text-sm text-white/40 mt-1 tracking-wider uppercase">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-20 py-24">
        <div className="container-intrinsic">
          <div className="stack" style={{ '--space': 'var(--s4)' } as React.CSSProperties}>
            <div className="text-center">
              <span className="font-mono text-sm text-cyan-400 tracking-widest">[FEATURES]</span>
              <h2 className="font-mono text-4xl sm:text-5xl font-bold mt-4">
                SYSTEM <span className="text-pink-500">CAPABILITIES</span>
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: 'NEURAL GENERATION', desc: 'Four AI models working in parallel to create unique, memorable brand names', icon: '◇' },
                { title: 'DOMAIN MATRIX', desc: 'Real-time scanning across 500+ TLD extensions for instant availability', icon: '◈' },
                { title: 'SOCIAL SYNC', desc: 'Verify handle availability on all major social platforms simultaneously', icon: '◉' },
                { title: 'TRADEMARK SHIELD', desc: 'Deep search through trademark databases in 195 countries', icon: '◎' },
                { title: 'REGISTRY SCAN', desc: 'Business registry verification across 180+ regional databases', icon: '◐' },
                { title: 'EXPORT PROTOCOL', desc: 'Download comprehensive reports with all verification data', icon: '◑' },
              ].map((feature) => (
                <div 
                  key={feature.title}
                  className="group p-6 border border-white/10 bg-white/5 hover:border-cyan-400/50 hover:bg-cyan-400/5 transition-all duration-300"
                >
                  <div className="stack" style={{ '--space': 'var(--s0)' } as React.CSSProperties}>
                    <span className="text-3xl text-cyan-400 group-hover:text-pink-500 transition-colors">
                      {feature.icon}
                    </span>
                    <h3 className="font-mono font-bold tracking-wider">{feature.title}</h3>
                    <p className="font-mono text-sm text-white/60">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AI Models Section */}
      <section id="models" className="relative z-20 py-24 bg-gradient-to-b from-transparent via-cyan-950/20 to-transparent">
        <div className="container-intrinsic">
          <div className="stack" style={{ '--space': 'var(--s4)' } as React.CSSProperties}>
            <div className="text-center">
              <span className="font-mono text-sm text-pink-500 tracking-widest">[MODELS]</span>
              <h2 className="font-mono text-4xl sm:text-5xl font-bold mt-4">
                AI <span className="text-cyan-400">CORES</span>
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {aiModels.map((model) => (
                <div 
                  key={model.tag}
                  className="relative p-6 border border-white/10 hover:border-current transition-all duration-300 group"
                  style={{ '--current-color': model.color } as React.CSSProperties}
                >
                  <div className="stack" style={{ '--space': 'var(--s1)' } as React.CSSProperties}>
                    <div 
                      className="w-16 h-16 flex items-center justify-center font-mono text-xl font-bold border-2"
                      style={{ borderColor: model.color, color: model.color }}
                    >
                      {model.tag}
                    </div>
                    <h3 className="font-mono font-bold">{model.name}</h3>
                    <p className="font-mono text-xs text-white/40">VERSION 2024.Q4</p>
                  </div>
                  
                  {/* Glow effect on hover */}
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity -z-10 blur-xl"
                    style={{ background: model.glowColor }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="relative z-20 py-24">
        <div className="container-intrinsic">
          <div className="stack" style={{ '--space': 'var(--s4)' } as React.CSSProperties}>
            <div className="text-center">
              <span className="font-mono text-sm text-yellow-400 tracking-widest">[PRICING]</span>
              <h2 className="font-mono text-4xl sm:text-5xl font-bold mt-4">
                ACCESS <span className="text-cyan-400">LEVEL</span>
              </h2>
            </div>

            <div className="max-w-lg mx-auto w-full">
              <div className="relative p-8 sm:p-10 border border-cyan-400/50 bg-gradient-to-br from-cyan-950/30 to-pink-950/30 backdrop-blur-xl">
                {/* Corner decorations */}
                <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-cyan-400" />
                <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-cyan-400" />
                <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-pink-500" />
                <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-pink-500" />

                <div className="stack" style={{ '--space': 'var(--s2)' } as React.CSSProperties}>
                  <div className="text-center">
                    <span className="font-mono text-sm text-white/40">[UNLIMITED_ACCESS]</span>
                    <div className="mt-2">
                      <span className="font-mono text-6xl font-bold text-cyan-400">$49</span>
                      <span className="font-mono text-white/40">/MONTH</span>
                    </div>
                  </div>

                  <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

                  <ul className="stack font-mono text-sm" style={{ '--space': 'var(--s0)' } as React.CSSProperties}>
                    {[
                      'Unlimited AI generations',
                      'All 4 AI models active',
                      'Domain check (500+ TLDs)',
                      'Social media verification',
                      'Trademark screening',
                      'Business registry search',
                      'API access included',
                      'Priority support queue',
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-3">
                        <span className="text-cyan-400">[✓]</span>
                        <span className="text-white/80">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <button className="w-full py-4 font-mono tracking-widest bg-gradient-to-r from-cyan-500 to-pink-500 text-black font-bold hover:shadow-[0_0_30px_rgba(0,240,255,0.5)] transition-all duration-300">
                    {'>'} ACTIVATE_14_DAY_TRIAL
                  </button>
                  <p className="text-center font-mono text-xs text-white/40">
                    NO_CREDIT_CARD_REQUIRED
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-20 border-t border-white/10 py-12">
        <div className="container-intrinsic">
          <div className="cluster" style={{ '--justify': 'space-between' } as React.CSSProperties}>
            <div className="cluster" style={{ '--space': 'var(--s-1)' } as React.CSSProperties}>
              <div className="w-8 h-8 border border-cyan-400 flex items-center justify-center font-mono text-xs text-cyan-400">
                BF
              </div>
              <span className="font-mono text-sm tracking-widest">
                BRAND<span className="text-cyan-400">FORGE</span>
              </span>
            </div>
            <p className="font-mono text-xs text-white/40">© 2026 // ALL_RIGHTS_RESERVED</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
