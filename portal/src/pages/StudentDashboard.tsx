import { MotionCard, SectionHeader } from '../components/ui'
import { BadgeCheck, FileText, Rocket, TrendingUp, Heart, Eye, Filter, Search, Info } from 'lucide-react'
import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'

const studentSkills = ['React', 'TypeScript', 'Node.js', 'Tailwind', 'ML Basics']

type Internship = {
  id: string
  company: string
  role: string
  requiredSkills: string[]
  stipend: number
  durationMonths: number
  location: string
  companyType: 'Startup' | 'MNC' | 'Mid-size'
  description: string
  datePosted: string
  isNew?: boolean
}

const ALL_SKILLS = ['React', 'TypeScript', 'JavaScript', 'Node.js', 'Express', 'Tailwind', 'Python', 'Pandas', 'ML Basics', 'TensorFlow']
const DEPARTMENTS = ['CSE', 'ECE', 'IT', 'AIML', 'DSAI']
const LOCATIONS = ['Remote', 'Bengaluru', 'Pune', 'Hyderabad', 'Delhi NCR']
const COMPANY_TYPES: Array<Internship['companyType']> = ['Startup', 'Mid-size', 'MNC']

const MOCK_INTERNSHIPS: Internship[] = [
  { id: '1', company: 'PixelSoft', role: 'Frontend Intern', requiredSkills: ['React', 'TypeScript', 'Tailwind'], stipend: 20000, durationMonths: 3, location: 'Remote', companyType: 'Startup', description: 'Build responsive UI components with React + Tailwind. Work with design system.', datePosted: '2025-09-20', isNew: true },
  { id: '2', company: 'Nova Labs', role: 'Fullstack Intern', requiredSkills: ['React', 'Node.js', 'Express'], stipend: 25000, durationMonths: 4, location: 'Bengaluru', companyType: 'Mid-size', description: 'Develop APIs and integrate frontend features. Work on CI/CD basics.', datePosted: '2025-09-18' },
  { id: '3', company: 'VisionX', role: 'AI Research Intern', requiredSkills: ['Python', 'ML Basics', 'TensorFlow'], stipend: 30000, durationMonths: 6, location: 'Hyderabad', companyType: 'MNC', description: 'Assist in model training, experiment tracking, and data pipelines.', datePosted: '2025-09-15' },
  { id: '4', company: 'DataWeave', role: 'Data Viz Intern', requiredSkills: ['JavaScript', 'React', 'Pandas'], stipend: 22000, durationMonths: 2, location: 'Pune', companyType: 'Startup', description: 'Visualize datasets with charts and dashboards. Collaborate with analysts.', datePosted: '2025-09-10' },
  { id: '5', company: 'CloudHub', role: 'Platform Intern', requiredSkills: ['Node.js', 'TypeScript'], stipend: 27000, durationMonths: 5, location: 'Remote', companyType: 'Mid-size', description: 'Platform tooling, Node services, and DX improvements.', datePosted: '2025-09-11' },
  { id: '6', company: 'GreenByte', role: 'Backend Intern', requiredSkills: ['Node.js', 'Express'], stipend: 18000, durationMonths: 3, location: 'Delhi NCR', companyType: 'Startup', description: 'API endpoints, unit tests, and database operations.', datePosted: '2025-09-19', isNew: true },
  { id: '7', company: 'FinEdge', role: 'Frontend Intern', requiredSkills: ['React', 'JavaScript'], stipend: 24000, durationMonths: 4, location: 'Pune', companyType: 'Mid-size', description: 'Build dashboards and micro-interactions for fintech.', datePosted: '2025-09-14' },
  { id: '8', company: 'MediAI', role: 'ML Intern', requiredSkills: ['Python', 'Pandas', 'ML Basics'], stipend: 26000, durationMonths: 6, location: 'Bengaluru', companyType: 'MNC', description: 'Data cleaning, feature engineering, basic model baselines.', datePosted: '2025-09-12' },
  { id: '9', company: 'ShopStack', role: 'Fullstack Intern', requiredSkills: ['React', 'Node.js', 'TypeScript'], stipend: 28000, durationMonths: 5, location: 'Remote', companyType: 'Startup', description: 'E-commerce features, cart flows, and payment integrations.', datePosted: '2025-09-09' },
  { id: '10', company: 'SecureWorks', role: 'Security Intern', requiredSkills: ['Python'], stipend: 23000, durationMonths: 3, location: 'Hyderabad', companyType: 'Mid-size', description: 'Automation scripts and vulnerability triaging.', datePosted: '2025-09-07' },
  { id: '11', company: 'GraphIQ', role: 'Data Intern', requiredSkills: ['Python', 'Pandas'], stipend: 21000, durationMonths: 2, location: 'Remote', companyType: 'Startup', description: 'ETL tasks, dataset curation, and reports.', datePosted: '2025-09-05' },
  { id: '12', company: 'UXFlow', role: 'Frontend Intern', requiredSkills: ['React', 'Tailwind'], stipend: 20000, durationMonths: 3, location: 'Bengaluru', companyType: 'Mid-size', description: 'Component library contributions and accessibility.', datePosted: '2025-09-03' },
  { id: '13', company: 'DataLake', role: 'Platform Intern', requiredSkills: ['Node.js', 'Express'], stipend: 26000, durationMonths: 4, location: 'Delhi NCR', companyType: 'MNC', description: 'API gateways, metrics, and monitoring.', datePosted: '2025-09-02' },
  { id: '14', company: 'VisionCart', role: 'Computer Vision Intern', requiredSkills: ['Python', 'TensorFlow'], stipend: 32000, durationMonths: 6, location: 'Pune', companyType: 'Startup', description: 'Image preprocessing and model evaluation.', datePosted: '2025-09-01' },
  { id: '15', company: 'CodeWave', role: 'Frontend Intern', requiredSkills: ['React', 'TypeScript'], stipend: 26000, durationMonths: 4, location: 'Remote', companyType: 'Startup', description: 'UI refactors, state management, and testing.', datePosted: '2025-09-08' },
  { id: '16', company: 'AlgoNest', role: 'Backend Intern', requiredSkills: ['Node.js'], stipend: 19000, durationMonths: 3, location: 'Hyderabad', companyType: 'Startup', description: 'Implement backend services and REST endpoints.', datePosted: '2025-09-06' },
  { id: '17', company: 'Quantica', role: 'Data Intern', requiredSkills: ['Python', 'Pandas'], stipend: 24000, durationMonths: 5, location: 'Remote', companyType: 'Mid-size', description: 'Data pipelines and API data ingestion.', datePosted: '2025-09-04' },
  { id: '18', company: 'Nebula', role: 'Fullstack Intern', requiredSkills: ['React', 'Node.js'], stipend: 25500, durationMonths: 4, location: 'Bengaluru', companyType: 'Mid-size', description: 'Build features across frontend and backend.', datePosted: '2025-09-13' },
  { id: '19', company: 'TerraSoft', role: 'Platform Intern', requiredSkills: ['TypeScript', 'Express'], stipend: 27500, durationMonths: 6, location: 'Delhi NCR', companyType: 'MNC', description: 'API performance optimization and tooling.', datePosted: '2025-09-16' },
  { id: '20', company: 'BrightUI', role: 'Frontend Intern', requiredSkills: ['React', 'Tailwind', 'JavaScript'], stipend: 21500, durationMonths: 3, location: 'Remote', companyType: 'Startup', description: 'Polish UI interactions and animations.', datePosted: '2025-09-17', isNew: true },
]

