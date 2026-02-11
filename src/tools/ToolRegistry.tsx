import { useState, useMemo } from 'react'
import { Copy, Check, RotateCcw } from 'lucide-react'

// Shared UI helpers
function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`bg-white border border-gray-200 rounded-xl p-6 ${className}`}>{children}</div>
}
function Label({ children }: { children: React.ReactNode }) {
  return <label className="block text-sm font-medium text-gray-700 mb-1">{children}</label>
}
function Textarea({ value, onChange, placeholder, rows = 6 }: any) {
  return <textarea value={value} onChange={(e: any) => onChange(e.target.value)} placeholder={placeholder} rows={rows} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-electric/50 focus:border-cyan-electric" />
}
function Input({ value, onChange, type = 'text', placeholder, ...rest }: any) {
  return <input type={type} value={value} onChange={(e: any) => onChange(type === 'number' ? Number(e.target.value) : e.target.value)} placeholder={placeholder} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-electric/50 focus:border-cyan-electric" {...rest} />
}
function Select({ value, onChange, options }: { value: string; onChange: (v: string) => void; options: { value: string; label: string }[] }) {
  return <select value={value} onChange={e => onChange(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-electric/50">{options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}</select>
}
function Btn({ children, onClick, variant = 'primary' }: any) {
  const cls = variant === 'primary' ? 'bg-gradient-to-r from-purple-deep to-cyan-electric text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
  return <button onClick={onClick} className={`${cls} px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2`}>{children}</button>
}
function CopyBtn({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)
  const copy = () => { navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2000) }
  return <button onClick={copy} className="text-gray-400 hover:text-cyan-electric transition-colors">{copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}</button>
}

// ============= TOOL 1: AI Prompt Builder =============
function AiPromptBuilder() {
  const [role, setRole] = useState('')
  const [context, setContext] = useState('')
  const [task, setTask] = useState('')
  const [format, setFormat] = useState('')
  const [constraints, setConstraints] = useState('')
  const [examples, setExamples] = useState('')

  const prompt = useMemo(() => {
    let p = ''
    if (role) p += `You are ${role}.\n\n`
    if (context) p += `## Context\n${context}\n\n`
    if (task) p += `## Task\n${task}\n\n`
    if (format) p += `## Output Format\n${format}\n\n`
    if (constraints) p += `## Constraints\n${constraints}\n\n`
    if (examples) p += `## Examples\n${examples}\n`
    return p.trim()
  }, [role, context, task, format, constraints, examples])

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <Card>
        <h3 className="font-semibold mb-4">Build Your Prompt</h3>
        <div className="space-y-4">
          <div><Label>Role / Persona</Label><Input value={role} onChange={setRole} placeholder="an expert Python developer" /></div>
          <div><Label>Context</Label><Textarea value={context} onChange={setContext} placeholder="Background info..." rows={3} /></div>
          <div><Label>Task</Label><Textarea value={task} onChange={setTask} placeholder="What should the AI do?" rows={3} /></div>
          <div><Label>Output Format</Label><Input value={format} onChange={setFormat} placeholder="Markdown, JSON, bullet points..." /></div>
          <div><Label>Constraints</Label><Textarea value={constraints} onChange={setConstraints} placeholder="Max 500 words, use simple language..." rows={2} /></div>
          <div><Label>Examples (optional)</Label><Textarea value={examples} onChange={setExamples} placeholder="Input: ... Output: ..." rows={3} /></div>
        </div>
      </Card>
      <Card>
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold">Generated Prompt</h3>
          <CopyBtn text={prompt} />
        </div>
        <pre className="bg-gray-50 rounded-lg p-4 text-sm whitespace-pre-wrap min-h-[300px] border border-gray-200">{prompt || 'Fill in the fields to generate your prompt...'}</pre>
        <p className="text-xs text-gray-400 mt-2">~{prompt.split(/\s+/).filter(Boolean).length} words · ~{Math.ceil(prompt.length / 4)} tokens (est.)</p>
      </Card>
    </div>
  )
}

