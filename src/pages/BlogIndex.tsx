import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { blogPosts } from '../data/blog'
import { Calendar, Clock, User, ArrowRight } from 'lucide-react'

export default function BlogIndex() {
  const categories = Array.from(new Set(blogPosts.map(p => p.category)))

  return (
    <>
      <Helmet>
        <title>AI & Machine Learning Blog | LarchSignal</title>
        <meta name="description" content="In-depth articles, guides, and tutorials on AI, machine learning, prompt engineering, and MLOps." />
      </Helmet>

      <div className="bg-dark-bg py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">AI & ML Blog</h1>
          <p className="text-xl text-gray-text">In-depth guides, tutorials, and insights on artificial intelligence and machine learning</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map(cat => (
            <span key={cat} className="bg-purple-deep/10 text-purple-deep px-4 py-2 rounded-full text-sm font-medium">{cat}</span>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map(post => (
            <Link key={post.slug} to={`/blog/${post.slug}`} className="group">
              <article className="bg-white border border-gray-200 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-purple-deep h-full flex flex-col">
                <div className="bg-gradient-to-br from-purple-deep to-cyan-electric h-48" />
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                    <span className="bg-purple-deep/10 text-purple-deep px-3 py-1 rounded-full font-medium">{post.category}</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                  </div>
                  <h2 className="text-xl font-bold mb-3 group-hover:text-purple-deep transition-colors">{post.title}</h2>
                  <p className="text-gray-600 text-sm mb-4 flex-1">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-xs text-gray-500 pt-4 border-t">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1"><User className="w-3 h-3" /> {post.author}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.readTime}</span>
                    </div>
                    <span className="text-purple-deep font-medium flex items-center gap-1">Read <ArrowRight className="w-3 h-3" /></span>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </>
  )
}
