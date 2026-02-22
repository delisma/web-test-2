import { useState, useEffect, useRef } from 'react'

/**
 * Design 4: "Morphic Garden"
 * 
 * Concept: An organic, nature-inspired design with flowing curves,
 * soft gradients resembling aurora borealis, botanical illustrations,
 * and calming earthy tones with pops of vivid color. Features smooth
 * blob shapes and gentle animations.
 */

const aiModels = [
  { name: 'Gemini 3 Flash', emoji: '💎', tagline: 'Crystal-clear speed', color: '#60a5fa' },
  { name: 'Claude Opus 4.5', emoji: '🌸', tagline: 'Thoughtful depth', color: '#f472b6' },
  { name: 'GPT-OSS', emoji: '🌿', tagline: 'Open innovation', color: '#4ade80' },
  { name: 'Kimi 2.5', emoji: '🌙', tagline: 'Global insight', color: '#c084fc' },
]

const verificationTypes = [
  { icon: '🌐', title: 'Domain Garden', desc: 'Explore 500+ domain extensions', stat: '500+ TLDs' },
  { icon: '🦋', title: 'Social Meadow', desc: 'Find your handle across platforms', stat: '15 Platforms' },
  { icon: '🛡️', title: 'Trademark Grove', desc: 'Global protection verification', stat: '195 Countries' },
  { icon: '🏛️', title: 'Registry Forest', desc: 'Business name availability', stat: '180+ Regions' },
]

