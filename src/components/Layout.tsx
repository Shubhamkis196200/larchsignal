import { useState } from 'react'
import { Outlet, Link, useNavigate } from 'react-router-dom'
import { Search, Menu, X, Brain, Github, Twitter, Linkedin, Mail, ChevronRight } from 'lucide-react'

function Header() {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const nav = useNavigate()
  const submit = (e: React.FormEvent) => { e.preventDefault(); if (q.trim()) nav(`/search?q=${encodeURIComponent(q.trim())}`); }
  return (
    <header className="bg-dark-bg border-b border-dark-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <Brain className="w-8 h-8 text-cyan-electric" />
          <span className="text-xl font-bold font-[family-name:var(--font-heading)] text-white">Larch<span className="text-cyan-electric">Signal</span></span>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          <Link to="/" className="text-gray-text hover:text-white text-sm transition-colors">Home</Link>
          <Link to="/blog" className="text-gray-text hover:text-white text-sm transition-colors">Blog</Link>
          <Link to="/about" className="text-gray-text hover:text-white text-sm transition-colors">About</Link>
          <form onSubmit={submit} className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-text" />
            <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search tools..." className="bg-dark-card border border-dark-border rounded-lg pl-9 pr-3 py-1.5 text-sm text-white placeholder-gray-text focus:outline-none focus:border-cyan-electric w-48" />
          </form>
        </nav>
        <button className="md:hidden text-white" onClick={()=>setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      </div>
      {open && (
        <div className="md:hidden bg-dark-bg border-t border-dark-border px-4 py-4 space-y-3">
          <Link to="/" onClick={()=>setOpen(false)} className="block text-gray-text hover:text-white">Home</Link>
          <Link to="/blog" onClick={()=>setOpen(false)} className="block text-gray-text hover:text-white">Blog</Link>
          <Link to="/about" onClick={()=>setOpen(false)} className="block text-gray-text hover:text-white">About</Link>
          <form onSubmit={submit}>
            <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search tools..." className="bg-dark-card border border-dark-border rounded-lg px-3 py-2 text-sm text-white w-full" />
          </form>
        </div>
      )}
    </header>
  )
}

function Footer() {
  return (
    <footer className="bg-dark-bg border-t border-dark-border mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Brain className="w-6 h-6 text-cyan-electric" />
            <span className="text-lg font-bold text-white font-[family-name:var(--font-heading)]">Larch<span className="text-cyan-electric">Signal</span></span>
          </div>
          <p className="text-gray-text text-sm">Free AI & ML tools, calculators, and guides for developers, data scientists, and AI enthusiasts.</p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Popular Tools</h4>
          <div className="space-y-2">
            {['ai-prompt-builder','token-counter','llm-cost-calculator','confusion-matrix-calculator'].map(s=>(
              <Link key={s} to={`/tools/${s}`} className="block text-gray-text hover:text-cyan-electric text-sm transition-colors">{s.split('-').map(w=>w[0].toUpperCase()+w.slice(1)).join(' ')}</Link>
            ))}
          </div>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Resources</h4>
          <div className="space-y-2">
            <Link to="/blog" className="block text-gray-text hover:text-cyan-electric text-sm">Blog</Link>
            <Link to="/about" className="block text-gray-text hover:text-cyan-electric text-sm">About</Link>
            <Link to="/tools/ai-glossary" className="block text-gray-text hover:text-cyan-electric text-sm">AI Glossary</Link>
          </div>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Connect</h4>
          <div className="flex gap-3">
            <a href="#" className="text-gray-text hover:text-cyan-electric"><Github className="w-5 h-5"/></a>
            <a href="#" className="text-gray-text hover:text-cyan-electric"><Twitter className="w-5 h-5"/></a>
            <a href="#" className="text-gray-text hover:text-cyan-electric"><Linkedin className="w-5 h-5"/></a>
            <a href="#" className="text-gray-text hover:text-cyan-electric"><Mail className="w-5 h-5"/></a>
          </div>
        </div>
      </div>
      <div className="border-t border-dark-border py-4 text-center text-gray-text text-sm">© {new Date().getFullYear()} LarchSignal. All rights reserved.</div>
    </footer>
  )
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav className="flex items-center gap-1 text-sm text-gray-text mb-6">
      <Link to="/" className="hover:text-cyan-electric">Home</Link>
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1">
          <ChevronRight className="w-3 h-3" />
          {item.href ? <Link to={item.href} className="hover:text-cyan-electric">{item.label}</Link> : <span className="text-white">{item.label}</span>}
        </span>
      ))}
    </nav>
  )
}

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
