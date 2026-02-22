import { useState, useEffect, useRef } from 'react'

/**
 * Design 2: "Liquid Mercury"
 * 
 * Concept: A sleek, minimalist design with morphing liquid metallic blobs,
 * smooth animations, and a sophisticated monochromatic palette with electric
 * accent colors. Features a bold typographic approach with kinetic text.
 */

const aiModels = [
  { name: 'Gemini 3 Flash', shortName: 'GEMINI', color: '#4285f4' },
  { name: 'Claude Opus 4.5', shortName: 'CLAUDE', color: '#cc8b65' },
  { name: 'GPT-OSS', shortName: 'GPT', color: '#10a37f' },
  { name: 'Kimi 2.5', shortName: 'KIMI', color: '#ff6b6b' },
]

const checkTypes = [
  { name: 'Domains', count: '500+ TLDs', icon: '◎' },
  { name: 'Social', count: '15 Platforms', icon: '◈' },
  { name: 'Trademarks', count: '195 Countries', icon: '◇' },
  { name: 'Registries', count: '180+ Regions', icon: '◆' },
]

const testimonials = [
  { quote: "Found our perfect brand name in under 5 minutes. The multi-model approach gave us options we never would have thought of.", author: "Sarah Chen", role: "Founder, Nexus Labs", avatar: "SC" },
  { quote: "The trademark and domain verification saved us from a costly rebrand. Invaluable for any serious entrepreneur.", author: "Marcus Webb", role: "CEO, Altitude Ventures", avatar: "MW" },
  { quote: "We use Brand1Plus for every new product launch. The AI diversity ensures creative, unique names every time.", author: "Lisa Park", role: "CMO, Quantum Retail", avatar: "LP" },
]

