import { MotionCard, SectionHeader } from '../components/ui'
import { BadgeCheck, Briefcase, ListOrdered, ShieldCheck, User2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { AIInsightsPanel, type StudentInsights } from '../components/AIInsightsPanel'

export default function RecruiterDashboard() {
  const candidates = useMemo(
    () => [
      {
        label: 'Anita — Frontend',
        insights: {
          name: 'Anita Verma',
          contributionsThisYear: 85,
          primaryLanguage: 'JavaScript',
          projectCategories: ['SaaS Application', 'Design System', 'Data Visualization Tool'],
          snapshot:
            'Highly active with strong JavaScript contributions, recently working on SaaS and visualization projects.',
          cp: {
            preferredLanguage: 'C++',
            ranks: { codechef: 'Division 2', codeforces: 'Candidate Master', leetcode: 'Contest 1900' },
            problemStats: { 'binary tree': 28, graphs: 22, dp: 30, arrays: 14, strings: 10 },
          },
        } as StudentInsights,
      },
      {
        label: 'Rahul — AI',
        insights: {
          name: 'Rahul Iyer',
          contributionsThisYear: 150,
          primaryLanguage: 'Python',
          projectCategories: ['RAG-based AI Project', 'LLM Tools', 'MLOps Pipeline'],
          snapshot:
            'Consistent Python activity with focus on LLM tooling and RAG-based AI apps.',
          cp: {
            preferredLanguage: 'Python',
            ranks: { codechef: 'Division 3', codeforces: 'Expert', leetcode: 'Contest 1750' },
            problemStats: { 'binary tree': 12, graphs: 16, dp: 18, arrays: 40, strings: 26 },
          },
        } as StudentInsights,
      },
      {
        label: 'Meera — Fullstack',
        insights: {
          name: 'Meera Shah',
          contributionsThisYear: 480,
          primaryLanguage: 'TypeScript',
          projectCategories: ['SaaS Application', 'Developer Tools', 'Infra as Code'],
          snapshot:
            'Very active fullstack profile with TypeScript-heavy repos across SaaS and tooling.',
          cp: {
            preferredLanguage: 'Java',
            ranks: { codechef: 'Division 1', codeforces: 'Master', leetcode: 'Contest 2050' },
            problemStats: { 'binary tree': 35, graphs: 40, dp: 42, arrays: 22, strings: 18, 'bit manipulation': 20 },
          },
        } as StudentInsights,
      },
    ],
    []
  )

  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState<StudentInsights | null>(null)
  const [role, setRole] = useState<string>('Backend Developer')
  const allCategories = ['binary tree', 'graphs', 'trie', 'arrays', 'hashmap', 'greedy', 'dp', 'strings', 'heap', 'bit manipulation', 'regression graphs']
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['binary tree', 'graphs'])
  const toggleCategory = (cat: string) => {
    setSelectedCategories(prev => prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat])
  }

  const handleView = (insights: StudentInsights) => {
    setSelected(insights)
    setOpen(true)
  }
  return (
    <div className="space-y-8">
      <SectionHeader title="Recruiter Dashboard" subtitle="Post roles, view candidates, verify records" />

      <div className="grid md:grid-cols-2 gap-6">
        <MotionCard className="p-6">
          <div className="flex items-center gap-2 mb-3"><Briefcase className="text-primary-600" /> Job Posting</div>
          <form className="grid sm:grid-cols-2 gap-3">
            <input className="card p-3" placeholder="Role" />
            <input className="card p-3" placeholder="Skill Tags" />
            <input className="card p-3" placeholder="Stipend" />
            <input className="card p-3" placeholder="Duration" />
            <textarea className="card p-3 sm:col-span-2" rows={4} placeholder="Description" />
            <button className="btn-primary sm:col-span-2">Publish Job</button>
          </form>
        </MotionCard>

        <MotionCard className="p-6">
          <div className="flex items-center gap-2 mb-3"><ListOrdered className="text-primary-600" /> Candidate Recommendations</div>
          <div className="space-y-2 text-sm">
            {candidates.map(c => (
              <div key={c.label} className="card p-3 flex items-center justify-between">
                <span className="inline-flex items-center gap-2"><User2 size={16} />{c.label}</span>
                <button className="btn-outline" onClick={() => handleView(c.insights)}>AI Insights</button>
              </div>
            ))}
          </div>
        </MotionCard>
        <MotionCard className="p-6">
          <div className="mb-3 text-sm">Role Focus</div>
          <div className="grid sm:grid-cols-2 gap-2">
            {['Backend Developer', 'Frontend Developer', 'Data Scientist / ML Engineer', 'DevOps / SRE'].map(r => (
              <button
                key={r}
                className={`btn ${role === r ? 'bg-primary-600 text-white' : 'btn-outline'}`}
                onClick={() => setRole(r)}
              >
                {r}
              </button>
            ))}
          </div>
          <div className="mt-4">
            <div className="text-sm font-medium mb-2">Prioritized DSA Categories</div>
            <div className="flex flex-wrap gap-2">
              {allCategories.map(cat => (
                <button
                  key={cat}
                  className={`badge ${selectedCategories.includes(cat) ? 'bg-primary-200 text-primary-900 dark:text-primary-100 dark:bg-primary-900/40' : ''}`}
                  onClick={(e) => { e.preventDefault(); toggleCategory(cat) }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </MotionCard>
      </div>

      <MotionCard className="p-6">
        <div className="flex items-center gap-2 mb-3"><ShieldCheck className="text-primary-600" /> Employability Verification</div>
        <div className="grid md:grid-cols-3 gap-3 text-sm">
          {['GPA Verified', 'Projects Verified', 'Internships Verified'].map((v, i) => (
            <div key={v} className="card p-4 flex items-center justify-between">
              <span>{v}</span>
              <BadgeCheck className={i === 0 ? 'text-green-500' : 'text-primary-600'} />
            </div>
          ))}
        </div>
      </MotionCard>

      <AIInsightsPanel open={open} onClose={() => setOpen(false)} insights={selected} role={role} categories={selectedCategories} />
    </div>
  )
}


