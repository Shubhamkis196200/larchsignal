import { Helmet } from 'react-helmet-async'
import { Brain, Zap, Shield, Code, BookOpen, Users } from 'lucide-react'

export default function About() {
  return (
    <>
      <Helmet>
        <title>About LarchSignal | Free AI & ML Tools</title>
        <meta name="description" content="LarchSignal provides free, privacy-first AI and machine learning tools for developers, data scientists, and AI enthusiasts." />
      </Helmet>

      <div className="bg-dark-bg py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Brain className="w-16 h-16 text-cyan-electric mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">About LarchSignal</h1>
          <p className="text-xl text-gray-text">Free AI & ML tools for everyone. No tracking, no paywalls, no BS.</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="prose prose-lg max-w-none">
          <h2>Our Mission</h2>
          <p className="text-gray-700 leading-relaxed">
            LarchSignal exists to democratize access to AI and machine learning tools. We believe powerful AI utilities shouldn't be locked behind paywalls or compromise your privacy. Every tool runs entirely in your browser—no data ever leaves your machine.
          </p>

          <h2>Why We Built This</h2>
          <p className="text-gray-700 leading-relaxed">
            As AI practitioners, we found ourselves constantly needing quick calculations, prompt templates, and reference materials. Commercial tools were either too expensive, tracked everything we did, or required signing up for yet another service. We built LarchSignal to be the resource we wished existed.
          </p>

          <div className="grid md:grid-cols-2 gap-6 my-8 not-prose">
            {[
              { icon: Zap, title: '100% Client-Side', desc: 'Every tool runs in your browser. Zero server processing. Your data never leaves your device.' },
              { icon: Shield, title: 'Privacy First', desc: 'No cookies, no tracking, no analytics. We genuinely don\'t know who you are or what you\'re working on.' },
              { icon: Code, title: 'Open & Free', desc: 'All tools are free forever. No rate limits, no premium tiers, no bait-and-switch.' },
              { icon: BookOpen, title: 'Educational', desc: 'In-depth guides and blog posts to help you understand AI, not just use it.' },
              { icon: Users, title: 'Community Driven', desc: 'Built by AI practitioners for AI practitioners. Feedback always welcome.' },
              { icon: Brain, title: 'Practical Focus', desc: 'Real tools you\'ll actually use, not gimmicks or demos.' },
            ].map(item => (
              <div key={item.title} className="bg-white border border-gray-200 rounded-lg p-6">
                <item.icon className="w-8 h-8 text-purple-deep mb-3" />
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>

          <h2>What We Offer</h2>
          <ul className="text-gray-700">
            <li><strong>25 AI/ML Tools</strong>: From prompt builders to confusion matrix calculators</li>
            <li><strong>Educational Content</strong>: In-depth guides on transformers, evaluation metrics, MLOps, and ethics</li>
            <li><strong>Prompt Templates</strong>: 50+ battle-tested templates for LLMs</li>
            <li><strong>AI Glossary</strong>: 140+ terms explained clearly</li>
            <li><strong>Career Resources</strong>: Explore AI/ML career paths and learning roadmaps</li>
          </ul>

          <h2>Our Values</h2>
          <h3>Privacy is non-negotiable</h3>
          <p className="text-gray-700">
            We don't collect any personal data. Ever. No email sign-ups, no cookies, no session tracking. We can't sell your data because we don't have it.
          </p>

          <h3>Free means free</h3>
          <p className="text-gray-700">
            No "freemium" tricks. No rate limits. No features locked behind paywalls. If it's on this site, it's free for everyone, forever.
          </p>

          <h3>Education over monetization</h3>
          <p className="text-gray-700">
            Our blog posts are comprehensive, not link bait. Our tools are useful, not engagement traps. We'd rather help you learn than farm your clicks.
          </p>

          <h3>Quality over quantity</h3>
          <p className="text-gray-700">
            We build tools we'd actually use. Each tool is thoughtfully designed, tested, and documented. No bloat, no filler.
          </p>

          <h2>The Tech Stack</h2>
          <p className="text-gray-700">
            LarchSignal is built with React, TypeScript, and modern web technologies. Everything runs client-side using Web APIs. No servers, no databases, no backend at all for the tools themselves. Just fast, efficient JavaScript in your browser.
          </p>

          <h2>Who We Are</h2>
          <p className="text-gray-700">
            We're a small team of ML engineers, data scientists, and AI researchers who spend our days building production AI systems. LarchSignal is our way of giving back to the community that taught us so much.
          </p>

          <h2>Get In Touch</h2>
          <p className="text-gray-700">
            Found a bug? Have a feature request? Want to contribute? We'd love to hear from you. LarchSignal is a living project that improves based on user feedback.
          </p>

          <div className="bg-purple-deep/5 border border-purple-deep/20 rounded-lg p-6 my-8 not-prose">
            <h3 className="font-semibold text-lg mb-2">Future Plans</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• More ML tools (model explainability, AutoML helpers)</li>
              <li>• Interactive tutorials and courses</li>
              <li>• API for developers (still privacy-first)</li>
              <li>• Mobile-optimized versions</li>
              <li>• Community-contributed tools</li>
            </ul>
          </div>

          <h2>Supporting LarchSignal</h2>
          <p className="text-gray-700">
            LarchSignal is free and will always be free. If you find it useful, the best way to support us is to share it with colleagues, star us on GitHub, and provide feedback. Word of mouth is how projects like this grow.
          </p>

          <h2>License & Usage</h2>
          <p className="text-gray-700">
            Feel free to use any of our tools for personal or commercial projects. If you build something cool with LarchSignal, we'd love to hear about it!
          </p>
        </div>
      </div>
    </>
  )
}