export default function Design4() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [activeFeature, setActiveFeature] = useState(0)
  const [inputValue, setInputValue] = useState('')
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [isVisible, setIsVisible] = useState(false)
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress((window.scrollY / totalHeight) * 100)
    }
    window.addEventListener('scroll', handleScroll)

    const featureInterval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % 4)
    }, 4000)

    setIsVisible(true)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      clearInterval(featureInterval)
    }
  }, [])

  const handleExplore = () => {
    const names = ['Lumina', 'Verdant', 'Crystalline', 'Blossom', 'Aurora', 'Serenity', 'Evergreen', 'Cascade']
    setSuggestions(names.sort(() => Math.random() - 0.5).slice(0, 4))
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#fefef5] via-[#f0fdf4] to-[#fdf4ff] text-[#1a1a2e] overflow-hidden">
      {/* Progress bar */}
      <div 
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-emerald-400 via-violet-400 to-rose-400 z-50 transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Animated background shapes */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {/* Large blob 1 */}
        <div 
          className="absolute -top-1/4 -right-1/4 w-[60vw] h-[60vw] opacity-30 animate-float"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(167, 243, 208, 0.5) 0%, rgba(196, 181, 253, 0.3) 40%, transparent 70%)',
            borderRadius: '60% 40% 70% 30% / 40% 50% 50% 60%',
          }}
        />
        {/* Large blob 2 */}
        <div 
          className="absolute -bottom-1/4 -left-1/4 w-[50vw] h-[50vw] opacity-30 animate-float"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(251, 207, 232, 0.5) 0%, rgba(167, 243, 208, 0.3) 40%, transparent 70%)',
            borderRadius: '40% 60% 30% 70% / 60% 40% 60% 40%',
            animationDelay: '-3s',
          }}
        />
        {/* Floating leaves */}
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute text-4xl animate-float opacity-20"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 30}%`,
              animationDelay: `${i * -1}s`,
              animationDuration: `${8 + i * 2}s`,
            }}
          >
            🍃
          </div>
        ))}
      </div>

      {/* Navigation */}
      <nav className="relative z-40 container-intrinsic py-6">
        <div className="cluster" style={{ '--justify': 'space-between' } as React.CSSProperties}>
          <div className="cluster" style={{ '--space': 'var(--s-2)' } as React.CSSProperties}>
            <span className="text-3xl">🌱</span>
            <span className="font-display text-xl font-bold bg-gradient-to-r from-emerald-600 to-violet-600 text-transparent bg-clip-text">
              Brand1Plus
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#how" className="text-gray-600 hover:text-emerald-600 transition-colors font-medium">How it Works</a>
            <a href="#models" className="text-gray-600 hover:text-emerald-600 transition-colors font-medium">AI Models</a>
            <a href="#verify" className="text-gray-600 hover:text-emerald-600 transition-colors font-medium">Verification</a>
            <a href="#pricing" className="text-gray-600 hover:text-emerald-600 transition-colors font-medium">Pricing</a>
            <button className="px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-violet-500 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-emerald-500/30 transition-all duration-300 hover:-translate-y-0.5">
              Begin Journey ✨
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section ref={heroRef} className="relative z-10 min-h-[90vh] flex items-center py-20">
        <div className="container-intrinsic">
          <div 
            className={`stack items-center text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            style={{ '--space': 'var(--s2)' } as React.CSSProperties}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm border border-gray-100">
              <span className="flex gap-1">
                {aiModels.map((m) => (
                  <span key={m.emoji} className="text-lg">{m.emoji}</span>
                ))}
              </span>
              <span className="text-sm font-medium text-gray-600">4 AI models in harmony</span>
            </div>

            {/* Headline */}
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.1] text-balance">
              <span className="block">Let Your Brand</span>
              <span className="block bg-gradient-to-r from-emerald-500 via-violet-500 to-rose-500 text-transparent bg-clip-text">
                Blossom
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl text-balance leading-relaxed">
              Nurture your perfect brand name with the combined wisdom of four AI minds. Watch it grow as we verify every digital touchpoint.
            </p>

            {/* Input section */}
            <div className="w-full max-w-2xl">
              <div className="relative bg-white rounded-2xl shadow-xl shadow-gray-200/50 p-2 border border-gray-100">
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Describe your brand's essence..."
                    className="flex-1 px-5 py-4 rounded-xl bg-gray-50 border-0 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-gray-800 placeholder-gray-400"
                  />
                  <button 
                    onClick={handleExplore}
                    className="px-8 py-4 bg-gradient-to-r from-emerald-500 via-teal-500 to-violet-500 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-emerald-500/30 transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <span>Cultivate</span>
                    <span className="text-xl">🌸</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Suggestions */}
            {suggestions.length > 0 && (
              <div className="flex flex-wrap justify-center gap-3 animate-fade-in">
                {suggestions.map((name, idx) => (
                  <div 
                    key={name}
                    className="px-4 py-2 bg-white rounded-full shadow-sm border border-gray-100 font-medium text-gray-700 hover:shadow-md hover:border-emerald-200 transition-all cursor-pointer"
                    style={{ animationDelay: `${idx * 100}ms` }}
                  >
                    {aiModels[idx].emoji} {name}
                  </div>
                ))}
              </div>
            )}

            {/* Trust indicators */}
            <div className="cluster justify-center pt-8" style={{ '--space': 'var(--s2)' } as React.CSSProperties}>
              {[
                { value: '12,000+', label: 'Brands Grown' },
                { value: '4.9★', label: 'Gardener Rating' },
                { value: '< 30s', label: 'Time to Bloom' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="how" className="relative z-10 py-24">
        <div className="container-intrinsic">
          <div className="stack" style={{ '--space': 'var(--s4)' } as React.CSSProperties}>
            <div className="text-center">
              <span className="text-sm font-semibold text-emerald-600 tracking-wide uppercase">The Journey</span>
              <h2 className="font-display text-4xl sm:text-5xl font-bold mt-4">
                From Seed to <span className="text-violet-600">Symphony</span>
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { num: '01', title: 'Plant Your Vision', desc: 'Share your brand story, values, and aspirations. Every detail helps our AI garden flourish.', icon: '🌱' },
                { num: '02', title: 'Watch It Grow', desc: 'Four AI minds cultivate unique name suggestions, each bringing their own creative perspective.', icon: '🌿' },
                { num: '03', title: 'Harvest & Verify', desc: 'Pick your favorite and instantly verify availability across the entire digital landscape.', icon: '🌻' },
              ].map((step) => (
                <div key={step.num} className="relative group">
                  <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:border-emerald-100 transition-all duration-500 h-full">
                    <div className="stack" style={{ '--space': 'var(--s1)' } as React.CSSProperties}>
                      <div className="flex items-center justify-between">
                        <span className="text-5xl group-hover:animate-bounce-subtle">{step.icon}</span>
                        <span className="text-5xl font-display font-bold text-gray-100 group-hover:text-emerald-100 transition-colors">
                          {step.num}
                        </span>
                      </div>
                      <h3 className="font-display text-xl font-bold text-gray-800">{step.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AI Models Section */}
      <section id="models" className="relative z-10 py-24 bg-gradient-to-r from-emerald-50 via-violet-50 to-rose-50">
        <div className="container-intrinsic">
          <div className="stack" style={{ '--space': 'var(--s4)' } as React.CSSProperties}>
            <div className="text-center">
              <span className="text-sm font-semibold text-violet-600 tracking-wide uppercase">The Gardeners</span>
              <h2 className="font-display text-4xl sm:text-5xl font-bold mt-4">
                Four Minds, <span className="text-emerald-600">One Garden</span>
              </h2>
              <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                Each AI brings unique creative perspectives, working together to cultivate the perfect name for your brand.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {aiModels.map((model, idx) => (
                <div 
                  key={model.name}
                  className={`bg-white rounded-3xl p-6 shadow-sm border-2 transition-all duration-500 cursor-pointer ${
                    idx === activeFeature ? 'border-current scale-105 shadow-xl' : 'border-transparent hover:border-gray-200'
                  }`}
                  style={{ '--current-color': model.color } as React.CSSProperties}
                  onClick={() => setActiveFeature(idx)}
                >
                  <div className="stack" style={{ '--space': 'var(--s1)' } as React.CSSProperties}>
                    <span className="text-5xl">{model.emoji}</span>
                    <h3 className="font-display text-lg font-bold text-gray-800">{model.name}</h3>
                    <p className="text-sm text-gray-500">{model.tagline}</p>
                    <div 
                      className="w-full h-1 rounded-full opacity-50"
                      style={{ background: model.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Verification Types */}
      <section id="verify" className="relative z-10 py-24">
        <div className="container-intrinsic">
          <div className="stack" style={{ '--space': 'var(--s4)' } as React.CSSProperties}>
            <div className="text-center">
              <span className="text-sm font-semibold text-rose-600 tracking-wide uppercase">Complete Verification</span>
              <h2 className="font-display text-4xl sm:text-5xl font-bold mt-4">
                Every Garden <span className="text-emerald-600">Needs Protection</span>
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {verificationTypes.map((type) => (
                <div 
                  key={type.title}
                  className="group bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:border-emerald-100 transition-all duration-500"
                >
                  <div className="cluster" style={{ '--justify': 'space-between', '--align': 'flex-start' } as React.CSSProperties}>
                    <div className="stack" style={{ '--space': 'var(--s0)' } as React.CSSProperties}>
                      <span className="text-4xl">{type.icon}</span>
                      <h3 className="font-display text-xl font-bold text-gray-800">{type.title}</h3>
                      <p className="text-gray-600">{type.desc}</p>
                    </div>
                    <span className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-full text-sm font-semibold">
                      {type.stat}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="relative z-10 py-24">
        <div className="container-intrinsic">
          <div className="stack" style={{ '--space': 'var(--s4)' } as React.CSSProperties}>
            <div className="text-center">
              <span className="text-sm font-semibold text-emerald-600 tracking-wide uppercase">Simple Pricing</span>
              <h2 className="font-display text-4xl sm:text-5xl font-bold mt-4">
                One Price, <span className="text-violet-600">Infinite Growth</span>
              </h2>
            </div>

            <div className="max-w-md mx-auto w-full">
              <div className="relative bg-gradient-to-br from-emerald-500 via-teal-500 to-violet-600 rounded-[2rem] p-[2px]">
                <div className="bg-white rounded-[calc(2rem-2px)] p-8 sm:p-10">
                  <div className="stack" style={{ '--space': 'var(--s2)' } as React.CSSProperties}>
                    <div className="text-center">
                      <span className="text-sm text-gray-500">Greenhouse Plan</span>
                      <div className="mt-2 flex items-baseline justify-center gap-1">
                        <span className="text-5xl font-display font-bold text-gray-900">$49</span>
                        <span className="text-gray-500">/month</span>
                      </div>
                    </div>

                    <ul className="stack" style={{ '--space': 'var(--s0)' } as React.CSSProperties}>
                      {[
                        '🌱 Unlimited name generation',
                        '💎 All 4 AI gardeners',
                        '🌐 500+ domain extensions',
                        '🦋 All social platforms',
                        '🛡️ Trademark protection',
                        '🏛️ Business registry search',
                        '📊 Export beautiful reports',
                        '🌟 Priority support',
                      ].map((item) => (
                        <li key={item} className="flex items-center gap-3 text-gray-700">
                          {item}
                        </li>
                      ))}
                    </ul>

                    <button className="w-full py-4 bg-gradient-to-r from-emerald-500 to-violet-500 text-white rounded-2xl font-semibold text-lg hover:shadow-lg hover:shadow-emerald-500/30 transition-all duration-300 hover:-translate-y-0.5">
                      Start Your 14-Day Free Trial 🌸
                    </button>
                    <p className="text-center text-sm text-gray-500">
                      No credit card required • Cancel anytime
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-24 bg-gradient-to-r from-emerald-500 via-teal-500 to-violet-600 text-white">
        <div className="container-intrinsic text-center">
          <div className="stack items-center" style={{ '--space': 'var(--s2)' } as React.CSSProperties}>
            <span className="text-6xl">🌻</span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-balance">
              Ready to grow your perfect brand?
            </h2>
            <button className="px-8 py-4 bg-white text-gray-900 rounded-full font-semibold text-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex items-center gap-2">
              Start Growing Today
              <span className="text-xl">→</span>
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-12 bg-gray-50 border-t border-gray-100">
        <div className="container-intrinsic">
          <div className="cluster" style={{ '--justify': 'space-between' } as React.CSSProperties}>
            <div className="cluster" style={{ '--space': 'var(--s-2)' } as React.CSSProperties}>
              <span className="text-2xl">🌱</span>
              <span className="font-display font-bold bg-gradient-to-r from-emerald-600 to-violet-600 text-transparent bg-clip-text">
                Brand1Plus
              </span>
            </div>
            <p className="text-sm text-gray-500">© 2026 Brand1Plus AI. Cultivating brands with care.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
