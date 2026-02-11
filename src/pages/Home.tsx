import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { tools, categories } from '../data/tools'
import { ArrowRight, Sparkles, Zap, Shield } from 'lucide-react'

export default function Home() {
  return (
    <>
      <Helmet>
        <title>LarchSignal - Free AI & Machine Learning Tools</title>
        <meta name="description" content="25+ free AI tools, prompt builders, ML calculators, and guides. Token counters, LLM cost calculators, confusion matrix tools, and more." />
      </Helmet>

      {/* Hero */}
      <section className="hero-gradient py-20 md:py-32 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-purple-deep/30 border border-purple-deep/50 rounded-full px-4 py-1.5 text-sm text-purple-lighter mb-6">
            <Sparkles className="w-4 h-4" /> 25+ Free AI & ML Tools
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            AI Tools & ML Calculators<br/>
            <span className="gradient-text">Built for Developers</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-text max-w-2xl mx-auto mb-8">
            Prompt builders, token counters, cost calculators, and machine learning tools — all free, fast, and running in your browser.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/tools/ai-prompt-builder" className="bg-gradient-to-r from-purple-deep to-cyan-electric text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity flex items-center gap-2">
              Try Prompt Builder <ArrowRight className="w-4 h-4" />
            </Link>
            <a href="#tools" className="border border-dark-border text-white px-6 py-3 rounded-lg font-semibold hover:border-cyan-electric transition-colors">
              Browse All Tools
            </a>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            { icon: Zap, title: '100% Client-Side', desc: 'All tools run in your browser. No data leaves your machine.' },
            { icon: Shield, title: 'Privacy First', desc: 'No tracking, no cookies, no accounts required.' },
            { icon: Sparkles, title: 'Always Free', desc: 'No paywalls, no rate limits. Open tools for everyone.' },
          ].map((f,i) => (
            <div key={i} className="text-center p-6">
              <div className="w-12 h-12 bg-purple-deep/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <f.icon className="w-6 h-6 text-purple-deep" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-gray-600 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tools Grid */}
      <section id="tools" className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">All Tools</h2>
          {categories.map(cat => (
            <div key={cat} className="mb-12">
              <h3 className="text-xl font-semibold mb-6 text-purple-deep">{cat}</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {tools.filter(t => t.category === cat).map(tool => (
                  <Link key={tool.slug} to={`/tools/${tool.slug}`}
                    className="tool-card bg-white border border-gray-200 rounded-xl p-5 transition-all duration-300 hover:border-cyan-electric group">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-purple-deep/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-cyan-electric/10 transition-colors">
                        <tool.icon className="w-5 h-5 text-purple-deep group-hover:text-cyan-electric transition-colors" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm mb-1">{tool.name}</h4>
                        <p className="text-gray-500 text-xs leading-relaxed">{tool.description}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-dark-bg py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to accelerate your AI workflow?</h2>
          <p className="text-gray-text mb-8">Bookmark LarchSignal and come back whenever you need a quick AI calculation or prompt template.</p>
          <Link to="/tools/token-counter" className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-deep to-cyan-electric text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90">
            Start with Token Counter <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  )
}