// ============= TOOL 2: Token Counter =============
function TokenCounter() {
  const [text, setText] = useState('')
  const estimate = (t: string, ratio: number) => Math.ceil(t.length / ratio)
  const chars = text.length
  const words = text.split(/\s+/).filter(Boolean).length
  const models = [
    { name: 'GPT-3.5 / GPT-4', ratio: 4, inputPrice: 0.03, outputPrice: 0.06 },
    { name: 'GPT-4 Turbo', ratio: 4, inputPrice: 0.01, outputPrice: 0.03 },
    { name: 'Claude 3 Sonnet', ratio: 3.8, inputPrice: 0.003, outputPrice: 0.015 },
    { name: 'Claude 3 Opus', ratio: 3.8, inputPrice: 0.015, outputPrice: 0.075 },
    { name: 'Gemini Pro', ratio: 4, inputPrice: 0.00025, outputPrice: 0.0005 },
  ]
  return (
    <div className="space-y-6">
      <Card>
        <Label>Enter your text</Label>
        <Textarea value={text} onChange={setText} placeholder="Paste your text here to count tokens..." rows={8} />
        <div className="flex gap-4 mt-3 text-sm text-gray-500">
          <span>{chars.toLocaleString()} characters</span>
          <span>{words.toLocaleString()} words</span>
        </div>
      </Card>
      <Card>
        <h3 className="font-semibold mb-4">Token Estimates by Model</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b"><th className="text-left py-2">Model</th><th className="text-right py-2">Est. Tokens</th><th className="text-right py-2">Input Cost</th><th className="text-right py-2">Output Cost</th></tr></thead>
            <tbody>
              {models.map(m => {
                const tokens = estimate(text, m.ratio)
                return (
                  <tr key={m.name} className="border-b border-gray-100">
                    <td className="py-2 font-medium">{m.name}</td>
                    <td className="text-right py-2">{tokens.toLocaleString()}</td>
                    <td className="text-right py-2">${(tokens / 1000 * m.inputPrice).toFixed(4)}</td>
                    <td className="text-right py-2">${(tokens / 1000 * m.outputPrice).toFixed(4)}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}

// ============= TOOL 3: AI Model Comparison =============
function AiModelComparison() {
  const models = [
    { name: 'GPT-4o', provider: 'OpenAI', context: '128K', inputPrice: '$5/M', outputPrice: '$15/M', speed: 'Fast', multimodal: true, released: 'May 2024' },
    { name: 'GPT-4 Turbo', provider: 'OpenAI', context: '128K', inputPrice: '$10/M', outputPrice: '$30/M', speed: 'Medium', multimodal: true, released: 'Nov 2023' },
    { name: 'Claude 3 Opus', provider: 'Anthropic', context: '200K', inputPrice: '$15/M', outputPrice: '$75/M', speed: 'Slow', multimodal: true, released: 'Mar 2024' },
    { name: 'Claude 3.5 Sonnet', provider: 'Anthropic', context: '200K', inputPrice: '$3/M', outputPrice: '$15/M', speed: 'Fast', multimodal: true, released: 'Jun 2024' },
    { name: 'Gemini 1.5 Pro', provider: 'Google', context: '1M', inputPrice: '$3.5/M', outputPrice: '$10.5/M', speed: 'Fast', multimodal: true, released: 'Feb 2024' },
    { name: 'Llama 3.1 405B', provider: 'Meta', context: '128K', inputPrice: 'Self-host', outputPrice: 'Self-host', speed: 'Varies', multimodal: false, released: 'Jul 2024' },
    { name: 'Mistral Large', provider: 'Mistral', context: '128K', inputPrice: '$8/M', outputPrice: '$24/M', speed: 'Medium', multimodal: false, released: 'Feb 2024' },
    { name: 'Command R+', provider: 'Cohere', context: '128K', inputPrice: '$3/M', outputPrice: '$15/M', speed: 'Medium', multimodal: false, released: 'Apr 2024' },
  ]
  return (
    <Card>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="border-b bg-gray-50">
            {['Model','Provider','Context','Input','Output','Speed','Multimodal','Released'].map(h=><th key={h} className="text-left py-3 px-3 font-medium text-gray-600">{h}</th>)}
          </tr></thead>
          <tbody>{models.map(m=>(
            <tr key={m.name} className="border-b border-gray-100 hover:bg-gray-50">
              <td className="py-3 px-3 font-semibold text-purple-deep">{m.name}</td>
              <td className="py-3 px-3">{m.provider}</td>
              <td className="py-3 px-3">{m.context}</td>
              <td className="py-3 px-3">{m.inputPrice}</td>
              <td className="py-3 px-3">{m.outputPrice}</td>
              <td className="py-3 px-3">{m.speed}</td>
              <td className="py-3 px-3">{m.multimodal ? '✅' : '❌'}</td>
              <td className="py-3 px-3 text-gray-500">{m.released}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </Card>
  )
}

// ============= TOOL 4: LLM Cost Calculator =============
function LlmCostCalculator() {
  const [model, setModel] = useState('gpt4o')
  const [inputTokens, setInputTokens] = useState(1000)
  const [outputTokens, setOutputTokens] = useState(500)
  const [requests, setRequests] = useState(100)
  const prices: Record<string, [number,number]> = {
    'gpt4o': [5, 15], 'gpt4turbo': [10, 30], 'gpt35': [0.5, 1.5],
    'claude3opus': [15, 75], 'claude35sonnet': [3, 15], 'claude3haiku': [0.25, 1.25],
    'gemini15pro': [3.5, 10.5], 'mistral': [8, 24],
  }
  const [ip, op] = prices[model] || [0,0]
  const costPerReq = (inputTokens / 1e6 * ip) + (outputTokens / 1e6 * op)
  const totalCost = costPerReq * requests

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <Card>
        <h3 className="font-semibold mb-4">Configure</h3>
        <div className="space-y-4">
          <div><Label>Model</Label><Select value={model} onChange={setModel} options={[
            {value:'gpt4o',label:'GPT-4o'},{value:'gpt4turbo',label:'GPT-4 Turbo'},{value:'gpt35',label:'GPT-3.5 Turbo'},
            {value:'claude3opus',label:'Claude 3 Opus'},{value:'claude35sonnet',label:'Claude 3.5 Sonnet'},{value:'claude3haiku',label:'Claude 3 Haiku'},
            {value:'gemini15pro',label:'Gemini 1.5 Pro'},{value:'mistral',label:'Mistral Large'},
          ]} /></div>
          <div><Label>Input tokens per request</Label><Input type="number" value={inputTokens} onChange={setInputTokens} /></div>
          <div><Label>Output tokens per request</Label><Input type="number" value={outputTokens} onChange={setOutputTokens} /></div>
          <div><Label>Number of requests</Label><Input type="number" value={requests} onChange={setRequests} /></div>
        </div>
      </Card>
      <Card>
        <h3 className="font-semibold mb-4">Cost Breakdown</h3>
        <div className="space-y-3">
          <div className="flex justify-between py-2 border-b"><span className="text-gray-600">Input price</span><span>${ip}/M tokens</span></div>
          <div className="flex justify-between py-2 border-b"><span className="text-gray-600">Output price</span><span>${op}/M tokens</span></div>
          <div className="flex justify-between py-2 border-b"><span className="text-gray-600">Cost per request</span><span>${costPerReq.toFixed(6)}</span></div>
          <div className="flex justify-between py-2 border-b"><span className="text-gray-600">Total requests</span><span>{requests.toLocaleString()}</span></div>
          <div className="flex justify-between py-3 text-lg font-bold"><span>Total Cost</span><span className="text-purple-deep">${totalCost.toFixed(4)}</span></div>
          <div className="text-xs text-gray-400 space-y-1">
            <p>Daily (if constant): ${(totalCost).toFixed(2)}</p>
            <p>Monthly estimate: ${(totalCost * 30).toFixed(2)}</p>
            <p>Yearly estimate: ${(totalCost * 365).toFixed(2)}</p>
          </div>
        </div>
      </Card>
    </div>
  )
}

// ============= TOOL 5: Prompt Template Library =============
function PromptTemplateLibrary() {
  const [cat, setCat] = useState('All')
  const [search, setSearch] = useState('')
  const templates = [
    { cat: 'Coding', title: 'Code Review', prompt: 'Review this code for bugs, performance issues, and best practices. Provide specific suggestions:\n\n```\n[paste code]\n```' },
    { cat: 'Coding', title: 'Debug Assistant', prompt: 'I have a bug in my [language] code. Error: [error message]\n\nCode:\n```\n[code]\n```\n\nHelp me identify and fix the issue.' },
    { cat: 'Coding', title: 'Unit Test Generator', prompt: 'Generate comprehensive unit tests for this function using [framework]. Include edge cases:\n\n```\n[function]\n```' },
    { cat: 'Coding', title: 'API Documentation', prompt: 'Generate OpenAPI/Swagger documentation for this API endpoint:\n\nEndpoint: [method] [path]\nRequest body: [body]\nResponse: [response]' },
    { cat: 'Coding', title: 'Refactoring Helper', prompt: 'Refactor this code to improve readability and maintainability. Apply SOLID principles:\n\n```\n[code]\n```' },
    { cat: 'Coding', title: 'SQL Query Builder', prompt: 'Write an optimized SQL query that: [description]\n\nTables:\n- [table1]: [columns]\n- [table2]: [columns]\n\nConstraints: [any constraints]' },
    { cat: 'Coding', title: 'Regex Pattern', prompt: 'Create a regex pattern that matches: [description]\n\nExamples that should match: [examples]\nExamples that should NOT match: [counter-examples]' },
    { cat: 'Coding', title: 'Code Explainer', prompt: 'Explain this code step by step in simple terms. Assume the reader is a [beginner/intermediate] developer:\n\n```\n[code]\n```' },
    { cat: 'Writing', title: 'Blog Post Outline', prompt: 'Create a detailed blog post outline for: "[topic]"\n\nTarget audience: [audience]\nTone: [professional/casual/technical]\nDesired length: [word count]' },
    { cat: 'Writing', title: 'Email Draft', prompt: 'Write a professional email:\nTo: [recipient role]\nPurpose: [purpose]\nTone: [formal/friendly]\nKey points: [points]' },
    { cat: 'Writing', title: 'Social Media Post', prompt: 'Write a [platform] post about [topic].\nTone: [tone]\nInclude: [hashtags/CTA/emoji]\nMax length: [chars]' },
    { cat: 'Writing', title: 'Product Description', prompt: 'Write a compelling product description for [product].\nTarget audience: [audience]\nKey features: [features]\nTone: [luxury/casual/technical]' },
    { cat: 'Writing', title: 'Press Release', prompt: 'Write a press release for [event/announcement].\nCompany: [name]\nDate: [date]\nKey message: [message]\nQuote from: [person, title]' },
    { cat: 'Writing', title: 'Resume Bullet Points', prompt: 'Transform these job responsibilities into achievement-focused resume bullet points using the STAR method:\n\n[paste responsibilities]' },
    { cat: 'Analysis', title: 'SWOT Analysis', prompt: 'Perform a SWOT analysis for [company/product/idea]:\n\nContext: [context]\nIndustry: [industry]\nCompetitors: [competitors]' },
    { cat: 'Analysis', title: 'Data Interpretation', prompt: 'Analyze this data and provide key insights, trends, and recommendations:\n\n[paste data/statistics]\n\nContext: [what the data represents]' },
    { cat: 'Analysis', title: 'Competitor Analysis', prompt: 'Analyze [competitor] compared to [your company]:\n- Product features\n- Pricing\n- Market positioning\n- Strengths/weaknesses' },
    { cat: 'Analysis', title: 'Root Cause Analysis', prompt: 'Perform a root cause analysis for this problem: [problem]\n\nContext: [context]\nWhat we\'ve tried: [attempts]\nUse the 5 Whys technique.' },
    { cat: 'AI/ML', title: 'ML Model Selection', prompt: 'Recommend ML models for this problem:\n\nTask: [classification/regression/clustering/etc]\nDataset size: [size]\nFeatures: [description]\nConstraints: [latency/interpretability/accuracy]' },
    { cat: 'AI/ML', title: 'Feature Engineering', prompt: 'Suggest feature engineering strategies for:\n\nDataset: [description]\nTarget variable: [target]\nExisting features: [features]\nDomain: [domain]' },
    { cat: 'AI/ML', title: 'Model Evaluation', prompt: 'Help me evaluate my ML model:\n\nTask: [task]\nMetrics: [accuracy/F1/AUC/etc]\nResults: [results]\nBaseline: [baseline]\n\nSuggest improvements.' },
    { cat: 'AI/ML', title: 'Data Cleaning Pipeline', prompt: 'Design a data cleaning pipeline for:\n\nData source: [source]\nKnown issues: [missing values, duplicates, etc]\nData types: [types]\nOutput requirements: [requirements]' },
    { cat: 'AI/ML', title: 'Prompt Optimization', prompt: 'Optimize this prompt for better results:\n\nOriginal prompt: [prompt]\nCurrent output quality: [description]\nDesired improvements: [what you want better]' },
    { cat: 'Creative', title: 'Story Generator', prompt: 'Write a [genre] story with:\nSetting: [setting]\nProtagonist: [character]\nConflict: [conflict]\nTone: [tone]\nLength: [short/medium/long]' },
    { cat: 'Creative', title: 'Brainstorming', prompt: 'Generate 20 creative ideas for [topic/problem].\nConstraints: [any constraints]\nStyle: [practical/wild/mix]\nFormat each with a brief explanation.' },
    { cat: 'Creative', title: 'Analogy Generator', prompt: 'Explain [complex concept] using 5 different analogies that a [audience] would understand. Make them memorable and accurate.' },
    { cat: 'Education', title: 'Lesson Plan', prompt: 'Create a lesson plan for teaching [topic]:\nAudience: [level]\nDuration: [time]\nObjectives: [objectives]\nInclude activities and assessment.' },
    { cat: 'Education', title: 'Concept Explainer', prompt: 'Explain [concept] at three levels:\n1. Like I\'m 5\n2. Like I\'m a college student\n3. Like I\'m an expert in the field' },
    { cat: 'Education', title: 'Quiz Generator', prompt: 'Create a 10-question quiz on [topic]:\nDifficulty: [easy/medium/hard]\nFormat: [multiple choice/short answer/mix]\nInclude answer key with explanations.' },
    { cat: 'Education', title: 'Study Guide', prompt: 'Create a comprehensive study guide for [topic/exam]:\nCover: [subtopics]\nInclude: key concepts, formulas, mnemonics, practice questions' },
    { cat: 'Business', title: 'Meeting Agenda', prompt: 'Create a structured meeting agenda:\nPurpose: [purpose]\nDuration: [time]\nAttendees: [roles]\nKey decisions needed: [decisions]' },
    { cat: 'Business', title: 'Project Plan', prompt: 'Create a project plan for [project]:\nTimeline: [duration]\nTeam size: [size]\nMilestones: [key milestones]\nRisks: [known risks]' },
    { cat: 'Business', title: 'OKR Generator', prompt: 'Generate OKRs for [team/company]:\nTime period: [quarter/year]\nFocus areas: [areas]\nCurrent challenges: [challenges]\nFormat: Objective → 3-5 Key Results each' },
    { cat: 'Business', title: 'Business Model Canvas', prompt: 'Fill out a Business Model Canvas for [business idea]:\nCover all 9 sections with detailed, actionable items.\nIndustry: [industry]\nTarget market: [market]' },
    { cat: 'DevOps', title: 'Dockerfile Generator', prompt: 'Create an optimized Dockerfile for:\nApp: [language/framework]\nDependencies: [deps]\nRequirements: [multi-stage/alpine/security]\nExpose port: [port]' },
    { cat: 'DevOps', title: 'CI/CD Pipeline', prompt: 'Design a CI/CD pipeline for:\nRepo: [monorepo/single]\nLanguage: [lang]\nDeploy target: [target]\nStages needed: [test/build/deploy/etc]' },
    { cat: 'DevOps', title: 'Incident Postmortem', prompt: 'Write an incident postmortem:\nIncident: [description]\nDuration: [time]\nImpact: [impact]\nRoot cause: [cause]\nFormat: timeline, analysis, action items' },
    { cat: 'DevOps', title: 'Infrastructure Review', prompt: 'Review this infrastructure setup for:\nScale: [users/requests]\nServices: [services]\nCurrent arch: [architecture]\nSuggest improvements for reliability, cost, performance.' },
    { cat: 'Marketing', title: 'Landing Page Copy', prompt: 'Write landing page copy for [product]:\nUSP: [unique selling proposition]\nTarget: [audience]\nCTA: [desired action]\nSections: hero, features, testimonials, CTA' },
    { cat: 'Marketing', title: 'A/B Test Ideas', prompt: 'Generate 10 A/B test ideas for [website/app]:\nGoal: [conversion/engagement/retention]\nCurrent metrics: [metrics]\nConstraints: [technical/resource limits]' },
    { cat: 'Marketing', title: 'SEO Content Brief', prompt: 'Create an SEO content brief for keyword "[keyword]":\nSearch intent: [informational/transactional]\nTarget length: [words]\nInclude: headers, key points, internal links, meta description' },
    { cat: 'Coding', title: 'Architecture Design', prompt: 'Design a system architecture for:\nRequirements: [requirements]\nScale: [expected load]\nConstraints: [budget/team/timeline]\nInclude: diagram description, components, data flow, trade-offs' },
    { cat: 'Coding', title: 'Migration Plan', prompt: 'Create a migration plan from [old system] to [new system]:\nData volume: [size]\nDowntime tolerance: [none/minimal/window]\nRollback strategy needed: [yes/no]\nRisks: [risks]' },
    { cat: 'AI/ML', title: 'RAG Pipeline Design', prompt: 'Design a RAG pipeline for:\nDocument types: [types]\nQuery patterns: [patterns]\nLatency requirements: [ms]\nChunking strategy: [describe or ask for recommendation]' },
    { cat: 'AI/ML', title: 'Fine-tuning Plan', prompt: 'Create a fine-tuning plan:\nBase model: [model]\nTask: [task]\nDataset size: [size]\nQuality requirements: [requirements]\nBudget: [budget]' },
    { cat: 'AI/ML', title: 'Evaluation Framework', prompt: 'Design an LLM evaluation framework for:\nUse case: [use case]\nQuality dimensions: [accuracy/relevance/safety/etc]\nInclude: metrics, test cases, scoring rubric, automated checks' },
    { cat: 'Creative', title: 'Brand Voice Guide', prompt: 'Create a brand voice guide for [brand]:\nValues: [values]\nAudience: [audience]\nCompetitors: [competitors]\nInclude: tone, vocabulary, do\'s and don\'ts, examples' },
    { cat: 'Creative', title: 'Video Script', prompt: 'Write a video script for [topic]:\nPlatform: [YouTube/TikTok/LinkedIn]\nDuration: [length]\nStyle: [educational/entertaining/promotional]\nHook: [opening idea]' },
    { cat: 'Education', title: 'Curriculum Designer', prompt: 'Design a [duration] curriculum for learning [skill]:\nStarting level: [beginner/intermediate]\nGoal: [goal]\nHours per week: [hours]\nInclude: weekly topics, projects, resources, milestones' },
    { cat: 'Education', title: 'Flashcard Generator', prompt: 'Create 30 flashcards for [topic]:\nLevel: [level]\nFormat: Q: [question] | A: [answer]\nCover key concepts, formulas, and common misconceptions' },
  ]

  const cats = ['All', ...Array.from(new Set(templates.map(t => t.cat)))]
  const filtered = templates.filter(t => (cat === 'All' || t.cat === cat) && (search === '' || t.title.toLowerCase().includes(search.toLowerCase()) || t.prompt.toLowerCase().includes(search.toLowerCase())))

  return (
    <div className="space-y-4">
      <Card>
        <div className="flex flex-wrap gap-3 items-center">
          <Input value={search} onChange={setSearch} placeholder="Search templates..." />
          <div className="flex flex-wrap gap-2">
            {cats.map(c => (
              <button key={c} onClick={() => setCat(c)} className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${cat === c ? 'bg-purple-deep text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>{c}</button>
            ))}
          </div>
        </div>
      </Card>
      <p className="text-sm text-gray-500">{filtered.length} templates found</p>
      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map((t, i) => (
          <Card key={i}>
            <div className="flex justify-between items-start mb-2">
              <div>
                <span className="text-xs bg-purple-deep/10 text-purple-deep px-2 py-0.5 rounded-full">{t.cat}</span>
                <h4 className="font-semibold mt-1">{t.title}</h4>
              </div>
              <CopyBtn text={t.prompt} />
            </div>
            <pre className="text-xs text-gray-600 whitespace-pre-wrap bg-gray-50 rounded p-3 mt-2 max-h-32 overflow-auto">{t.prompt}</pre>
          </Card>
        ))}
      </div>
    </div>
  )
}

// ============= TOOL 6: AI Writing Detector =============
function AiWritingDetector() {
  const [text, setText] = useState('')
  const analyze = () => {
    if (!text.trim()) return null
    const sentences = text.split(/[.!?]+/).filter(s => s.trim())
    const words = text.split(/\s+/).filter(Boolean)
    const avgSentLen = words.length / Math.max(sentences.length, 1)
    const sentLengths = sentences.map(s => s.trim().split(/\s+/).length)
    const variance = sentLengths.reduce((a, l) => a + Math.pow(l - avgSentLen, 2), 0) / Math.max(sentLengths.length, 1)
    const lowVariance = variance < 30 ? 1 : 0
    const transitionWords = ['furthermore', 'moreover', 'additionally', 'however', 'consequently', 'nevertheless', 'in conclusion', 'it is important to note', 'it\'s worth noting', 'delve', 'comprehensive', 'crucial', 'utilize', 'facilitate', 'implement', 'leverage', 'optimal', 'streamline', 'robust', 'paradigm', 'synergy', 'holistic', 'tapestry', 'multifaceted', 'realm', 'landscape', 'testament', 'underscore']
    const tLower = text.toLowerCase()
    const aiWordCount = transitionWords.filter(w => tLower.includes(w)).length
    const highFormal = aiWordCount > 3 ? 1 : aiWordCount > 1 ? 0.5 : 0
    const listPatterns = (text.match(/^\d+\.\s/gm) || []).length + (text.match(/^[-•]\s/gm) || []).length
    const structured = listPatterns > 3 ? 0.5 : 0
    const repetitiveStarts = sentences.map(s => s.trim().split(/\s+/)[0]?.toLowerCase())
    const startCounts: Record<string, number> = {}
    repetitiveStarts.forEach(s => { if (s) startCounts[s] = (startCounts[s] || 0) + 1 })
    const maxRepeat = Math.max(...Object.values(startCounts), 0)
    const repetitive = maxRepeat > sentences.length * 0.3 ? 0.5 : 0
    const score = Math.min(100, Math.round((lowVariance * 25 + highFormal * 30 + structured * 15 + repetitive * 15 + (avgSentLen > 20 ? 15 : avgSentLen > 15 ? 8 : 0))))
    const foundWords = transitionWords.filter(w => tLower.includes(w))
    return { score, avgSentLen: avgSentLen.toFixed(1), variance: variance.toFixed(1), foundWords, structured: listPatterns, repetitive: maxRepeat }
  }
  const result = analyze()
  const getLabel = (s: number) => s > 70 ? 'Likely AI-generated' : s > 40 ? 'Possibly AI-generated' : 'Likely human-written'
  const getColor = (s: number) => s > 70 ? 'text-red-500' : s > 40 ? 'text-yellow-500' : 'text-green-500'

  return (
    <div className="space-y-6">
      <Card>
        <Label>Paste text to analyze</Label>
        <Textarea value={text} onChange={setText} placeholder="Paste the text you want to analyze..." rows={10} />
        <p className="text-xs text-gray-400 mt-2">This is a heuristic-based analyzer. Results are estimates, not definitive.</p>
      </Card>
      {result && (
        <Card>
          <div className="text-center mb-6">
            <div className={`text-5xl font-bold ${getColor(result.score)}`}>{result.score}%</div>
            <p className={`text-lg font-medium mt-1 ${getColor(result.score)}`}>{getLabel(result.score)}</p>
          </div>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between py-2 border-b"><span>Avg sentence length</span><span>{result.avgSentLen} words</span></div>
            <div className="flex justify-between py-2 border-b"><span>Sentence length variance</span><span>{result.variance} {Number(result.variance) < 30 ? '⚠️ Low' : '✅ Normal'}</span></div>
            <div className="flex justify-between py-2 border-b"><span>Structured lists found</span><span>{result.structured}</span></div>
            <div className="flex justify-between py-2 border-b"><span>Max sentence start repetition</span><span>{result.repetitive}</span></div>
            {result.foundWords.length > 0 && (
              <div className="py-2"><span className="font-medium">AI-typical words found:</span><div className="flex flex-wrap gap-1 mt-2">{result.foundWords.map(w => <span key={w} className="bg-red-50 text-red-600 px-2 py-0.5 rounded text-xs">{w}</span>)}</div></div>
            )}
          </div>
        </Card>
      )}
    </div>
  )
}

// ============= TOOL 7: Text Summarizer =============
function TextSummarizer() {
  const [text, setText] = useState('')
  const [numSentences, setNumSentences] = useState(3)
  const summarize = () => {
    if (!text.trim()) return ''
    const sentences = text.replace(/\n+/g, ' ').split(/(?<=[.!?])\s+/).filter(s => s.trim().length > 10)
    const words = text.toLowerCase().split(/\s+/)
    const freq: Record<string, number> = {}
    words.forEach(w => { const clean = w.replace(/[^a-z]/g, ''); if (clean.length > 3) freq[clean] = (freq[clean] || 0) + 1 })
    const scored = sentences.map(s => {
      const sWords = s.toLowerCase().split(/\s+/)
      const score = sWords.reduce((a, w) => a + (freq[w.replace(/[^a-z]/g, '')] || 0), 0) / sWords.length
      return { s, score }
    })
    scored.sort((a, b) => b.score - a.score)
    const top = scored.slice(0, numSentences)
    const ordered = sentences.filter(s => top.some(t => t.s === s))
    return ordered.join(' ')
  }
  const summary = summarize()
  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <Card>
        <Label>Input Text</Label>
        <Textarea value={text} onChange={setText} placeholder="Paste long text to summarize..." rows={12} />
        <div className="mt-3"><Label>Summary sentences</Label><Input type="number" value={numSentences} onChange={setNumSentences} min={1} max={10} /></div>
      </Card>
      <Card>
        <div className="flex justify-between items-center mb-3"><h3 className="font-semibold">Summary</h3>{summary && <CopyBtn text={summary} />}</div>
        <div className="bg-gray-50 rounded-lg p-4 min-h-[200px] text-sm">{summary || 'Enter text to generate a summary...'}</div>
        {summary && <p className="text-xs text-gray-400 mt-2">Reduced from {text.split(/\s+/).length} to {summary.split(/\s+/).length} words ({Math.round((1 - summary.split(/\s+/).length / text.split(/\s+/).length) * 100)}% reduction)</p>}
      </Card>
    </div>
  )
}

// ============= TOOL 8: Sentiment Analyzer =============
function SentimentAnalyzer() {
  const [text, setText] = useState('')
  const positiveWords = ['good','great','excellent','amazing','wonderful','fantastic','love','happy','joy','awesome','beautiful','brilliant','outstanding','perfect','superb','delightful','impressive','incredible','magnificent','marvelous','pleasant','positive','remarkable','splendid','terrific','triumph','win','best','better','glad','pleased','satisfied','thankful','grateful','excited','enthusiastic','optimistic','hope','succeed','success','enjoy','like','appreciate','helpful','kind','generous','warm','friendly','gentle','calm','peaceful','secure','confident']
  const negativeWords = ['bad','terrible','awful','horrible','hate','sad','angry','worst','poor','ugly','disgusting','dreadful','failure','miserable','pathetic','useless','worthless','annoying','boring','disappointed','frustrating','unpleasant','negative','depressing','devastating','disastrous','tragic','unfortunate','unhappy','upset','worried','anxious','afraid','scared','fearful','painful','suffering','loss','lose','fail','broken','damaged','danger','threat','wrong','error','mistake','problem','issue','difficult','hard','struggle']
  const analyze = () => {
    if (!text.trim()) return null
    const words = text.toLowerCase().split(/\s+/).map(w => w.replace(/[^a-z]/g, ''))
    let pos = 0, neg = 0
    const foundPos: string[] = [], foundNeg: string[] = []
    words.forEach(w => {
      if (positiveWords.includes(w)) { pos++; if (!foundPos.includes(w)) foundPos.push(w) }
      if (negativeWords.includes(w)) { neg++; if (!foundNeg.includes(w)) foundNeg.push(w) }
    })
    const total = pos + neg || 1
    const score = ((pos - neg) / total * 50) + 50
    return { score: Math.round(Math.max(0, Math.min(100, score))), pos, neg, foundPos, foundNeg, total: words.length }
  }
  const r = analyze()
  const getLabel = (s: number) => s > 65 ? 'Positive' : s < 35 ? 'Negative' : 'Neutral'
  const getEmoji = (s: number) => s > 65 ? '😊' : s < 35 ? '😞' : '😐'

  return (
    <div className="space-y-6">
      <Card><Label>Enter text to analyze</Label><Textarea value={text} onChange={setText} placeholder="Type or paste text..." rows={6} /></Card>
      {r && (
        <Card>
          <div className="text-center mb-6">
            <div className="text-6xl mb-2">{getEmoji(r.score)}</div>
            <div className="text-3xl font-bold">{getLabel(r.score)}</div>
            <div className="text-gray-500">Score: {r.score}/100</div>
            <div className="w-full bg-gray-200 rounded-full h-3 mt-3"><div className="h-3 rounded-full bg-gradient-to-r from-red-400 via-yellow-400 to-green-400" style={{ width: `${r.score}%` }} /></div>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="bg-green-50 rounded-lg p-3"><div className="font-medium text-green-700 mb-2">Positive ({r.pos})</div><div className="flex flex-wrap gap-1">{r.foundPos.map(w => <span key={w} className="bg-green-100 text-green-700 px-2 py-0.5 rounded text-xs">{w}</span>)}</div></div>
            <div className="bg-red-50 rounded-lg p-3"><div className="font-medium text-red-700 mb-2">Negative ({r.neg})</div><div className="flex flex-wrap gap-1">{r.foundNeg.map(w => <span key={w} className="bg-red-100 text-red-700 px-2 py-0.5 rounded text-xs">{w}</span>)}</div></div>
          </div>
        </Card>
      )}
    </div>
  )
}

// ============= TOOL 9: Named Entity Highlighter =============
function NamedEntityHighlighter() {
  const [text, setText] = useState('')
  const patterns: [string, RegExp, string][] = [
    ['Email', /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, 'bg-blue-100 text-blue-800'],
    ['URL', /https?:\/\/[^\s]+/g, 'bg-purple-100 text-purple-800'],
    ['Date', /\b\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4}\b|\b(?:January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{1,2},?\s*\d{4}\b/gi, 'bg-green-100 text-green-800'],
    ['Phone', /\b\+?1?[-.\s]?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}\b/g, 'bg-yellow-100 text-yellow-800'],
    ['Currency', /\$[\d,]+\.?\d*\b|\b\d+\.?\d*\s?(?:USD|EUR|GBP)\b/gi, 'bg-orange-100 text-orange-800'],
    ['Number', /\b\d{4,}\b/g, 'bg-gray-100 text-gray-800'],
  ]

  const entities = text ? patterns.flatMap(([type, re, cls]) => {
    const matches = [...text.matchAll(re)]
    return matches.map(m => ({ type, value: m[0], index: m.index!, cls }))
  }).sort((a, b) => a.index - b.index) : []

  return (
    <div className="space-y-6">
      <Card><Label>Enter text</Label><Textarea value={text} onChange={setText} placeholder="Paste text with names, dates, emails, phone numbers, URLs..." rows={8} /></Card>
      {entities.length > 0 && (
        <Card>
          <h3 className="font-semibold mb-3">Found Entities ({entities.length})</h3>
          <div className="flex flex-wrap gap-2">
            {entities.map((e, i) => (
              <span key={i} className={`${e.cls} px-2 py-1 rounded text-xs font-medium`}>{e.type}: {e.value}</span>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}

// ============= TOOL 10: JSON Schema Generator =============
function JsonSchemaGenerator() {
  const [json, setJson] = useState('')
  const generate = (val: any): any => {
    if (val === null) return { type: 'null' }
    if (Array.isArray(val)) {
      if (val.length === 0) return { type: 'array', items: {} }
      return { type: 'array', items: generate(val[0]) }
    }
    if (typeof val === 'object') {
      const props: any = {}; const required: string[] = []
      Object.entries(val).forEach(([k, v]) => { props[k] = generate(v); required.push(k) })
      return { type: 'object', properties: props, required }
    }
    return { type: typeof val }
  }
  let schema = ''
  try {
    if (json.trim()) {
      const parsed = JSON.parse(json)
      schema = JSON.stringify({ $schema: 'https://json-schema.org/draft/2020-12/schema', ...generate(parsed) }, null, 2)
    }
  } catch {
    if (json.trim()) schema = ''
  }

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <Card><Label>Sample JSON</Label><Textarea value={json} onChange={(v: string) => setJson(v)} placeholder='{"name": "John", "age": 30}' rows={15} />{json.trim() && !schema && <p className="text-red-500 text-xs mt-1">Invalid JSON</p>}</Card>
      <Card><div className="flex justify-between mb-2"><Label>Generated Schema</Label>{schema && <CopyBtn text={schema} />}</div><pre className="bg-gray-50 rounded-lg p-4 text-xs overflow-auto max-h-[500px] border">{schema || 'Enter valid JSON to generate schema...'}</pre></Card>
    </div>
  )
}

// ============= TOOL 11: Regex Builder =============
function RegexBuilder() {
  const [pattern, setPattern] = useState('')
  const [flags, setFlags] = useState('g')
  const [testStr, setTestStr] = useState('')
  let matches: RegExpMatchArray[] = []; let error = ''
  try { if (pattern) { const re = new RegExp(pattern, flags); matches = [...testStr.matchAll(re)] } } catch (e: any) { error = e.message }

  const presets = [
    { name: 'Email', pattern: '[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}' },
    { name: 'URL', pattern: 'https?://[^\\s]+' },
    { name: 'Phone', pattern: '\\+?1?[-.]?\\(?\\d{3}\\)?[-.]?\\d{3}[-.]?\\d{4}' },
    { name: 'IPv4', pattern: '\\b\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\b' },
    { name: 'Date', pattern: '\\d{4}-\\d{2}-\\d{2}' },
    { name: 'Hex Color', pattern: '#[0-9a-fA-F]{3,8}' },
  ]

  return (
    <div className="space-y-6">
      <Card>
        <div className="flex flex-wrap gap-2 mb-4">
          {presets.map(p => <button key={p.name} onClick={() => setPattern(p.pattern)} className="px-3 py-1 bg-gray-100 rounded text-xs hover:bg-purple-deep/10">{p.name}</button>)}
        </div>
        <div className="flex gap-2 mb-4">
          <div className="flex-1"><Label>Pattern</Label><Input value={pattern} onChange={setPattern} placeholder="[a-z]+" /></div>
          <div className="w-24"><Label>Flags</Label><Input value={flags} onChange={setFlags} placeholder="gi" /></div>
        </div>
        {error && <p className="text-red-500 text-xs mb-2">{error}</p>}
        <Label>Test String</Label>
        <Textarea value={testStr} onChange={setTestStr} placeholder="Enter text to test against..." rows={5} />
      </Card>
      {matches.length > 0 && (
        <Card>
          <h3 className="font-semibold mb-3">Matches ({matches.length})</h3>
          <div className="space-y-2">
            {matches.map((m, i) => (
              <div key={i} className="flex items-center gap-3 text-sm bg-gray-50 rounded p-2">
                <span className="text-gray-400 text-xs">#{i + 1}</span>
                <span className="bg-cyan-electric/10 text-cyan-dark px-2 py-0.5 rounded font-mono">{m[0]}</span>
                <span className="text-gray-400 text-xs">index: {m.index}</span>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}

// ============= TOOL 12: API Response Time Calculator =============
function ApiResponseTimeCalculator() {
  const [payloadKb, setPayloadKb] = useState(50)
  const [latencyMs, setLatencyMs] = useState(50)
  const [processingMs, setProcessingMs] = useState(100)
  const [bandwidthMbps, setBandwidthMbps] = useState(100)
  const transferMs = (payloadKb / 1024) / (bandwidthMbps / 8) * 1000
  const totalMs = latencyMs + processingMs + transferMs
  const ttfb = latencyMs + processingMs * 0.3

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <Card>
        <h3 className="font-semibold mb-4">Parameters</h3>
        <div className="space-y-4">
          <div><Label>Response payload (KB)</Label><Input type="number" value={payloadKb} onChange={setPayloadKb} /></div>
          <div><Label>Network latency (ms)</Label><Input type="number" value={latencyMs} onChange={setLatencyMs} /></div>
          <div><Label>Server processing (ms)</Label><Input type="number" value={processingMs} onChange={setProcessingMs} /></div>
          <div><Label>Bandwidth (Mbps)</Label><Input type="number" value={bandwidthMbps} onChange={setBandwidthMbps} /></div>
        </div>
      </Card>
      <Card>
        <h3 className="font-semibold mb-4">Results</h3>
        <div className="space-y-3">
          <div className="flex justify-between py-2 border-b"><span>Network latency</span><span>{latencyMs} ms</span></div>
          <div className="flex justify-between py-2 border-b"><span>Processing time</span><span>{processingMs} ms</span></div>
          <div className="flex justify-between py-2 border-b"><span>Transfer time</span><span>{transferMs.toFixed(1)} ms</span></div>
          <div className="flex justify-between py-2 border-b"><span>Est. TTFB</span><span>{ttfb.toFixed(1)} ms</span></div>
          <div className="flex justify-between py-3 text-lg font-bold"><span>Total Response Time</span><span className="text-purple-deep">{totalMs.toFixed(1)} ms</span></div>
        </div>
      </Card>
    </div>
  )
}

// ============= TOOL 13: Dataset Size Estimator =============
function DatasetSizeEstimator() {
  const [rows, setRows] = useState(100000)
  const [intCols, setIntCols] = useState(5)
  const [floatCols, setFloatCols] = useState(5)
  const [strCols, setStrCols] = useState(3)
  const [avgStrLen, setAvgStrLen] = useState(50)
  const bytesPerRow = intCols * 8 + floatCols * 8 + strCols * avgStrLen
  const totalBytes = rows * bytesPerRow
  const fmt = (b: number) => b > 1e9 ? `${(b/1e9).toFixed(2)} GB` : b > 1e6 ? `${(b/1e6).toFixed(2)} MB` : `${(b/1e3).toFixed(2)} KB`

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <Card>
        <h3 className="font-semibold mb-4">Dataset Configuration</h3>
        <div className="space-y-4">
          <div><Label>Number of rows</Label><Input type="number" value={rows} onChange={setRows} /></div>
          <div><Label>Integer columns</Label><Input type="number" value={intCols} onChange={setIntCols} /></div>
          <div><Label>Float columns</Label><Input type="number" value={floatCols} onChange={setFloatCols} /></div>
          <div><Label>String columns</Label><Input type="number" value={strCols} onChange={setStrCols} /></div>
          <div><Label>Avg string length (chars)</Label><Input type="number" value={avgStrLen} onChange={setAvgStrLen} /></div>
        </div>
      </Card>
      <Card>
        <h3 className="font-semibold mb-4">Size Estimates</h3>
        <div className="space-y-3">
          <div className="flex justify-between py-2 border-b"><span>Bytes per row</span><span>{bytesPerRow.toLocaleString()}</span></div>
          <div className="flex justify-between py-2 border-b"><span>Total columns</span><span>{intCols + floatCols + strCols}</span></div>
          <div className="flex justify-between py-3 text-lg font-bold"><span>Raw size</span><span className="text-purple-deep">{fmt(totalBytes)}</span></div>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between py-1 border-b border-dashed"><span>CSV (est.)</span><span>{fmt(totalBytes * 1.2)}</span></div>
            <div className="flex justify-between py-1 border-b border-dashed"><span>Parquet (est.)</span><span>{fmt(totalBytes * 0.3)}</span></div>
            <div className="flex justify-between py-1 border-b border-dashed"><span>Pandas memory</span><span>{fmt(totalBytes * 1.5)}</span></div>
          </div>
        </div>
      </Card>
    </div>
  )
}

// ============= TOOL 14: Model Training Cost Estimator =============
function ModelTrainingCostEstimator() {
  const [gpu, setGpu] = useState('a100')
  const [hours, setHours] = useState(10)
  const [numGpus, setNumGpus] = useState(1)
  const [cloud, setCloud] = useState('aws')
  const prices: Record<string, Record<string, number>> = {
    a100: { aws: 32.77, gcp: 26.45, azure: 30.60 },
    h100: { aws: 65.00, gcp: 52.00, azure: 58.00 },
    a10g: { aws: 10.68, gcp: 8.50, azure: 9.50 },
    t4: { aws: 4.10, gcp: 3.50, azure: 3.80 },
    v100: { aws: 12.24, gcp: 9.80, azure: 11.00 },
  }
  const pricePerHour = (prices[gpu]?.[cloud] || 0) * numGpus
  const totalCost = pricePerHour * hours

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <Card>
        <h3 className="font-semibold mb-4">Training Configuration</h3>
        <div className="space-y-4">
          <div><Label>GPU Type</Label><Select value={gpu} onChange={setGpu} options={[{value:'a100',label:'NVIDIA A100 (80GB)'},{value:'h100',label:'NVIDIA H100'},{value:'a10g',label:'NVIDIA A10G'},{value:'t4',label:'NVIDIA T4'},{value:'v100',label:'NVIDIA V100'}]} /></div>
          <div><Label>Cloud Provider</Label><Select value={cloud} onChange={setCloud} options={[{value:'aws',label:'AWS'},{value:'gcp',label:'Google Cloud'},{value:'azure',label:'Azure'}]} /></div>
          <div><Label>Number of GPUs</Label><Input type="number" value={numGpus} onChange={setNumGpus} /></div>
          <div><Label>Estimated training hours</Label><Input type="number" value={hours} onChange={setHours} /></div>
        </div>
      </Card>
      <Card>
        <h3 className="font-semibold mb-4">Cost Estimate</h3>
        <div className="space-y-3">
          <div className="flex justify-between py-2 border-b"><span>Price per GPU-hour</span><span>${(prices[gpu]?.[cloud] || 0).toFixed(2)}</span></div>
          <div className="flex justify-between py-2 border-b"><span>GPUs × Hours</span><span>{numGpus} × {hours} = {numGpus * hours}</span></div>
          <div className="flex justify-between py-3 text-lg font-bold"><span>Total Cost</span><span className="text-purple-deep">${totalCost.toFixed(2)}</span></div>
        </div>
      </Card>
    </div>
  )
}

// ============= TOOL 15: GPU Memory Calculator =============
function GpuMemoryCalculator() {
  const [params, setParams] = useState(7)
  const [precision, setPrecision] = useState('fp16')
  const [batchSize, setBatchSize] = useState(1)
  const [seqLen, setSeqLen] = useState(2048)
  const bytesPerParam: Record<string, number> = { fp32: 4, fp16: 2, bf16: 2, int8: 1, int4: 0.5 }
  const bpp = bytesPerParam[precision] || 2
  const modelMem = params * 1e9 * bpp / (1024 ** 3)
  const kvCache = batchSize * seqLen * params * 1e9 * 0.00000002
  const overhead = modelMem * 0.1
  const totalGb = modelMem + kvCache + overhead

  const gpus = [
    { name: 'RTX 4090', mem: 24 }, { name: 'A100 40GB', mem: 40 }, { name: 'A100 80GB', mem: 80 },
    { name: 'H100 80GB', mem: 80 }, { name: 'RTX 3090', mem: 24 }, { name: 'RTX 4080', mem: 16 },
  ]

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <Card>
        <h3 className="font-semibold mb-4">Model Configuration</h3>
        <div className="space-y-4">
          <div><Label>Model parameters (billions)</Label><Input type="number" value={params} onChange={setParams} step="0.1" /></div>
          <div><Label>Precision</Label><Select value={precision} onChange={setPrecision} options={[{value:'fp32',label:'FP32 (4 bytes)'},{value:'fp16',label:'FP16 (2 bytes)'},{value:'bf16',label:'BF16 (2 bytes)'},{value:'int8',label:'INT8 (1 byte)'},{value:'int4',label:'INT4 (0.5 bytes)'}]} /></div>
          <div><Label>Batch size</Label><Input type="number" value={batchSize} onChange={setBatchSize} /></div>
          <div><Label>Sequence length</Label><Input type="number" value={seqLen} onChange={setSeqLen} /></div>
        </div>
      </Card>
      <Card>
        <h3 className="font-semibold mb-4">Memory Estimate</h3>
        <div className="space-y-3">
          <div className="flex justify-between py-2 border-b"><span>Model weights</span><span>{modelMem.toFixed(2)} GB</span></div>
          <div className="flex justify-between py-2 border-b"><span>KV Cache (est.)</span><span>{kvCache.toFixed(2)} GB</span></div>
          <div className="flex justify-between py-2 border-b"><span>Overhead (~10%)</span><span>{overhead.toFixed(2)} GB</span></div>
          <div className="flex justify-between py-3 text-lg font-bold"><span>Total VRAM</span><span className="text-purple-deep">{totalGb.toFixed(2)} GB</span></div>
          <h4 className="font-medium mt-4 mb-2">GPU Compatibility</h4>
          <div className="space-y-1">{gpus.map(g => (
            <div key={g.name} className={`flex justify-between text-sm py-1 px-2 rounded ${totalGb <= g.mem ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-500'}`}>
              <span>{g.name} ({g.mem}GB)</span><span>{totalGb <= g.mem ? '✅ Fits' : '❌ Too small'}</span>
            </div>
          ))}</div>
        </div>
      </Card>
    </div>
  )
}

// ============= TOOL 16: Confusion Matrix Calculator =============
function ConfusionMatrixCalculator() {
  const [tp, setTp] = useState(85)
  const [tn, setTn] = useState(90)
  const [fp, setFp] = useState(10)
  const [fn, setFn] = useState(15)
  const total = tp + tn + fp + fn
  const accuracy = (tp + tn) / total
  const precision = tp / (tp + fp)
  const recall = tp / (tp + fn)
  const f1 = 2 * (precision * recall) / (precision + recall)
  const specificity = tn / (tn + fp)
  const mcc = (tp * tn - fp * fn) / Math.sqrt((tp + fp) * (tp + fn) * (tn + fp) * (tn + fn)) || 0

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <Card>
        <h3 className="font-semibold mb-4">Confusion Matrix</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-green-50 rounded-lg p-4"><Label>True Positives (TP)</Label><Input type="number" value={tp} onChange={setTp} /></div>
          <div className="bg-red-50 rounded-lg p-4"><Label>False Positives (FP)</Label><Input type="number" value={fp} onChange={setFp} /></div>
          <div className="bg-red-50 rounded-lg p-4"><Label>False Negatives (FN)</Label><Input type="number" value={fn} onChange={setFn} /></div>
          <div className="bg-green-50 rounded-lg p-4"><Label>True Negatives (TN)</Label><Input type="number" value={tn} onChange={setTn} /></div>
        </div>
      </Card>
      <Card>
        <h3 className="font-semibold mb-4">Metrics</h3>
        <div className="space-y-3">
          {[['Accuracy', accuracy], ['Precision', precision], ['Recall (Sensitivity)', recall], ['F1 Score', f1], ['Specificity', specificity], ['MCC', mcc]].map(([label, val]) => (
            <div key={label as string} className="flex justify-between py-2 border-b">
              <span>{label as string}</span>
              <span className="font-mono font-bold">{(val as number).toFixed(4)}</span>
            </div>
          ))}
          <div className="flex justify-between py-2 border-b"><span>Total samples</span><span>{total}</span></div>
        </div>
      </Card>
    </div>
  )
}

// ============= TOOL 17: ROC/AUC Explainer =============
function RocAucExplainer() {
  const [threshold, setThreshold] = useState(50)
  const t = threshold / 100
  const tpr = 1 - Math.pow(t, 2)
  const fpr = 1 - Math.pow(t, 1.5)
  const points = Array.from({ length: 101 }, (_, i) => { const th = i / 100; return { fpr: 1 - Math.pow(th, 1.5), tpr: 1 - Math.pow(th, 2) } })
  const auc = points.reduce((a, p, i) => i === 0 ? 0 : a + (points[i - 1].fpr - p.fpr) * (points[i - 1].tpr + p.tpr) / 2, 0)

  return (
    <div className="space-y-6">
      <Card>
        <h3 className="font-semibold mb-4">Interactive ROC Curve</h3>
        <div className="flex items-center gap-4 mb-4">
          <Label>Threshold: {threshold}%</Label>
          <input type="range" min={0} max={100} value={threshold} onChange={e => setThreshold(Number(e.target.value))} className="flex-1" />
        </div>
        <svg viewBox="0 0 320 320" className="w-full max-w-md mx-auto">
          <rect x="40" y="10" width="270" height="270" fill="#f9fafb" stroke="#e5e7eb" />
          <line x1="40" y1="280" x2="310" y2="10" stroke="#ddd" strokeDasharray="4" />
          {points.map((p, i) => i > 0 && <line key={i} x1={40 + points[i-1].fpr * 270} y1={280 - points[i-1].tpr * 270} x2={40 + p.fpr * 270} y2={280 - p.tpr * 270} stroke="#4A148C" strokeWidth="2" />)}
          <circle cx={40 + fpr * 270} cy={280 - tpr * 270} r="6" fill="#00BCD4" stroke="#fff" strokeWidth="2" />
          <text x="170" y="305" textAnchor="middle" fontSize="12" fill="#666">False Positive Rate</text>
          <text x="15" y="150" textAnchor="middle" fontSize="12" fill="#666" transform="rotate(-90,15,150)">True Positive Rate</text>
        </svg>
        <div className="grid grid-cols-3 gap-4 mt-4 text-center">
          <div className="bg-gray-50 rounded p-3"><div className="text-xs text-gray-500">AUC</div><div className="font-bold text-purple-deep">{auc.toFixed(3)}</div></div>
          <div className="bg-gray-50 rounded p-3"><div className="text-xs text-gray-500">TPR</div><div className="font-bold">{tpr.toFixed(3)}</div></div>
          <div className="bg-gray-50 rounded p-3"><div className="text-xs text-gray-500">FPR</div><div className="font-bold">{fpr.toFixed(3)}</div></div>
        </div>
      </Card>
      <Card>
        <h3 className="font-semibold mb-3">What is ROC/AUC?</h3>
        <div className="prose prose-sm max-w-none text-gray-600 space-y-2">
          <p><strong>ROC (Receiver Operating Characteristic)</strong> curve plots True Positive Rate vs False Positive Rate at various classification thresholds.</p>
          <p><strong>AUC (Area Under the Curve)</strong> summarizes the ROC curve into a single number. AUC = 1.0 means perfect classification, AUC = 0.5 means random guessing.</p>
          <p><strong>Threshold</strong> controls the decision boundary. Lower thresholds catch more positives but increase false alarms. Higher thresholds are more selective but may miss true positives.</p>
        </div>
      </Card>
    </div>
  )
}

// ============= TOOL 18: Bias Detection Checklist =============
function BiasDetectionChecklist() {
  const sections = [
    { title: 'Data Collection', items: ['Data sources represent diverse populations', 'Sampling methodology avoids selection bias', 'Historical biases in data are documented', 'Data collection respects privacy and consent', 'Underrepresented groups are adequately sampled'] },
    { title: 'Feature Engineering', items: ['Protected attributes (race, gender, age) are identified', 'Proxy variables for protected attributes are checked', 'Feature distributions are analyzed across groups', 'Correlations between features and protected attributes reviewed', 'Feature selection doesn\'t disproportionately affect groups'] },
    { title: 'Model Training', items: ['Training data is balanced across groups', 'Model performance is evaluated per demographic group', 'Fairness metrics are included in evaluation', 'Regularization against bias is considered', 'Alternative fair models are compared'] },
    { title: 'Evaluation', items: ['Disparate impact ratio is calculated', 'Equal opportunity difference is measured', 'Demographic parity is assessed', 'Error rates compared across groups', 'Calibration checked per group'] },
    { title: 'Deployment', items: ['Monitoring for bias drift is in place', 'Feedback mechanisms exist for affected users', 'Regular audits are scheduled', 'Bias mitigation strategies documented', 'Incident response plan for bias issues exists'] },
  ]
  const [checked, setChecked] = useState<Set<string>>(new Set())
  const toggle = (id: string) => { const s = new Set(checked); s.has(id) ? s.delete(id) : s.add(id); setChecked(s) }
  const total = sections.reduce((a, s) => a + s.items.length, 0)
  const pct = Math.round(checked.size / total * 100)

  return (
    <div className="space-y-6">
      <Card>
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold">Progress: {checked.size}/{total} ({pct}%)</h3>
          <Btn variant="secondary" onClick={() => setChecked(new Set())}><RotateCcw className="w-4 h-4" /> Reset</Btn>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3"><div className="h-3 rounded-full bg-gradient-to-r from-purple-deep to-cyan-electric transition-all" style={{ width: `${pct}%` }} /></div>
      </Card>
      {sections.map(s => (
        <Card key={s.title}>
          <h3 className="font-semibold mb-3">{s.title}</h3>
          <div className="space-y-2">
            {s.items.map(item => {
              const id = `${s.title}-${item}`
              return (
                <label key={id} className="flex items-start gap-3 cursor-pointer p-2 rounded hover:bg-gray-50">
                  <input type="checkbox" checked={checked.has(id)} onChange={() => toggle(id)} className="mt-1 rounded border-gray-300" />
                  <span className={`text-sm ${checked.has(id) ? 'text-gray-400 line-through' : 'text-gray-700'}`}>{item}</span>
                </label>
              )
            })}
          </div>
        </Card>
      ))}
    </div>
  )
}

// ============= TOOL 19: AI Ethics Assessment =============
function AiEthicsAssessment() {
  const questions = [
    { cat: 'Transparency', q: 'Can users understand how decisions are made?', options: ['Not at all', 'Partially', 'Mostly', 'Fully transparent'] },
    { cat: 'Transparency', q: 'Is there documentation explaining the AI system?', options: ['None', 'Basic', 'Detailed', 'Comprehensive'] },
    { cat: 'Fairness', q: 'Has the system been tested for bias across demographics?', options: ['Not tested', 'Informally', 'Standard tests', 'Rigorous auditing'] },
    { cat: 'Fairness', q: 'Are there mechanisms to address unfair outcomes?', options: ['None', 'Manual review', 'Automated flags', 'Full remediation system'] },
    { cat: 'Privacy', q: 'How is user data handled?', options: ['No policy', 'Basic compliance', 'Strong protections', 'Privacy-by-design'] },
    { cat: 'Privacy', q: 'Can users access, modify, or delete their data?', options: ['No', 'Limited', 'Most operations', 'Full control'] },
    { cat: 'Safety', q: 'Are there safeguards against harmful outputs?', options: ['None', 'Basic filters', 'Multi-layer safety', 'Comprehensive safety system'] },
    { cat: 'Safety', q: 'Is there human oversight for critical decisions?', options: ['None', 'Optional', 'Required for high-risk', 'Always available'] },
    { cat: 'Accountability', q: 'Is there a clear owner/team responsible for the AI?', options: ['No', 'Informal', 'Designated team', 'Full governance structure'] },
    { cat: 'Accountability', q: 'Are regular audits conducted?', options: ['Never', 'Annually', 'Quarterly', 'Continuous monitoring'] },
  ]
  const [answers, setAnswers] = useState<number[]>(new Array(questions.length).fill(-1))
  const setAnswer = (i: number, v: number) => { const a = [...answers]; a[i] = v; setAnswers(a) }
  const answered = answers.filter(a => a >= 0).length
  const score = answered > 0 ? Math.round(answers.filter(a => a >= 0).reduce((a, v) => a + v, 0) / (answered * 3) * 100) : 0
  const getGrade = (s: number) => s >= 80 ? 'A' : s >= 60 ? 'B' : s >= 40 ? 'C' : s >= 20 ? 'D' : 'F'

  return (
    <div className="space-y-6">
      {answered === questions.length && (
        <Card>
          <div className="text-center">
            <div className="text-6xl font-bold text-purple-deep mb-2">{getGrade(score)}</div>
            <div className="text-xl">Ethics Score: {score}/100</div>
            <p className="text-gray-500 mt-2">{score >= 80 ? 'Excellent ethical practices!' : score >= 60 ? 'Good foundation, room for improvement.' : score >= 40 ? 'Significant improvements needed.' : 'Critical ethical concerns to address.'}</p>
          </div>
        </Card>
      )}
      {questions.map((q, i) => (
        <Card key={i}>
          <div className="text-xs text-purple-deep font-medium mb-1">{q.cat}</div>
          <p className="font-medium mb-3">{q.q}</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {q.options.map((opt, j) => (
              <button key={j} onClick={() => setAnswer(i, j)} className={`px-3 py-2 rounded-lg text-xs text-center transition-colors ${answers[i] === j ? 'bg-purple-deep text-white' : 'bg-gray-100 hover:bg-gray-200'}`}>{opt}</button>
            ))}
          </div>
        </Card>
      ))}
    </div>
  )
}

// ============= TOOL 20: ML Flowchart =============
function MlFlowchart() {
  const [step, setStep] = useState(0)
  const flow = [
    { q: 'What type of output do you need?', opts: [{ label: 'A category/label', next: 1 }, { label: 'A continuous number', next: 2 }, { label: 'Groups/clusters', next: 3 }, { label: 'Reduce dimensions', next: 4 }] },
    { q: 'Do you have labeled training data?', opts: [{ label: 'Yes, labeled data', next: 5 }, { label: 'No labeled data', next: 3 }] },
    { q: 'How much data do you have?', opts: [{ label: 'Small (<1K rows)', next: 6 }, { label: 'Medium (1K-100K)', next: 7 }, { label: 'Large (>100K)', next: 8 }] },
    { q: '', result: '🎯 Clustering', rec: 'Try K-Means for simple clustering, DBSCAN for density-based, or Hierarchical for nested groups. Use silhouette score to evaluate.', opts: [] },
    { q: '', result: '📐 Dimensionality Reduction', rec: 'Use PCA for linear reduction, t-SNE for visualization, or UMAP for general-purpose. Consider autoencoders for non-linear reduction.', opts: [] },
    { q: 'How many classes?', opts: [{ label: 'Binary (2 classes)', next: 9 }, { label: 'Multi-class (3+)', next: 10 }] },
    { q: '', result: '📊 Linear Regression', rec: 'Start with Linear Regression. If underfitting, try Polynomial features or Ridge/Lasso regularization. Consider Decision Trees for non-linear relationships.', opts: [] },
    { q: '', result: '🌲 Gradient Boosting', rec: 'Try XGBoost or LightGBM for best performance. Random Forest is a great baseline. Use cross-validation for hyperparameter tuning.', opts: [] },
    { q: '', result: '🧠 Neural Networks', rec: 'Deep learning excels with large data. Try a simple MLP first, then consider architectures suited to your data type (CNN for images, RNN/Transformer for sequences).', opts: [] },
    { q: '', result: '✅ Logistic Regression / SVM', rec: 'Logistic Regression is interpretable and fast. SVM works well with clear margins. For more power, try Random Forest or XGBoost. Consider class imbalance handling.', opts: [] },
    { q: '', result: '🎯 Random Forest / XGBoost', rec: 'Ensemble methods handle multi-class well. Use Random Forest for baseline, XGBoost for better performance. One-vs-rest SVM is another option.', opts: [] },
  ]
  const current = flow[step]

  return (
    <Card>
      {current.result ? (
        <div className="text-center py-8">
          <div className="text-4xl mb-4">{current.result.split(' ')[0]}</div>
          <h3 className="text-2xl font-bold mb-4">{current.result.replace(/^[^\s]+\s/, '')}</h3>
          <p className="text-gray-600 max-w-lg mx-auto mb-6">{current.rec}</p>
          <Btn onClick={() => setStep(0)}><RotateCcw className="w-4 h-4" /> Start Over</Btn>
        </div>
      ) : (
        <div className="py-8">
          <div className="text-center mb-8">
            <p className="text-xs text-gray-400 mb-2">Step {step + 1}</p>
            <h3 className="text-xl font-bold">{current.q}</h3>
          </div>
          <div className="grid sm:grid-cols-2 gap-4 max-w-lg mx-auto">
            {current.opts.map((opt, i) => (
              <button key={i} onClick={() => setStep(opt.next)} className="p-4 border-2 border-gray-200 rounded-xl hover:border-purple-deep hover:bg-purple-deep/5 transition-all text-left font-medium">{opt.label}</button>
            ))}
          </div>
          {step > 0 && <div className="text-center mt-6"><button onClick={() => setStep(0)} className="text-sm text-gray-400 hover:text-gray-600">← Start over</button></div>}
        </div>
      )}
    </Card>
  )
}

// ============= TOOL 21: Feature Importance Ranker =============
function FeatureImportanceRanker() {
  const [features, setFeatures] = useState('age,income,education_level,years_experience,location_score')
  const [values, setValues] = useState('0.85,0.72,0.65,0.91,0.43')
  const parsed = features.split(',').map((f, i) => ({ name: f.trim(), score: parseFloat(values.split(',')[i]) || 0 })).sort((a, b) => b.score - a.score)
  const maxScore = Math.max(...parsed.map(p => p.score), 1)

  return (
    <div className="space-y-6">
      <Card>
        <div className="space-y-4">
          <div><Label>Feature names (comma-separated)</Label><Input value={features} onChange={setFeatures} /></div>
          <div><Label>Importance scores (comma-separated, 0-1)</Label><Input value={values} onChange={setValues} /></div>
        </div>
      </Card>
      <Card>
        <h3 className="font-semibold mb-4">Feature Importance Ranking</h3>
        <div className="space-y-3">
          {parsed.map((f, i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="w-6 text-sm text-gray-400 font-mono">#{i + 1}</span>
              <span className="w-40 text-sm font-medium truncate">{f.name}</span>
              <div className="flex-1 bg-gray-100 rounded-full h-6 relative">
                <div className="h-6 rounded-full bg-gradient-to-r from-purple-deep to-cyan-electric transition-all" style={{ width: `${(f.score / maxScore) * 100}%` }} />
              </div>
              <span className="w-16 text-sm text-right font-mono">{f.score.toFixed(3)}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

// ============= TOOL 22: Data Augmentation Guide =============
function DataAugmentationGuide() {
  const [dataType, setDataType] = useState('image')
  const techniques: Record<string, { name: string; desc: string; example: string }[]> = {
    image: [
      { name: 'Horizontal Flip', desc: 'Mirror the image horizontally. Works for most tasks except those sensitive to orientation.', example: 'transform.RandomHorizontalFlip(p=0.5)' },
      { name: 'Random Rotation', desc: 'Rotate image by random angle. Good for rotation-invariant tasks.', example: 'transform.RandomRotation(degrees=15)' },
      { name: 'Color Jitter', desc: 'Randomly adjust brightness, contrast, saturation, and hue.', example: 'transform.ColorJitter(brightness=0.2, contrast=0.2)' },
      { name: 'Random Crop', desc: 'Crop random portions of the image. Forces model to learn from partial views.', example: 'transform.RandomResizedCrop(224, scale=(0.8, 1.0))' },
      { name: 'Gaussian Blur', desc: 'Apply random blur to simulate camera focus variations.', example: 'transform.GaussianBlur(kernel_size=3)' },
      { name: 'Cutout/Erasing', desc: 'Randomly erase rectangular regions. Improves robustness to occlusion.', example: 'transform.RandomErasing(p=0.5)' },
      { name: 'Mixup', desc: 'Blend two training images and their labels. Powerful regularization technique.', example: 'mixed = λ*img1 + (1-λ)*img2' },
    ],
    text: [
      { name: 'Synonym Replacement', desc: 'Replace words with synonyms to create variations.', example: '"The quick brown fox" → "The fast brown fox"' },
      { name: 'Random Insertion', desc: 'Insert random synonyms of existing words at random positions.', example: '"I love coding" → "I really love coding"' },
      { name: 'Random Swap', desc: 'Randomly swap the positions of two words.', example: '"I love coding" → "love I coding"' },
      { name: 'Random Deletion', desc: 'Randomly remove words with a probability p.', example: '"The quick brown fox" → "The brown fox"' },
      { name: 'Back Translation', desc: 'Translate to another language and back to create paraphrases.', example: 'EN→FR→EN: "How are you?" → "Comment allez-vous?" → "How do you do?"' },
      { name: 'Contextual Word Embedding', desc: 'Use BERT/GPT to replace words with contextually similar alternatives.', example: 'Use masked language model to suggest replacements' },
    ],
    tabular: [
      { name: 'SMOTE', desc: 'Synthetic Minority Oversampling. Creates synthetic samples for minority classes.', example: 'from imblearn.over_sampling import SMOTE' },
      { name: 'Noise Injection', desc: 'Add Gaussian noise to numerical features.', example: 'X_aug = X + np.random.normal(0, 0.01, X.shape)' },
      { name: 'Feature Crossover', desc: 'Create new samples by mixing features from two existing samples.', example: 'new_sample = α*sample1 + (1-α)*sample2' },
      { name: 'Bootstrap Sampling', desc: 'Sample with replacement to create new training sets.', example: 'np.random.choice(data, size=len(data), replace=True)' },
      { name: 'Random Feature Masking', desc: 'Randomly set features to zero or mean value during training.', example: 'mask = np.random.binomial(1, 0.9, X.shape); X_aug = X * mask' },
    ],
  }

  return (
    <div className="space-y-6">
      <Card>
        <div className="flex gap-2">
          {['image', 'text', 'tabular'].map(t => (
            <button key={t} onClick={() => setDataType(t)} className={`px-4 py-2 rounded-lg text-sm font-medium ${dataType === t ? 'bg-purple-deep text-white' : 'bg-gray-100 hover:bg-gray-200'}`}>{t.charAt(0).toUpperCase() + t.slice(1)}</button>
          ))}
        </div>
      </Card>
      {techniques[dataType]?.map((t, i) => (
        <Card key={i}>
          <h4 className="font-semibold text-purple-deep">{t.name}</h4>
          <p className="text-sm text-gray-600 mt-1">{t.desc}</p>
          <pre className="bg-gray-50 rounded p-3 text-xs mt-2 font-mono overflow-x-auto">{t.example}</pre>
        </Card>
      ))}
    </div>
  )
}

// ============= TOOL 23: Hyperparameter Tuning Guide =============
function HyperparameterTuningGuide() {
  const [algo, setAlgo] = useState('rf')
  const configs: Record<string, { name: string; params: { name: string; desc: string; range: string; tip: string }[] }> = {
    rf: { name: 'Random Forest', params: [
      { name: 'n_estimators', desc: 'Number of trees', range: '100-1000', tip: 'More trees = better but slower. 500 is a good default.' },
      { name: 'max_depth', desc: 'Max tree depth', range: '5-50 or None', tip: 'Deeper trees fit more but risk overfitting. Try None first.' },
      { name: 'min_samples_split', desc: 'Min samples to split', range: '2-20', tip: 'Higher values prevent overfitting on small clusters.' },
      { name: 'max_features', desc: 'Features per split', range: 'sqrt, log2, 0.3-0.8', tip: 'sqrt is a good default for classification.' },
    ]},
    xgb: { name: 'XGBoost', params: [
      { name: 'learning_rate', desc: 'Step size shrinkage', range: '0.01-0.3', tip: 'Lower = better generalization but needs more trees.' },
      { name: 'max_depth', desc: 'Max tree depth', range: '3-10', tip: '6 is default. Higher risks overfitting.' },
      { name: 'n_estimators', desc: 'Number of boosting rounds', range: '100-10000', tip: 'Use early stopping to find optimal.' },
      { name: 'subsample', desc: 'Row sampling ratio', range: '0.5-1.0', tip: 'Lower values add regularization.' },
      { name: 'colsample_bytree', desc: 'Feature sampling ratio', range: '0.5-1.0', tip: 'Reduces overfitting on high-dim data.' },
    ]},
    nn: { name: 'Neural Network', params: [
      { name: 'learning_rate', desc: 'Optimizer step size', range: '1e-5 to 1e-2', tip: 'Start with 1e-3 for Adam. Use learning rate schedulers.' },
      { name: 'batch_size', desc: 'Training batch size', range: '16-512', tip: 'Larger = faster but may generalize worse. 32 is a good start.' },
      { name: 'hidden_layers', desc: 'Network architecture', range: '1-10 layers', tip: 'Start small, increase if underfitting.' },
      { name: 'dropout', desc: 'Dropout rate', range: '0.1-0.5', tip: '0.2-0.3 is typical. Increase if overfitting.' },
      { name: 'weight_decay', desc: 'L2 regularization', range: '1e-5 to 1e-2', tip: 'Helps prevent overfitting. Start with 1e-4.' },
    ]},
    svm: { name: 'SVM', params: [
      { name: 'C', desc: 'Regularization parameter', range: '0.01-100', tip: 'Higher C = less regularization. Use log scale for search.' },
      { name: 'kernel', desc: 'Kernel function', range: 'rbf, linear, poly', tip: 'RBF is most versatile. Linear for high-dim data.' },
      { name: 'gamma', desc: 'Kernel coefficient', range: 'scale, auto, 0.001-1', tip: 'Only for RBF/poly. Higher = more complex boundaries.' },
    ]},
  }
  const cfg = configs[algo]

  return (
    <div className="space-y-6">
      <Card>
        <Label>Select Algorithm</Label>
        <div className="flex flex-wrap gap-2 mt-2">
          {Object.entries(configs).map(([k, v]) => (
            <button key={k} onClick={() => setAlgo(k)} className={`px-4 py-2 rounded-lg text-sm font-medium ${algo === k ? 'bg-purple-deep text-white' : 'bg-gray-100 hover:bg-gray-200'}`}>{v.name}</button>
          ))}
        </div>
      </Card>
      <h3 className="text-xl font-semibold">{cfg.name} Hyperparameters</h3>
      {cfg.params.map((p, i) => (
        <Card key={i}>
          <div className="flex justify-between items-start">
            <div>
              <h4 className="font-mono font-semibold text-purple-deep">{p.name}</h4>
              <p className="text-sm text-gray-600">{p.desc}</p>
            </div>
            <span className="bg-gray-100 px-3 py-1 rounded text-xs font-mono">{p.range}</span>
          </div>
          <p className="text-sm mt-2 bg-cyan-electric/5 border border-cyan-electric/20 rounded p-2 text-cyan-dark">💡 {p.tip}</p>
        </Card>
      ))}
    </div>
  )
}

// ============= TOOL 24: AI Glossary =============
function AiGlossary() {
  const [search, setSearch] = useState('')
  const terms: [string, string][] = [
    ['Accuracy', 'The proportion of correct predictions among the total number of predictions made.'],
    ['Activation Function', 'A mathematical function applied to the output of a neural network node, introducing non-linearity (e.g., ReLU, sigmoid, tanh).'],
    ['Adam Optimizer', 'An adaptive learning rate optimization algorithm combining momentum and RMSProp, widely used for training deep learning models.'],
    ['Adversarial Examples', 'Inputs intentionally modified to cause a machine learning model to make incorrect predictions while appearing normal to humans.'],
    ['Agent', 'An AI system that perceives its environment and takes actions to achieve goals, often using reinforcement learning.'],
    ['Alignment', 'The challenge of ensuring AI systems behave in accordance with human values and intentions.'],
    ['Anomaly Detection', 'Identifying unusual patterns or outliers in data that do not conform to expected behavior.'],
    ['Attention Mechanism', 'A technique allowing neural networks to focus on relevant parts of the input when producing output, key to transformer architecture.'],
    ['AUC', 'Area Under the ROC Curve; a metric summarizing classifier performance across all thresholds (0.5=random, 1.0=perfect).'],
    ['Autoencoder', 'A neural network trained to reconstruct its input, learning compressed representations in the bottleneck layer.'],
    ['AutoML', 'Automated Machine Learning; tools and techniques that automate the ML pipeline including feature engineering, model selection, and tuning.'],
    ['Backpropagation', 'The algorithm for computing gradients of the loss function with respect to network weights, enabling gradient descent optimization.'],
    ['Bagging', 'Bootstrap Aggregating; an ensemble method that trains multiple models on random subsets of data and averages predictions.'],
    ['Batch Normalization', 'A technique that normalizes layer inputs during training, improving stability and speed of deep network training.'],
    ['Batch Size', 'The number of training examples processed together before updating model weights.'],
    ['Bayesian Optimization', 'A sequential optimization strategy using probabilistic models to efficiently find optimal hyperparameters.'],
    ['BERT', 'Bidirectional Encoder Representations from Transformers; a pre-trained language model by Google for NLP tasks.'],
    ['Bias (ML)', 'Systematic error in predictions, or prejudice in data/models that leads to unfair outcomes for certain groups.'],
    ['Bias-Variance Tradeoff', 'The tension between a model\'s ability to fit training data (low bias) and generalize to new data (low variance).'],
    ['Boosting', 'An ensemble method that trains models sequentially, each focusing on examples the previous models got wrong.'],
    ['Catastrophic Forgetting', 'When a neural network loses previously learned knowledge upon training on new data.'],
    ['Chain-of-Thought', 'A prompting technique where the model is encouraged to show reasoning steps before giving a final answer.'],
    ['Classification', 'Predicting which category or class an input belongs to from a predefined set of classes.'],
    ['Clustering', 'Grouping similar data points together without predefined labels; an unsupervised learning task.'],
    ['CNN', 'Convolutional Neural Network; architecture using convolutional layers, excellent for image and spatial data processing.'],
    ['Computer Vision', 'AI field focused on enabling computers to interpret and understand visual information from images and video.'],
    ['Confusion Matrix', 'A table showing true positives, false positives, true negatives, and false negatives for classification evaluation.'],
    ['Constitutional AI', 'An approach to training AI systems using a set of principles (constitution) to guide behavior without extensive human feedback.'],
    ['Contrastive Learning', 'A self-supervised learning approach that learns representations by comparing similar and dissimilar pairs.'],
    ['Cosine Similarity', 'A metric measuring the cosine of the angle between two vectors, commonly used for text similarity.'],
    ['Cross-Entropy Loss', 'A loss function measuring the difference between predicted probability distributions and true labels.'],
    ['Cross-Validation', 'A technique for evaluating model performance by splitting data into multiple train/test folds.'],
    ['CUDA', 'NVIDIA\'s parallel computing platform enabling GPU-accelerated computing for deep learning.'],
    ['Data Augmentation', 'Techniques to artificially increase training data size by creating modified versions of existing data.'],
    ['Data Drift', 'When the distribution of production data changes compared to training data, potentially degrading model performance.'],
    ['Data Leakage', 'When information from outside the training set inappropriately influences the model, leading to overly optimistic evaluation.'],
    ['Decision Tree', 'A model that makes predictions by learning a series of if-then rules from data features.'],
    ['Deep Learning', 'A subset of ML using neural networks with many layers to learn hierarchical representations of data.'],
    ['Diffusion Model', 'A generative model that learns to create data by gradually denoising random noise (e.g., Stable Diffusion, DALL-E).'],
    ['Dimensionality Reduction', 'Techniques to reduce the number of features while preserving important information (PCA, t-SNE, UMAP).'],
    ['Discriminator', 'In GANs, the network that distinguishes between real and generated data.'],
    ['Dropout', 'A regularization technique that randomly deactivates neurons during training to prevent overfitting.'],
    ['Embedding', 'A dense vector representation of data (words, images, etc.) in a continuous vector space.'],
    ['Encoder-Decoder', 'An architecture where an encoder compresses input and a decoder generates output, used in translation and generation.'],
    ['Ensemble Methods', 'Techniques combining multiple models to improve prediction accuracy and robustness.'],
    ['Epoch', 'One complete pass through the entire training dataset during model training.'],
    ['Explainability', 'The ability to understand and interpret how a model makes its predictions.'],
    ['F1 Score', 'The harmonic mean of precision and recall, providing a balanced measure of classification performance.'],
    ['Feature', 'An individual measurable property of the data used as input to a machine learning model.'],
    ['Feature Engineering', 'The process of creating, selecting, and transforming features to improve model performance.'],
    ['Feature Extraction', 'Automatically learning useful representations from raw data, often using pre-trained neural networks.'],
    ['Federated Learning', 'Training ML models across distributed devices while keeping data local for privacy.'],
    ['Few-Shot Learning', 'The ability to learn from very few examples, often using pre-trained models and prompting techniques.'],
    ['Fine-Tuning', 'Adapting a pre-trained model to a specific task by training on task-specific data.'],
    ['Foundation Model', 'A large model trained on broad data that can be adapted to many downstream tasks (e.g., GPT, BERT).'],
    ['GAN', 'Generative Adversarial Network; two networks (generator and discriminator) competing to generate realistic data.'],
    ['Generalization', 'A model\'s ability to perform well on unseen data, not just the training set.'],
    ['Generative AI', 'AI systems that can create new content such as text, images, music, or code.'],
    ['Gradient', 'The vector of partial derivatives indicating the direction and rate of steepest increase of the loss function.'],
    ['Gradient Descent', 'An optimization algorithm that iteratively adjusts parameters in the direction that reduces the loss function.'],
    ['Gradient Vanishing/Exploding', 'Problems in deep networks where gradients become too small or too large during backpropagation.'],
    ['Graph Neural Network', 'Neural networks designed to operate on graph-structured data, capturing relationships between entities.'],
    ['Grounding', 'Connecting AI outputs to verifiable sources of information to reduce hallucinations.'],
    ['Guardrails', 'Safety mechanisms that constrain AI system behavior to prevent harmful or undesired outputs.'],
    ['Hallucination', 'When an AI model generates plausible-sounding but factually incorrect or fabricated information.'],
    ['Hyperparameter', 'A configuration value set before training (learning rate, batch size) as opposed to parameters learned during training.'],
    ['Image Classification', 'Assigning a label to an entire image from a predefined set of categories.'],
    ['Inference', 'Using a trained model to make predictions on new data (as opposed to training).'],
    ['Information Retrieval', 'The process of finding relevant information from a large collection, fundamental to search engines and RAG.'],
    ['In-Context Learning', 'A model\'s ability to learn from examples provided in the prompt without updating weights.'],
    ['K-Means', 'A clustering algorithm that partitions data into K groups based on distance to cluster centroids.'],
    ['K-Nearest Neighbors', 'A simple algorithm that classifies based on the majority label of the K closest training examples.'],
    ['Knowledge Distillation', 'Training a smaller model to mimic a larger model\'s behavior, compressing knowledge for efficiency.'],
    ['Knowledge Graph', 'A structured representation of entities and their relationships, used for reasoning and information retrieval.'],
    ['Label', 'The target variable or ground truth associated with training data in supervised learning.'],
    ['Language Model', 'A model trained to predict the probability of sequences of words, forming the basis of modern NLP.'],
    ['Latent Space', 'A compressed representation space where similar inputs map to nearby points.'],
    ['Learning Rate', 'A hyperparameter controlling how much model weights are updated during each training step.'],
    ['LORA', 'Low-Rank Adaptation; a parameter-efficient fine-tuning method that adds small trainable matrices to frozen model weights.'],
    ['Loss Function', 'A function measuring how far model predictions are from true values, guiding the optimization process.'],
    ['LSTM', 'Long Short-Term Memory; a recurrent neural network architecture with gates for handling long-range dependencies.'],
    ['MAE', 'Mean Absolute Error; the average of absolute differences between predictions and actual values.'],
    ['MCC', 'Matthews Correlation Coefficient; a balanced measure for binary classification accounting for all confusion matrix values.'],
    ['Meta-Learning', 'Learning to learn; developing models that can quickly adapt to new tasks with minimal data.'],
    ['MLOps', 'Practices for deploying, monitoring, and maintaining ML models in production environments.'],
    ['Model Compression', 'Techniques to reduce model size and computation (pruning, quantization, distillation) for deployment.'],
    ['Momentum', 'An optimization technique that accelerates gradient descent by accumulating past gradients.'],
    ['Multi-Head Attention', 'Running multiple attention operations in parallel, allowing the model to attend to different aspects simultaneously.'],
    ['Multi-Modal', 'AI systems that can process and integrate multiple types of data (text, images, audio, video).'],
    ['NER', 'Named Entity Recognition; identifying and classifying named entities (people, places, organizations) in text.'],
    ['Neural Architecture Search', 'Automated methods for finding optimal neural network architectures.'],
    ['Neural Network', 'A computing system inspired by biological neural networks, composed of interconnected nodes organized in layers.'],
    ['NLP', 'Natural Language Processing; AI field focused on enabling computers to understand and generate human language.'],
    ['Normalization', 'Scaling features to a standard range to improve training stability and convergence.'],
    ['Object Detection', 'Identifying and locating objects within images, providing bounding boxes and class labels.'],
    ['One-Hot Encoding', 'Representing categorical variables as binary vectors where only one element is 1.'],
    ['Optimizer', 'The algorithm used to update model parameters during training (SGD, Adam, AdaGrad, etc.).'],
    ['Overfitting', 'When a model learns training data too well, including noise, and performs poorly on new data.'],
    ['Parameter', 'A value learned by the model during training (weights, biases) as opposed to hyperparameters.'],
    ['PCA', 'Principal Component Analysis; a dimensionality reduction technique finding directions of maximum variance.'],
    ['Perceptron', 'The simplest neural network unit, computing a weighted sum of inputs plus bias with an activation function.'],
    ['Perplexity', 'A measure of how well a language model predicts text; lower perplexity indicates better prediction.'],
    ['Pipeline', 'A sequence of data processing and model training steps chained together for reproducibility.'],
    ['Positional Encoding', 'Adding position information to input embeddings in transformers since they lack inherent sequence order.'],
    ['Pre-Training', 'Training a model on a large general dataset before fine-tuning on a specific task.'],
    ['Precision', 'Of all positive predictions, the proportion that are actually correct (TP / (TP + FP)).'],
    ['Prompt Engineering', 'Designing effective prompts to elicit desired behavior from language models.'],
    ['Pruning', 'Removing unnecessary parameters or connections from neural networks to reduce size and computation.'],
    ['Quantization', 'Reducing the precision of model weights (e.g., FP32 to INT8) to decrease size and increase speed.'],
    ['R-Squared', 'Coefficient of determination; the proportion of variance in the dependent variable explained by the model.'],
    ['RAG', 'Retrieval-Augmented Generation; combining information retrieval with language generation for grounded responses.'],
    ['Random Forest', 'An ensemble of decision trees, each trained on a random subset of data and features.'],
    ['Recall', 'Of all actual positives, the proportion correctly identified by the model (TP / (TP + FN)).'],
    ['Recommendation System', 'A system that suggests items to users based on preferences, behavior, or content similarity.'],
    ['Recurrent Neural Network', 'A neural network with connections that form cycles, processing sequential data like text and time series.'],
    ['Regression', 'Predicting a continuous numerical value rather than a category.'],
    ['Regularization', 'Techniques to prevent overfitting by adding constraints or penalties (L1, L2, dropout, early stopping).'],
    ['Reinforcement Learning', 'Learning through trial and error by receiving rewards or penalties for actions in an environment.'],
    ['RLHF', 'Reinforcement Learning from Human Feedback; fine-tuning models using human preference judgments.'],
    ['RNN', 'Recurrent Neural Network; processes sequential data by maintaining hidden state across time steps.'],
    ['ROC Curve', 'A plot of True Positive Rate vs False Positive Rate at various classification thresholds.'],
    ['Semantic Search', 'Search based on meaning rather than keyword matching, typically using embeddings.'],
    ['Semi-Supervised Learning', 'Learning from a combination of labeled and unlabeled data.'],
    ['Sentiment Analysis', 'Determining the emotional tone or opinion expressed in text (positive, negative, neutral).'],
    ['Sequence-to-Sequence', 'A model architecture that transforms one sequence into another (translation, summarization).'],
    ['SGD', 'Stochastic Gradient Descent; updating parameters using one or a few samples at a time.'],
    ['SHAP', 'SHapley Additive exPlanations; a method for explaining individual predictions based on game theory.'],
    ['Softmax', 'A function converting a vector of values into a probability distribution, used in classification output layers.'],
    ['Stable Diffusion', 'An open-source diffusion model for generating images from text descriptions.'],
    ['Supervised Learning', 'Training a model on labeled data where the correct output is known for each input.'],
    ['SVM', 'Support Vector Machine; a classifier finding the optimal hyperplane to separate classes with maximum margin.'],
    ['Synthetic Data', 'Artificially generated data that mimics real data properties, used for training and privacy.'],
    ['t-SNE', 'A dimensionality reduction technique for visualizing high-dimensional data in 2D or 3D.'],
    ['Temperature', 'A parameter controlling randomness in model outputs; higher = more random, lower = more deterministic.'],
    ['TensorFlow', 'An open-source deep learning framework developed by Google.'],
    ['Tokenization', 'Breaking text into smaller units (tokens) for processing by language models.'],
    ['Top-K Sampling', 'A text generation strategy that samples from the K most likely next tokens.'],
    ['Top-P Sampling', 'Nucleus sampling; selecting from the smallest set of tokens whose cumulative probability exceeds P.'],
    ['Transfer Learning', 'Applying knowledge from one task/domain to improve performance on a different but related task.'],
    ['Transformer', 'A neural network architecture based on self-attention, forming the basis of modern NLP and vision models.'],
    ['UMAP', 'Uniform Manifold Approximation and Projection; a fast dimensionality reduction technique for visualization.'],
    ['Underfitting', 'When a model is too simple to capture patterns in the data, performing poorly on both training and test data.'],
    ['Unsupervised Learning', 'Learning patterns from unlabeled data without explicit target variables.'],
    ['Validation Set', 'A held-out portion of data used to evaluate model performance during training and tune hyperparameters.'],
    ['VAE', 'Variational Autoencoder; a generative model learning a probabilistic latent space for generating new data.'],
    ['Vanishing Gradient', 'When gradients become extremely small during backpropagation in deep networks, slowing learning.'],
    ['Vector Database', 'A database optimized for storing and querying high-dimensional embedding vectors for similarity search.'],
    ['Vision Transformer', 'Applying transformer architecture to image data by treating image patches as tokens.'],
    ['Weight', 'A trainable parameter in a neural network that determines the strength of connections between neurons.'],
    ['Word Embedding', 'Dense vector representation of words capturing semantic meaning (Word2Vec, GloVe, FastText).'],
    ['XGBoost', 'Extreme Gradient Boosting; a highly efficient implementation of gradient boosting for structured data.'],
    ['Zero-Shot Learning', 'Making predictions for classes or tasks not seen during training, often using large pre-trained models.'],
  ]
  const filtered = terms.filter(([t, d]) => t.toLowerCase().includes(search.toLowerCase()) || d.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="space-y-4">
      <Card>
        <Input value={search} onChange={setSearch} placeholder="Search 140+ AI/ML terms..." />
        <p className="text-xs text-gray-400 mt-2">{filtered.length} terms found</p>
      </Card>
      <div className="space-y-2">
        {filtered.map(([term, def]) => (
          <Card key={term} className="!p-4">
            <h4 className="font-semibold text-purple-deep">{term}</h4>
            <p className="text-sm text-gray-600 mt-1">{def}</p>
          </Card>
        ))}
      </div>
    </div>
  )
}

// ============= TOOL 25: AI Career Path Explorer =============
function AiCareerPathExplorer() {
  const [selected, setSelected] = useState(0)
  const careers = [
    { title: 'ML Engineer', salary: '$130K-$200K', desc: 'Build and deploy machine learning models in production.', skills: ['Python', 'TensorFlow/PyTorch', 'MLOps', 'Docker/K8s', 'SQL', 'Cloud (AWS/GCP)'], path: ['Learn Python & Math → ML courses → Build projects → Deploy models → MLOps'] },
    { title: 'Data Scientist', salary: '$120K-$180K', desc: 'Extract insights from data using statistical analysis and ML.', skills: ['Python/R', 'Statistics', 'SQL', 'Visualization', 'ML Algorithms', 'Communication'], path: ['Statistics foundation → Python/R → SQL → ML → Domain expertise → Portfolio'] },
    { title: 'AI Research Scientist', salary: '$150K-$300K+', desc: 'Advance the state of the art in AI through novel research.', skills: ['PhD (typically)', 'Deep Learning', 'Mathematics', 'Research Methods', 'Publishing', 'PyTorch'], path: ['Math/CS degree → PhD → Publications → Research lab → Open-source contributions'] },
    { title: 'NLP Engineer', salary: '$140K-$210K', desc: 'Specialize in language understanding and generation systems.', skills: ['Python', 'Transformers', 'HuggingFace', 'Linguistics', 'LLM Fine-tuning', 'RAG'], path: ['NLP fundamentals → BERT/GPT → Fine-tuning → RAG systems → Production deployment'] },
    { title: 'Computer Vision Engineer', salary: '$135K-$200K', desc: 'Build systems that understand and process visual information.', skills: ['Python', 'OpenCV', 'CNNs', 'Object Detection', 'Image Processing', 'Edge Deployment'], path: ['Image processing → CNNs → Detection/Segmentation → GANs → Real-time systems'] },
    { title: 'MLOps Engineer', salary: '$130K-$190K', desc: 'Build infrastructure for training, deploying, and monitoring ML models.', skills: ['Python', 'Docker/K8s', 'CI/CD', 'Cloud', 'ML Pipelines', 'Monitoring'], path: ['DevOps foundation → ML basics → ML pipelines → Model serving → Monitoring'] },
    { title: 'AI Product Manager', salary: '$140K-$220K', desc: 'Define and manage AI-powered product features and strategy.', skills: ['Product Management', 'ML Concepts', 'User Research', 'Data Analysis', 'Communication', 'Strategy'], path: ['PM experience → AI/ML literacy → AI product projects → Cross-functional leadership'] },
    { title: 'Prompt Engineer', salary: '$100K-$180K', desc: 'Design and optimize prompts for large language models.', skills: ['LLM Knowledge', 'Prompt Design', 'Testing/Eval', 'Domain Expertise', 'Technical Writing', 'API Integration'], path: ['LLM familiarity → Prompt techniques → Evaluation → System design → Specialization'] },
  ]
  const c = careers[selected]

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <div className="space-y-2">
        {careers.map((career, i) => (
          <button key={i} onClick={() => setSelected(i)} className={`w-full text-left p-4 rounded-xl border transition-all ${selected === i ? 'border-purple-deep bg-purple-deep/5' : 'border-gray-200 hover:border-gray-300'}`}>
            <div className="font-semibold">{career.title}</div>
            <div className="text-sm text-cyan-dark">{career.salary}</div>
          </button>
        ))}
      </div>
      <div className="lg:col-span-2 space-y-6">
        <Card>
          <h3 className="text-2xl font-bold text-purple-deep">{c.title}</h3>
          <p className="text-cyan-dark font-medium text-lg">{c.salary}</p>
          <p className="text-gray-600 mt-2">{c.desc}</p>
        </Card>
        <Card>
          <h4 className="font-semibold mb-3">Key Skills</h4>
          <div className="flex flex-wrap gap-2">{c.skills.map(s => <span key={s} className="bg-purple-deep/10 text-purple-deep px-3 py-1 rounded-full text-sm">{s}</span>)}</div>
        </Card>
        <Card>
          <h4 className="font-semibold mb-3">Learning Path</h4>
          <div className="text-sm text-gray-600">{c.path[0]}</div>
        </Card>
      </div>
    </div>
  )
}

// ============= REGISTRY =============
const toolComponents: Record<string, React.FC> = {
  'ai-prompt-builder': AiPromptBuilder,
  'token-counter': TokenCounter,
  'ai-model-comparison': AiModelComparison,
  'llm-cost-calculator': LlmCostCalculator,
  'prompt-template-library': PromptTemplateLibrary,
  'ai-writing-detector': AiWritingDetector,
  'text-summarizer': TextSummarizer,
  'sentiment-analyzer': SentimentAnalyzer,
  'named-entity-highlighter': NamedEntityHighlighter,
  'json-schema-generator': JsonSchemaGenerator,
  'regex-builder': RegexBuilder,
  'api-response-time-calculator': ApiResponseTimeCalculator,
  'dataset-size-estimator': DatasetSizeEstimator,
  'model-training-cost-estimator': ModelTrainingCostEstimator,
  'gpu-memory-calculator': GpuMemoryCalculator,
  'confusion-matrix-calculator': ConfusionMatrixCalculator,
  'roc-auc-explainer': RocAucExplainer,
  'bias-detection-checklist': BiasDetectionChecklist,
  'ai-ethics-assessment': AiEthicsAssessment,
  'ml-flowchart': MlFlowchart,
  'feature-importance-ranker': FeatureImportanceRanker,
  'data-augmentation-guide': DataAugmentationGuide,
  'hyperparameter-tuning-guide': HyperparameterTuningGuide,
  'ai-glossary': AiGlossary,
  'ai-career-path-explorer': AiCareerPathExplorer,
}

export function getToolComponent(slug: string): React.FC | undefined {
  return toolComponents[slug]
}

export default toolComponents
