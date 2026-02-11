import { useSearchParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { tools } from '../data/tools'
import { blogPosts } from '../data/blog'
import { Search } from 'lucide-react'

export default function SearchResults() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''

  const searchTerm = query.toLowerCase()
  const toolResults = tools.filter(t => 
    t.name.toLowerCase().includes(searchTerm) || 
    t.description.toLowerCase().includes(searchTerm) ||
    t.category.toLowerCase().includes(searchTerm)
  )
  const blogResults = blogPosts.filter(p =>
    p.title.toLowerCase().includes(searchTerm) ||
    p.excerpt.toLowerCase().includes(searchTerm) ||
    p.category.toLowerCase().includes(searchTerm)
  )

  const totalResults = toolResults.length + blogResults.length

  return (
    <>
      <Helmet>
        <title>Search Results for "{query}" | LarchSignal</title>
      </Helmet>

      <div className="bg-dark-bg py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-white mb-2">Search Results</h1>
          <p className="text-gray-text">Found {totalResults} results for "<span className="text-cyan-electric">{query}</span>"</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        {totalResults === 0 && (
          <div className="text-center py-12">
            <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-600 mb-2">No results found</h2>
            <p className="text-gray-500 mb-6">Try different keywords or browse all tools</p>
            <Link to="/" className="inline-block bg-gradient-to-r from-purple-deep to-cyan-electric text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90">Browse All Tools</Link>
          </div>
        )}

        {toolResults.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Tools ({toolResults.length})</h2>
            <div className="space-y-4">
              {toolResults.map(tool => {
                const Icon = tool.icon
                return (
                  <Link key={tool.slug} to={`/tools/${tool.slug}`} className="block bg-white border border-gray-200 rounded-lg p-6 hover:border-purple-deep transition-colors">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-purple-deep/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-purple-deep" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg mb-1">{tool.name}</h3>
                        <p className="text-gray-600 text-sm mb-2">{tool.description}</p>
                        <span className="text-xs text-purple-deep bg-purple-deep/10 px-2 py-1 rounded">{tool.category}</span>
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        )}

        {blogResults.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Blog Posts ({blogResults.length})</h2>
            <div className="space-y-4">
              {blogResults.map(post => (
                <Link key={post.slug} to={`/blog/${post.slug}`} className="block bg-white border border-gray-200 rounded-lg p-6 hover:border-purple-deep transition-colors">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs bg-purple-deep/10 text-purple-deep px-3 py-1 rounded-full font-medium">{post.category}</span>
                    <span className="text-xs text-gray-500">{post.readTime}</span>
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{post.title}</h3>
                  <p className="text-gray-600 text-sm">{post.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  )
}
