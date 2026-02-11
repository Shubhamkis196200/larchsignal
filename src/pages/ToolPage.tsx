import { useParams, Navigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { Breadcrumbs } from '../components/Layout'
import { getToolBySlug } from '../data/tools'
import { getToolComponent } from '../tools/ToolRegistry'

export default function ToolPage() {
  const { slug } = useParams<{ slug: string }>()
  const tool = slug ? getToolBySlug(slug) : null
  const ToolComponent = slug ? getToolComponent(slug) : null

  if (!tool || !ToolComponent) return <Navigate to="/" replace />

  const Icon = tool.icon

  return (
    <>
      <Helmet>
        <title>{tool.metaTitle}</title>
        <meta name="description" content={tool.metaDescription} />
      </Helmet>

      <div className="bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4">
          <Breadcrumbs items={[
            { label: 'Tools', href: '/#tools' },
            { label: tool.name }
          ]} />
          
          <div className="flex items-start gap-4 mb-6">
            <div className="w-14 h-14 bg-gradient-to-br from-purple-deep to-cyan-electric rounded-xl flex items-center justify-center flex-shrink-0">
              <Icon className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">{tool.name}</h1>
              <p className="text-gray-600 text-lg">{tool.description}</p>
            </div>
          </div>

          <div className="bg-purple-deep/5 border border-purple-deep/20 rounded-lg p-4 mb-8">
            <p className="text-sm text-gray-700">
              <span className="font-semibold">Category:</span> {tool.category} • 
              <span className="font-semibold ml-2">Privacy:</span> All processing happens in your browser. No data is sent to servers.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <ToolComponent />
      </div>
    </>
  )
}
