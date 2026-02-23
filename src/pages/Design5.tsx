import { useState, useEffect, useRef } from "react";

/**
 * Design 5: "Prism Dimension"
 *
 * Concept: A bold, geometric design with 3D card effects, isometric elements,
 * striking color blocks, and playful asymmetry. Features a vibrant Memphis-style
 * aesthetic mixed with modern minimalism and interactive 3D transforms.
 */

const aiModels = [
  { name: "Gemini 3 Flash", letter: "G", bg: "#3b82f6", angle: -5 },
  { name: "Claude Opus 4.5", letter: "C", bg: "#f97316", angle: 3 },
  { name: "GPT-OSS", letter: "O", bg: "#22c55e", angle: -2 },
  { name: "Kimi 2.5", letter: "K", bg: "#a855f7", angle: 4 },
];

const features = [
  { title: "Domain Check", count: "500+", unit: "TLDs", color: "#3b82f6" },
  { title: "Social Scan", count: "15", unit: "Platforms", color: "#f97316" },
  { title: "Trademark", count: "195", unit: "Countries", color: "#22c55e" },
  { title: "Registries", count: "180+", unit: "Regions", color: "#a855f7" },
];

export default function Design5() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [generatedName, setGeneratedName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        setMousePos({
          x: (e.clientX - rect.left - rect.width / 2) / 50,
          y: (e.clientY - rect.top - rect.height / 2) / 50,
        });
      }
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const handleGenerate = () => {
    setIsLoading(true);
    setGeneratedName("");
    setTimeout(() => {
      const names = [
        "Axiom",
        "Prysm",
        "Cubix",
        "Vecto",
        "Polyform",
        "Tetrix",
        "Helion",
        "Vantage",
      ];
      setGeneratedName(names[Math.floor(Math.random() * names.length)]);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#f5f5f0] text-[#1a1a1a] overflow-hidden">
      {/* Geometric background elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {/* Large shapes */}
        <div
          className="absolute top-10 right-10 w-64 h-64 bg-blue-500 opacity-10"
          style={{ transform: "rotate(15deg)" }}
        />
        <div className="absolute bottom-20 left-20 w-48 h-48 rounded-full bg-orange-500 opacity-10" />
        <div
          className="absolute top-1/2 right-1/4 w-32 h-32 bg-green-500 opacity-10"
          style={{ transform: "rotate(-12deg)" }}
        />
        <div
          className="absolute bottom-1/3 left-1/3 w-40 h-40 bg-purple-500 opacity-10 rounded-3xl"
          style={{ transform: "rotate(8deg)" }}
        />

        {/* Grid pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]">
          <defs>
            <pattern
              id="grid5"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="#000"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid5)" />
        </svg>
      </div>

      {/* Navigation */}
      <nav className="relative z-40 container-intrinsic py-6">
        <div
          className="cluster"
          style={{ "--justify": "space-between" } as React.CSSProperties}
        >
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 bg-black flex items-center justify-center text-white font-bold text-xl">
                B
              </div>
              <div
                className="absolute -top-1 -right-1 w-4 h-4 bg-blue-500"
                style={{ transform: "rotate(15deg)" }}
              />
            </div>
            <span className="font-display text-xl font-black tracking-tight">
              Brand1Plus
            </span>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <a
              href="#how"
              className="font-semibold text-gray-600 hover:text-black transition-colors relative group"
            >
              How
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 group-hover:w-full transition-all" />
            </a>
            <a
              href="#models"
              className="font-semibold text-gray-600 hover:text-black transition-colors relative group"
            >
              Models
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-500 group-hover:w-full transition-all" />
            </a>
            <a
              href="#pricing"
              className="font-semibold text-gray-600 hover:text-black transition-colors relative group"
            >
              Pricing
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-500 group-hover:w-full transition-all" />
            </a>
            <button className="relative px-6 py-3 bg-black text-white font-bold hover:-translate-y-0.5 hover:shadow-lg transition-all">
              Get Started
              <div
                className="absolute -top-1 -right-1 w-full h-full bg-blue-500 -z-10"
                style={{ transform: "rotate(2deg)" }}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative z-10 min-h-[90vh] flex items-center py-20"
      >
        <div className="container-intrinsic">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left content */}
            <div
              className="stack"
              style={{ "--space": "var(--s2)" } as React.CSSProperties}
            >
              {/* Animated badge */}
              <div className="inline-flex items-center gap-2 w-fit">
                <div className="flex">
                  {aiModels.map((model, idx) => (
                    <div
                      key={model.letter}
                      className="w-8 h-8 flex items-center justify-center text-white font-bold text-sm -ml-2 first:ml-0 border-2 border-[#f5f5f0]"
                      style={{
                        background: model.bg,
                        transform: `rotate(${model.angle}deg)`,
                        zIndex: 4 - idx,
                      }}
                    >
                      {model.letter}
                    </div>
                  ))}
                </div>
                <span className="text-sm font-bold text-gray-600">
                  4 AI MODELS
                </span>
              </div>

              {/* Headline */}
              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black leading-[0.9] tracking-tight">
                <span className="block">BUILD</span>
                <span className="block relative inline-block">
                  <span className="relative z-10">BOLD</span>
                  <span className="absolute -inset-1 bg-blue-500 -rotate-1 -z-10" />
                </span>
                <span className="block text-gray-400">BRANDS</span>
              </h1>

              <p className="text-xl text-gray-600 max-w-md leading-relaxed">
                Generate unique brand names with AI. Verify availability across
                domains, social, and trademarks instantly.
              </p>

              {/* CTA buttons */}
              <div
                className="cluster"
                style={{ "--space": "var(--s1)" } as React.CSSProperties}
              >
                <button
                  onClick={handleGenerate}
                  disabled={isLoading}
                  className="relative px-8 py-4 bg-black text-white font-bold text-lg hover:-translate-y-1 hover:shadow-xl transition-all disabled:opacity-70"
                >
                  {isLoading ? "Generating..." : "Generate Now →"}
                  <div className="absolute -bottom-1 -right-1 w-full h-full bg-green-500 -z-10" />
                </button>
                <button className="px-8 py-4 font-bold text-lg border-2 border-black hover:bg-black hover:text-white transition-colors">
                  See Demo
                </button>
              </div>

              {/* Generated result */}
              {generatedName && (
                <div className="relative inline-block animate-scale-in">
                  <div className="px-6 py-4 bg-white border-2 border-black shadow-[4px_4px_0_#000]">
                    <p className="text-sm text-gray-500 font-medium">
                      Your brand:
                    </p>
                    <p className="text-3xl font-display font-black">
                      {generatedName}
                    </p>
                    <div className="flex gap-2 mt-2">
                      <span className="px-2 py-0.5 bg-green-100 text-green-800 text-xs font-bold">
                        .com ✓
                      </span>
                      <span className="px-2 py-0.5 bg-green-100 text-green-800 text-xs font-bold">
                        @twitter ✓
                      </span>
                      <span className="px-2 py-0.5 bg-yellow-100 text-yellow-800 text-xs font-bold">
                        TM:check
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right 3D cards */}
            <div
              className="relative h-[500px]"
              style={{ perspective: "1000px" }}
            >
              {aiModels.map((model, idx) => (
                <div
                  key={model.name}
                  className="absolute w-64 h-80 cursor-pointer transition-all duration-500"
                  style={{
                    left: `${idx * 15}%`,
                    top: `${idx * 8}%`,
                    zIndex: hoveredCard === idx ? 10 : 4 - idx,
                    transform: `
                      rotateY(${mousePos.x + model.angle}deg) 
                      rotateX(${-mousePos.y}deg)
                      translateZ(${hoveredCard === idx ? 50 : 0}px)
                      rotate(${model.angle}deg)
                    `,
                  }}
                  onMouseEnter={() => setHoveredCard(idx)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <div
                    className="w-full h-full p-6 border-2 border-black shadow-[6px_6px_0_#000] transition-all duration-300"
                    style={{ background: model.bg }}
                  >
                    <div className="h-full flex flex-col justify-between text-white">
                      <div>
                        <span className="text-6xl font-display font-black">
                          {model.letter}
                        </span>
                      </div>
                      <div>
                        <p className="font-bold text-lg">{model.name}</p>
                        <p className="text-white/70 text-sm">AI Model</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 py-16 border-y-2 border-black bg-white">
        <div className="container-intrinsic">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="relative p-6 border-2 border-black bg-white hover:-translate-y-1 transition-transform cursor-default"
              >
                <div
                  className="absolute -top-2 -left-2 w-8 h-8"
                  style={{ background: feature.color }}
                />
                <p className="font-display text-5xl font-black">
                  {feature.count}
                </p>
                <p className="text-sm text-gray-500 font-medium">
                  {feature.unit}
                </p>
                <p className="font-bold mt-2">{feature.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="how" className="relative z-10 py-24">
        <div className="container-intrinsic">
          <div
            className="stack"
            style={{ "--space": "var(--s4)" } as React.CSSProperties}
          >
            <div className="max-w-2xl">
              <span className="text-sm font-bold text-blue-600 tracking-wider">
                PROCESS
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-black mt-4 leading-tight">
                THREE STEPS
                <br />
                <span className="text-gray-400">TO YOUR BRAND</span>
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  num: "01",
                  title: "DESCRIBE",
                  desc: "Tell us about your vision, industry, and values.",
                  color: "#3b82f6",
                },
                {
                  num: "02",
                  title: "GENERATE",
                  desc: "Four AI models create unique brand suggestions.",
                  color: "#f97316",
                },
                {
                  num: "03",
                  title: "VERIFY",
                  desc: "Instant availability checks across all channels.",
                  color: "#22c55e",
                },
              ].map((step) => (
                <div key={step.num} className="group">
                  <div className="relative">
                    <div
                      className="w-20 h-20 flex items-center justify-center text-white font-display text-2xl font-black border-2 border-black shadow-[4px_4px_0_#000] group-hover:-translate-y-1 group-hover:shadow-[6px_6px_0_#000] transition-all"
                      style={{ background: step.color }}
                    >
                      {step.num}
                    </div>
                  </div>
                  <h3 className="font-display text-2xl font-black mt-6">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 mt-2">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AI Models Section */}
      <section id="models" className="relative z-10 py-24 bg-black text-white">
        <div className="container-intrinsic">
          <div
            className="stack"
            style={{ "--space": "var(--s4)" } as React.CSSProperties}
          >
            <div
              className="switcher"
              style={{ "--threshold": "40rem" } as React.CSSProperties}
            >
              <div>
                <span className="text-sm font-bold text-blue-400 tracking-wider">
                  AI MODELS
                </span>
                <h2 className="font-display text-4xl sm:text-5xl font-black mt-4 leading-tight">
                  FOUR MINDS
                  <br />
                  <span className="text-gray-500">ONE GOAL</span>
                </h2>
              </div>
              <p className="text-gray-400 text-lg max-w-md">
                Each model brings unique creative perspectives. Together, they
                cover every angle of brand naming.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {aiModels.map((model) => (
                <div
                  key={model.name}
                  className="group relative p-6 border-2 border-white/20 hover:border-white transition-colors"
                >
                  <div
                    className="w-16 h-16 flex items-center justify-center text-white font-display text-3xl font-black mb-4"
                    style={{
                      background: model.bg,
                      transform: `rotate(${model.angle}deg)`,
                    }}
                  >
                    {model.letter}
                  </div>
                  <h3 className="font-bold text-lg">{model.name}</h3>
                  <p className="text-gray-500 text-sm mt-1">
                    Creative AI Engine
                  </p>

                  {/* Decorative corner */}
                  <div
                    className="absolute bottom-0 right-0 w-12 h-12 opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ background: model.bg }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="relative z-10 py-24">
        <div className="container-intrinsic">
          <div
            className="stack"
            style={{ "--space": "var(--s4)" } as React.CSSProperties}
          >
            <div className="text-center">
              <span className="text-sm font-bold text-purple-600 tracking-wider">
                PRICING
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-black mt-4">
                ONE PRICE.
                <br />
                <span className="text-gray-400">ALL POWER.</span>
              </h2>
            </div>

            <div className="max-w-md mx-auto w-full">
              <div className="relative">
                {/* Background decoration */}
                <div
                  className="absolute -top-4 -right-4 w-full h-full bg-purple-500 -z-20"
                  style={{ transform: "rotate(2deg)" }}
                />
                <div
                  className="absolute -top-2 -right-2 w-full h-full bg-blue-500 -z-10"
                  style={{ transform: "rotate(1deg)" }}
                />

                {/* Main card */}
                <div className="bg-white p-8 sm:p-10 border-2 border-black">
                  <div
                    className="stack"
                    style={{ "--space": "var(--s2)" } as React.CSSProperties}
                  >
                    <div className="text-center">
                      <span className="text-sm font-bold text-gray-500">
                        PRO PLAN
                      </span>
                      <div className="mt-2 flex items-baseline justify-center gap-1">
                        <span className="font-display text-6xl font-black">
                          $49
                        </span>
                        <span className="text-gray-500 font-medium">/mo</span>
                      </div>
                    </div>

                    <div className="h-0.5 bg-black" />

                    <ul
                      className="stack"
                      style={{ "--space": "var(--s0)" } as React.CSSProperties}
                    >
                      {[
                        "Unlimited generations",
                        "All 4 AI models",
                        "500+ domain TLDs",
                        "15 social platforms",
                        "195 trademark countries",
                        "Business registries",
                        "Export reports",
                        "Priority support",
                      ].map((item, idx) => (
                        <li key={item} className="flex items-center gap-3">
                          <div
                            className="w-2 h-2"
                            style={{ background: aiModels[idx % 4].bg }}
                          />
                          <span className="font-medium">{item}</span>
                        </li>
                      ))}
                    </ul>

                    <button className="relative w-full py-4 bg-black text-white font-bold text-lg hover:-translate-y-0.5 transition-all">
                      START 14-DAY FREE TRIAL
                      <div className="absolute -bottom-1 -right-1 w-full h-full bg-green-500 -z-10" />
                    </button>
                    <p className="text-center text-sm text-gray-500">
                      No credit card required
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-24 bg-black text-white">
        <div className="container-intrinsic text-center">
          <div
            className="stack items-center"
            style={{ "--space": "var(--s2)" } as React.CSSProperties}
          >
            <div className="flex">
              {aiModels.map((model, idx) => (
                <div
                  key={model.letter}
                  className="w-16 h-16 flex items-center justify-center text-white font-display text-3xl font-black -ml-4 first:ml-0 border-4 border-black"
                  style={{
                    background: model.bg,
                    transform: `rotate(${model.angle}deg)`,
                    zIndex: 4 - idx,
                  }}
                >
                  {model.letter}
                </div>
              ))}
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black">
              READY TO BUILD
              <br />
              YOUR BRAND?
            </h2>
            <button className="relative px-10 py-5 bg-white text-black font-bold text-xl hover:-translate-y-1 transition-all">
              GET STARTED FREE →
              <div
                className="absolute -bottom-2 -right-2 w-full h-full bg-blue-500 -z-10"
                style={{ transform: "rotate(1deg)" }}
              />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-12 border-t-2 border-black">
        <div className="container-intrinsic">
          <div
            className="cluster"
            style={{ "--justify": "space-between" } as React.CSSProperties}
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-black flex items-center justify-center text-white font-bold">
                B
              </div>
              <span className="font-display font-black">Brand1Plus</span>
            </div>
            <p className="text-sm text-gray-500">
              © 2026 Brand1Plus AI. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