export default function Design2() {
  const [scrollY, setScrollY] = useState(0)
  const [currentWord, setCurrentWord] = useState(0)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const heroRef = useRef<HTMLDivElement>(null)
  
  const words = ['Discover', 'Create', 'Validate', 'Launch']

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    
    const wordInterval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % words.length)
    }, 2500)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      clearInterval(wordInterval)
    }
  }, [])

  return (
    <div className="min-h-screen bg-[#fafafa] text-[#0a0a0a] overflow-x-hidden">
      {/* Floating metallic blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div 
          className="absolute w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle at 30% 30%, #e5e5e5, #a3a3a3, #737373)',
            filter: 'blur(60px)',
            top: '10%',
            right: '-10%',
            transform: `translateY(${scrollY * 0.1}px)`,
            opacity: 0.5,
          }}
        />
        <div 
          className="absolute w-[400px] h-[400px] rounded-full"
          style={{
            background: 'radial-gradient(circle at 70% 70%, #d4d4d4, #a3a3a3, #525252)',
            filter: 'blur(50px)',
            bottom: '20%',
            left: '-5%',
            transform: `translateY(${scrollY * -0.05}px)`,
            opacity: 0.4,
          }}
        />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-[#fafafa]/80 border-b border-black/5">
        <div className="container-intrinsic py-4">
          <div className="cluster" style={{ '--justify': 'space-between' } as React.CSSProperties}>
            <a href="#" className="font-display text-xl font-black tracking-tight">
              BRAND<span className="text-zinc-400">FORGE</span>
            </a>
            
            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#process" className="text-sm font-medium text-zinc-500 hover:text-black transition-colors">Process</a>
              <a href="#models" className="text-sm font-medium text-zinc-500 hover:text-black transition-colors">Models</a>
              <a href="#testimonials" className="text-sm font-medium text-zinc-500 hover:text-black transition-colors">Reviews</a>
              <a href="#pricing" className="text-sm font-medium text-zinc-500 hover:text-black transition-colors">Pricing</a>
              <button className="px-5 py-2.5 bg-black text-white rounded-full text-sm font-semibold hover:bg-zinc-800 transition-colors">
                Get Started →
              </button>
            </div>

            {/* Mobile menu button */}
            <button 
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <div className="w-6 h-0.5 bg-black mb-1.5" />
              <div className="w-6 h-0.5 bg-black mb-1.5" />
              <div className="w-6 h-0.5 bg-black" />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-black/10 py-6">
            <div className="container-intrinsic stack" style={{ '--space': 'var(--s1)' } as React.CSSProperties}>
              <a href="#process" className="text-lg font-medium">Process</a>
              <a href="#models" className="text-lg font-medium">Models</a>
              <a href="#testimonials" className="text-lg font-medium">Reviews</a>
              <a href="#pricing" className="text-lg font-medium">Pricing</a>
              <button className="w-full py-3 bg-black text-white rounded-full font-semibold">
                Get Started →
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section ref={heroRef} className="min-h-screen flex items-center pt-20">
        <div className="container-intrinsic w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left content */}
            <div className="stack" style={{ '--space': 'var(--s2)' } as React.CSSProperties}>
              <div className="stack" style={{ '--space': 'var(--s-2)' } as React.CSSProperties}>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/5 text-xs font-medium w-fit">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  4 AI Models • One Platform
                </span>
              </div>

              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-black leading-[0.95] tracking-tight">
                <span className="block relative h-[1.2em] overflow-hidden">
                  {words.map((word, idx) => (
                    <span
                      key={word}
                      className="absolute inset-0 transition-all duration-700 ease-out"
                      style={{
                        transform: `translateY(${(idx - currentWord) * 100}%)`,
                        opacity: idx === currentWord ? 1 : 0,
                      }}
                    >
                      {word}
                    </span>
                  ))}
                </span>
                <span className="block text-zinc-300">Your Perfect</span>
                <span className="block">Brand Name</span>
              </h1>

              <p className="text-lg text-zinc-500 max-w-md">
                Generate unique brand names with four leading AI models. Verify availability across domains, social media, and trademarks instantly.
              </p>

              <div className="cluster" style={{ '--space': 'var(--s1)' } as React.CSSProperties}>
                <button className="group px-6 py-3.5 bg-black text-white rounded-full font-semibold inline-flex items-center gap-2 hover:gap-4 transition-all duration-300">
                  Start Free Trial
                  <span className="text-xl">→</span>
                </button>
                <button className="px-6 py-3.5 border-2 border-black/10 rounded-full font-semibold hover:border-black/30 transition-colors">
                  Watch Demo
                </button>
              </div>

              {/* Social proof */}
              <div className="cluster" style={{ '--space': 'var(--s1)' } as React.CSSProperties}>
                <div className="flex -space-x-2">
                  {['#4285f4', '#cc8b65', '#10a37f', '#ff6b6b'].map((color, i) => (
                    <div 
                      key={i}
                      className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold"
                      style={{ background: color }}
                    >
                      {String.fromCharCode(65 + i)}
                    </div>
                  ))}
                </div>
                <div className="text-sm">
                  <span className="font-bold">2,500+</span>
                  <span className="text-zinc-500"> brands created this month</span>
                </div>
              </div>
            </div>

            {/* Right visual */}
            <div className="relative">
              <div className="relative bg-gradient-to-br from-zinc-100 to-zinc-200 rounded-3xl p-8 shadow-2xl shadow-black/10">
                {/* Simulated interface */}
                <div className="stack" style={{ '--space': 'var(--s1)' } as React.CSSProperties}>
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <input 
                      type="text"
                      placeholder="AI-powered fintech startup..."
                      className="w-full text-sm bg-transparent outline-none placeholder-zinc-400"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {aiModels.map((model) => (
                      <div 
                        key={model.name}
                        className="bg-white rounded-xl p-4 shadow-sm group hover:shadow-md transition-shadow cursor-pointer"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span 
                            className="text-xs font-bold tracking-wider"
                            style={{ color: model.color }}
                          >
                            {model.shortName}
                          </span>
                          <span className="w-2 h-2 rounded-full bg-green-400" />
                        </div>
                        <p className="text-sm font-medium">FinVault</p>
                        <p className="text-xs text-zinc-400">AI Suggestion</p>
                      </div>
                    ))}
                  </div>

                  <div className="bg-black text-white rounded-xl p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-zinc-400">Selected</p>
                        <p className="text-lg font-bold">FinVault.io</p>
                      </div>
                      <div className="cluster" style={{ '--space': 'var(--s-2)' } as React.CSSProperties}>
                        <span className="px-2 py-1 rounded-full text-[10px] bg-green-500/20 text-green-400">✓ Domain</span>
                        <span className="px-2 py-1 rounded-full text-[10px] bg-green-500/20 text-green-400">✓ Social</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 px-4 py-2 bg-white rounded-full shadow-lg text-sm font-medium animate-bounce-subtle">
                ✨ 500+ TLDs
              </div>
              <div className="absolute -bottom-4 -left-4 px-4 py-2 bg-black text-white rounded-full shadow-lg text-sm font-medium animate-bounce-subtle" style={{ animationDelay: '0.5s' }}>
                🛡️ Trademark Safe
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Verification Types */}
      <section className="py-24 border-t border-black/5">
        <div className="container-intrinsic">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-black/5 rounded-2xl overflow-hidden">
            {checkTypes.map((type) => (
              <div 
                key={type.name}
                className="bg-[#fafafa] p-8 hover:bg-zinc-100 transition-colors group"
              >
                <span className="text-4xl mb-4 block opacity-20 group-hover:opacity-100 transition-opacity">
                  {type.icon}
                </span>
                <h3 className="font-display text-2xl font-bold mb-1">{type.name}</h3>
                <p className="text-zinc-500">{type.count}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-24 bg-black text-white">
        <div className="container-intrinsic">
          <div className="stack" style={{ '--space': 'var(--s4)' } as React.CSSProperties}>
            <div className="max-w-2xl">
              <span className="text-zinc-500 font-mono text-sm">// HOW IT WORKS</span>
              <h2 className="font-display text-4xl sm:text-5xl font-black mt-4">
                Three steps to your<br/>
                <span className="text-zinc-500">perfect brand.</span>
              </h2>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {[
                { step: '01', title: 'Describe', desc: 'Tell us about your brand vision, industry, and values. The more context, the better the results.' },
                { step: '02', title: 'Generate', desc: 'Four AI models work simultaneously to create unique, memorable brand name suggestions.' },
                { step: '03', title: 'Verify', desc: 'Instantly check availability across domains, social media, trademarks, and business registries.' },
              ].map((item) => (
                <div key={item.step} className="group">
                  <div className="stack" style={{ '--space': 'var(--s1)' } as React.CSSProperties}>
                    <span className="font-mono text-6xl font-black text-zinc-800 group-hover:text-white transition-colors duration-500">
                      {item.step}
                    </span>
                    <h3 className="font-display text-2xl font-bold">{item.title}</h3>
                    <p className="text-zinc-400 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AI Models Section */}
      <section id="models" className="py-24">
        <div className="container-intrinsic">
          <div className="stack" style={{ '--space': 'var(--s4)' } as React.CSSProperties}>
            <div className="switcher items-end" style={{ '--threshold': '40rem' } as React.CSSProperties}>
              <div>
                <span className="text-zinc-400 font-mono text-sm">// AI MODELS</span>
                <h2 className="font-display text-4xl sm:text-5xl font-black mt-4">
                  Four minds,<br/>
                  <span className="text-zinc-400">one mission.</span>
                </h2>
              </div>
              <p className="text-zinc-500 max-w-md">
                Each AI brings unique strengths to brand naming. Together, they cover every creative angle.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {aiModels.map((model, idx) => (
                <div 
                  key={model.name}
                  className="group p-8 rounded-2xl border border-black/10 hover:border-black/30 transition-all duration-300 hover:shadow-lg"
                >
                  <div className="cluster" style={{ '--justify': 'space-between' } as React.CSSProperties}>
                    <div>
                      <div 
                        className="w-12 h-12 rounded-xl mb-4 flex items-center justify-center text-white font-bold"
                        style={{ background: model.color }}
                      >
                        {model.shortName.charAt(0)}
                      </div>
                      <h3 className="font-display text-xl font-bold">{model.name}</h3>
                      <p className="text-zinc-500 mt-1">
                        {['Speed-optimized ideation', 'Deep semantic analysis', 'Open-source creativity', 'Multilingual expertise'][idx]}
                      </p>
                    </div>
                    <span className="text-4xl opacity-20 group-hover:opacity-40 transition-opacity">
                      {['✦', '◈', '◉', '◐'][idx]}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-zinc-100">
        <div className="container-intrinsic">
          <div className="stack" style={{ '--space': 'var(--s3)' } as React.CSSProperties}>
            <div className="text-center">
              <span className="text-zinc-400 font-mono text-sm">// TESTIMONIALS</span>
              <h2 className="font-display text-4xl font-black mt-4">Loved by founders.</h2>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <div key={t.author} className="bg-white p-8 rounded-2xl shadow-sm">
                  <div className="stack" style={{ '--space': 'var(--s1)' } as React.CSSProperties}>
                    <p className="text-zinc-600 leading-relaxed">"{t.quote}"</p>
                    <div className="cluster" style={{ '--space': 'var(--s-1)' } as React.CSSProperties}>
                      <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center text-sm font-bold">
                        {t.avatar}
                      </div>
                      <div>
                        <p className="font-semibold text-sm">{t.author}</p>
                        <p className="text-zinc-400 text-sm">{t.role}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24">
        <div className="container-intrinsic">
          <div className="stack" style={{ '--space': 'var(--s4)' } as React.CSSProperties}>
            <div className="text-center max-w-xl mx-auto">
              <span className="text-zinc-400 font-mono text-sm">// PRICING</span>
              <h2 className="font-display text-4xl sm:text-5xl font-black mt-4">
                Simple, flat pricing.
              </h2>
              <p className="text-zinc-500 mt-4">One subscription. All AI models. Unlimited generations.</p>
            </div>

            <div className="max-w-md mx-auto w-full">
              <div className="bg-black text-white rounded-3xl p-8 sm:p-10">
                <div className="stack" style={{ '--space': 'var(--s2)' } as React.CSSProperties}>
                  <div>
                    <span className="text-zinc-400 text-sm">Pro Plan</span>
                    <div className="cluster items-baseline" style={{ '--space': 'var(--s-2)' } as React.CSSProperties}>
                      <span className="font-display text-5xl font-black">$49</span>
                      <span className="text-zinc-500">/month</span>
                    </div>
                  </div>

                  <div className="h-px bg-white/10" />

                  <ul className="stack" style={{ '--space': 'var(--s0)' } as React.CSSProperties}>
                    {[
                      'Unlimited AI generations',
                      'All 4 AI models',
                      'Domain availability (500+ TLDs)',
                      'Social media handle checks',
                      'Trademark screening',
                      'Business registry search',
                      'Export & share results',
                      'Priority support',
                    ].map((item) => (
                      <li key={item} className="cluster" style={{ '--space': 'var(--s-1)' } as React.CSSProperties}>
                        <span className="text-green-400">✓</span>
                        <span className="text-zinc-300">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <button className="w-full py-4 bg-white text-black rounded-full font-bold hover:bg-zinc-200 transition-colors">
                    Start 14-Day Free Trial
                  </button>
                  <p className="text-center text-zinc-500 text-sm">No credit card required</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-black text-white">
        <div className="container-intrinsic text-center">
          <div className="stack items-center" style={{ '--space': 'var(--s2)' } as React.CSSProperties}>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black">
              Ready to find your<br/>perfect brand?
            </h2>
            <button className="group px-8 py-4 bg-white text-black rounded-full font-bold text-lg inline-flex items-center gap-3 hover:gap-5 transition-all duration-300">
              Get Started Free
              <span className="text-2xl">→</span>
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-zinc-900 text-white">
        <div className="container-intrinsic">
          <div className="switcher" style={{ '--threshold': '40rem' } as React.CSSProperties}>
            <div>
              <span className="font-display text-xl font-black">
                BRAND<span className="text-zinc-500">FORGE</span>
              </span>
              <p className="text-zinc-500 mt-2 text-sm">AI-powered brand discovery and monitoring.</p>
            </div>
            <div className="text-right">
              <p className="text-zinc-500 text-sm">© 2026 Brand1Plus AI. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