export default function StudentDashboard() {
  const [prefSkills, setPrefSkills] = useState<string[]>(['React', 'TypeScript'])
  const [prefDepartment, setPrefDepartment] = useState<string>('CSE')
  const [prefLocation, setPrefLocation] = useState<string>('Remote')
  const [prefCompanyType, setPrefCompanyType] = useState<Internship['companyType'] | ''>('')
  const [stipendMin, setStipendMin] = useState<number>(15000)
  const [stipendMax, setStipendMax] = useState<number>(35000)
  const [durationMin, setDurationMin] = useState<number>(2)
  const [durationMax, setDurationMax] = useState<number>(6)
  const [sortBy, setSortBy] = useState<'relevance' | 'stipend' | 'duration'>('relevance')
  const [search, setSearch] = useState<string>('')
  const [favorites, setFavorites] = useState<Record<string, boolean>>({})
  const [watchLater, setWatchLater] = useState<Record<string, boolean>>({})
  const [quickView, setQuickView] = useState<Internship | null>(null)

  const toggleInArray = (arr: string[], item: string) => (
    arr.includes(item) ? arr.filter(i => i !== item) : [...arr, item]
  )

  const scoreInternship = (i: Internship) => {
    const required = new Set(i.requiredSkills.map(s => s.toLowerCase()))
    const student = new Set(studentSkills.map(s => s.toLowerCase()))
    const prefs = new Set(prefSkills.map(s => s.toLowerCase()))
    let overlap = 0
    required.forEach(s => { if (student.has(s)) overlap += 1 })
    const overlapPref = [...prefs].filter(s => required.has(s)).length
    const skillScore = (overlap / Math.max(1, required.size)) * 70 + (overlapPref > 0 ? 10 : 0)
    const stipendScore = i.stipend >= stipendMin && i.stipend <= stipendMax ? 10 : 0
    const durationScore = i.durationMonths >= durationMin && i.durationMonths <= durationMax ? 5 : 0
    const locationScore = i.location === prefLocation ? 5 : 0
    const companyTypeScore = prefCompanyType ? (i.companyType === prefCompanyType ? 5 : 0) : 3
    const total = Math.round(skillScore + stipendScore + durationScore + locationScore + companyTypeScore)
    return Math.min(100, total)
  }

  const filtered = useMemo(() => {
    let items = MOCK_INTERNSHIPS.filter(i =>
      i.stipend >= stipendMin && i.stipend <= stipendMax &&
      i.durationMonths >= durationMin && i.durationMonths <= durationMax &&
      (prefLocation ? i.location === prefLocation : true) &&
      (prefCompanyType ? i.companyType === prefCompanyType : true) &&
      (prefSkills.length ? prefSkills.some(s => i.requiredSkills.includes(s)) : true) &&
      (search ? (i.company.toLowerCase().includes(search.toLowerCase()) || i.role.toLowerCase().includes(search.toLowerCase())) : true)
    )
    const withScore = items.map(i => ({ i, score: scoreInternship(i) }))
    const sorted = withScore.sort((a, b) => {
      if (sortBy === 'relevance') return b.score - a.score
      if (sortBy === 'stipend') return b.i.stipend - a.i.stipend
      return a.i.durationMonths - b.i.durationMonths
    })
    return sorted
  }, [prefSkills, prefDepartment, prefLocation, prefCompanyType, stipendMin, stipendMax, durationMin, durationMax, sortBy, search])

  const toggleFavorite = (id: string) => setFavorites(prev => ({ ...prev, [id]: !prev[id] }))
  const toggleWatch = (id: string) => setWatchLater(prev => ({ ...prev, [id]: !prev[id] }))

  return (
    <div className="space-y-8">
      <SectionHeader title="Student Dashboard" subtitle="Set your preferences and see personalized matches" />

      <div className="grid lg:grid-cols-3 gap-6">
        <MotionCard className="p-6 lg:col-span-1">
          <div className="flex items-start gap-4">
            <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-primary-600 to-violet-600" />
            <div>
              <div className="font-semibold">Anita Sharma</div>
              <div className="text-sm text-gray-500">{prefDepartment} • 2026</div>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {studentSkills.map(s => (
              <span className="badge" key={s}>{s}</span>
            ))}
          </div>
          <div className="mt-4 flex gap-2">
            <button className="btn-outline"><FileText size={16} /> Resume</button>
            <button className="btn-outline"><BadgeCheck size={16} /> Cover Letter</button>
          </div>

          <div className="mt-6 flex items-center gap-2 text-sm text-gray-500"><Filter size={16} /> Preferences</div>
          <div className="mt-3 space-y-4">
            <div>
              <div className="text-xs text-gray-500 mb-1 flex items-center gap-1">Skills <Info size={12} title="Select multiple skills to improve relevance" /></div>
              <div className="flex flex-wrap gap-2">
                {ALL_SKILLS.map(s => (
                  <button key={s} className={`badge ${prefSkills.includes(s) ? 'bg-primary-200 text-primary-900 dark:text-primary-100 dark:bg-primary-900/40' : ''}`} onClick={(e) => { e.preventDefault(); setPrefSkills(prev => toggleInArray(prev, s)) }}>{s}</button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="text-xs text-gray-500 mb-1 flex items-center gap-1">Department <Info size={12} title="Filter by department/branch" /></div>
                <select className="card p-2 w-full" value={prefDepartment} onChange={e => setPrefDepartment(e.target.value)}>
                  {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1 flex items-center gap-1">Location <Info size={12} title="Prefer remote or a specific city" /></div>
                <select className="card p-2 w-full" value={prefLocation} onChange={e => setPrefLocation(e.target.value)}>
                  {LOCATIONS.map(l => <option key={l} value={l}>{l}</option>)}
                </select>
              </div>
            </div>
            <div>
              <div className="text-xs text-gray-500 mb-1 flex items-center gap-1">Company Type <Info size={12} title="Startup, Mid-size, or MNC" /></div>
              <div className="flex flex-wrap gap-2">
                {COMPANY_TYPES.map(ct => (
                  <button key={ct} className={`badge ${prefCompanyType === ct ? 'bg-primary-200 text-primary-900 dark:text-primary-100 dark:bg-primary-900/40' : ''}`} onClick={(e) => { e.preventDefault(); setPrefCompanyType(prev => prev === ct ? '' : ct) }}>{ct}</button>
                ))}
              </div>
            </div>
            <div>
              <div className="text-xs text-gray-500 mb-1 flex items-center gap-1">Stipend Range (₹) <Info size={12} title="Drag both sliders to set min/max" /></div>
              <div className="grid grid-cols-2 gap-2">
                <input type="range" min={5000} max={60000} step={1000} value={stipendMin} onChange={e => setStipendMin(Number(e.target.value))} />
                <input type="range" min={5000} max={60000} step={1000} value={stipendMax} onChange={e => setStipendMax(Number(e.target.value))} />
              </div>
              <div className="text-xs text-gray-500 mt-1">₹{stipendMin.toLocaleString()} - ₹{stipendMax.toLocaleString()}</div>
            </div>
            <div>
              <div className="text-xs text-gray-500 mb-1 flex items-center gap-1">Duration Range (months) <Info size={12} title="Adjust min/max months" /></div>
              <div className="grid grid-cols-2 gap-2">
                <input type="range" min={1} max={12} step={1} value={durationMin} onChange={e => setDurationMin(Number(e.target.value))} />
                <input type="range" min={1} max={12} step={1} value={durationMax} onChange={e => setDurationMax(Number(e.target.value))} />
              </div>
              <div className="text-xs text-gray-500 mt-1">{durationMin} - {durationMax} months</div>
            </div>
            <div>
              <div className="text-xs text-gray-500 mb-1 flex items-center gap-1">Sort By <Info size={12} title="Choose how results are sorted" /></div>
              <select className="card p-2 w-full" value={sortBy} onChange={e => setSortBy(e.target.value as any)}>
                <option value="relevance">Relevance</option>
                <option value="stipend">Stipend</option>
                <option value="duration">Duration</option>
              </select>
            </div>
            <div>
              <div className="text-xs text-gray-500 mb-1 flex items-center gap-1">Search <Info size={12} title="Search by company or role" /></div>
              <div className="relative">
                <input className="card p-2 w-full pl-8" placeholder="Search internships" value={search} onChange={e => setSearch(e.target.value)} />
                <Search size={14} className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500" />
              </div>
            </div>
          </div>
        </MotionCard>

        <MotionCard className="p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <div className="font-semibold">Matching Internships</div>
            <div className="text-sm text-gray-500">Results: {filtered.length}</div>
          </div>
          <div className="grid sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-6">
            {filtered.map(({ i, score }) => (
              <motion.div
                key={i.id}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3 }}
                className="card p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="font-medium">{i.role}</div>
                    <div className="text-sm text-gray-500">{i.company}</div>
                  </div>
                  {score >= 85 ? <span className="badge bg-green-100 text-green-800">Best Fit</span> : null}
                </div>
                <div className="mt-2 text-sm flex items-center justify-between">
                  <span>Stipend: ₹{i.stipend.toLocaleString()}</span>
                  <span>Duration: {i.durationMonths} mo</span>
                </div>
                <div className="mt-1 text-xs text-gray-500">Location: {i.location}</div>
                <div className="mt-2">
                  <div className="text-xs text-gray-500 mb-1">Required Skills</div>
                  <div className="flex flex-wrap gap-2">
                    {i.requiredSkills.map(s => <span key={s} className="badge">{s}</span>)}
                  </div>
                </div>
                <div className="mt-3">
                  <div className="text-xs text-gray-500 mb-1">Match Explanation</div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                      <div className={`h-full ${score >= 80 ? 'bg-green-500' : score >= 60 ? 'bg-yellow-400' : 'bg-red-500'}`} style={{ width: `${score}%` }} />
                    </div>
                    <span className="text-xs w-10 text-right">{score}%</span>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  <button className="btn-primary w-full justify-center text-center whitespace-nowrap min-h-[68px] py-4 px-6 text-sm sm:text-base sm:col-span-2 md:col-span-1" onClick={(e) => { e.preventDefault(); setQuickView(i) }}><Rocket size={18} /> Apply Now</button>
                  <button className={`btn-outline w-full justify-center text-center whitespace-nowrap min-h-[60px] py-3 px-5 text-xs sm:text-sm ${favorites[i.id] ? 'ring-2 ring-pink-400' : ''}`} onClick={(e) => { e.preventDefault(); toggleFavorite(i.id) }}><Heart size={16} /> Favorite</button>
                  <button className={`btn-outline w-full justify-center text-center whitespace-nowrap min-h-[60px] py-3 px-5 text-xs sm:text-sm ${watchLater[i.id] ? 'ring-2 ring-violet-400' : ''}`} onClick={(e) => { e.preventDefault(); toggleWatch(i.id) }}><Eye size={16} /> Watch</button>
              </div>
              </motion.div>
            ))}
          </div>
        </MotionCard>
      </div>

      <MotionCard className="p-6">
        <div className="flex items-center gap-2 mb-4"><TrendingUp className="text-primary-600" /> Status Tracker</div>
        <div className="grid md:grid-cols-4 gap-3">
          {['Applied', 'Shortlisted', 'Interview', 'Offer'].map((s, i) => (
            <div key={s} className={`card p-4 ${i <= 1 ? 'ring-1 ring-primary-600/30' : ''}`}>
              <div className="font-semibold">{s}</div>
              <div className="text-sm text-gray-500">2 positions</div>
            </div>
          ))}
        </div>
      </MotionCard>

      {quickView ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div className="absolute inset-0 bg-black/40" onClick={() => setQuickView(null)} />
          <motion.div initial={{ scale: 0.98, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.2 }} className="card relative max-w-lg w-full p-5 bg-white dark:bg-gray-900">
            <div className="flex items-start justify-between mb-2">
              <div>
                <div className="text-lg font-semibold">{quickView.role} — {quickView.company}</div>
                <div className="text-xs text-gray-500">Posted on {new Date(quickView.datePosted).toLocaleDateString()}</div>
              </div>
              <button className="btn-outline" onClick={() => setQuickView(null)}>Close</button>
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-300">{quickView.description}</div>
            <div className="mt-3">
              <div className="text-xs text-gray-500 mb-1">Required Skills</div>
              <div className="flex flex-wrap gap-2">
                {quickView.requiredSkills.map(s => <span key={s} className="badge">{s}</span>)}
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-sm">
              <div className="card p-3">Stipend: ₹{quickView.stipend.toLocaleString()}</div>
              <div className="card p-3">Duration: {quickView.durationMonths} mo</div>
              <div className="card p-3">Location: {quickView.location}</div>
            </div>
            <div className="mt-4 flex gap-2">
              <button className="btn-primary flex-1">One-click Apply</button>
              <button className="btn-outline flex-1" onClick={() => setQuickView(null)}>Close</button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </div>
  )
}


