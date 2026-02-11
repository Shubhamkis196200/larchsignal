import { useParams, Navigate, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { Breadcrumbs } from '../components/Layout'
import { getBlogPostBySlug } from '../data/blog'
import { Calendar, Clock, User, ArrowLeft } from 'lucide-react'
import ReactMarkdown from 'react-markdown'

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>()
  const post = slug ? getBlogPostBySlug(slug) : null

  if (!post) return <Navigate to="/blog" replace />

  return (
    <>
      <Helmet>
        <title>{post.metaTitle}</title>
        <meta name="description" content={post.metaDescription} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>

      <article className="bg-white">
        <div className="bg-dark-bg py-12 px-4">
          <div className="max-w-4xl mx-auto">
            <Breadcrumbs items={[
              { label: 'Blog', href: '/blog' },
              { label: post.title }
            ]} />

            <div className="flex flex-wrap items-center gap-3 text-sm text-gray-text mb-6">
              <span className="bg-purple-deep/20 text-purple-lighter px-3 py-1 rounded-full font-medium">{post.category}</span>
              <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
              <span className="flex items-center gap-1.5"><User className="w-4 h-4" /> {post.author}</span>
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {post.readTime}</span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">{post.title}</h1>
            <p className="text-xl text-gray-text">{post.excerpt}</p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 py-12">
          <div className="prose prose-lg max-w-none prose-headings:font-heading prose-headings:text-gray-900 prose-h1:text-4xl prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-6 prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-4 prose-p:text-gray-700 prose-p:leading-relaxed prose-a:text-purple-deep prose-a:no-underline hover:prose-a:underline prose-strong:text-gray-900 prose-code:text-purple-deep prose-code:bg-purple-deep/5 prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-code:before:content-[''] prose-code:after:content-[''] prose-pre:bg-dark-card prose-pre:text-gray-text prose-pre:border prose-pre:border-dark-border prose-blockquote:border-l-4 prose-blockquote:border-purple-deep prose-blockquote:bg-purple-deep/5 prose-blockquote:py-1 prose-ul:my-6 prose-ol:my-6 prose-li:my-2">
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </div>

          <div className="border-t border-gray-200 pt-8 mt-12">
            <Link to="/blog" className="inline-flex items-center gap-2 text-purple-deep hover:text-cyan-electric font-medium transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to all posts
            </Link>
          </div>
        </div>
      </article>
    </>
  )
}
