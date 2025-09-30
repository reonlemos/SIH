import { MotionCard, SectionHeader } from '../components/ui'
import { BadgeCheck, FileText, Rocket, TrendingUp } from 'lucide-react'

const skills = ['React', 'TypeScript', 'Node.js', 'Tailwind', 'ML Basics']
const recommendations = [
  { title: 'Frontend Intern', company: 'PixelSoft', stipend: '₹20k', match: 92 },
  { title: 'Fullstack Intern', company: 'Nova Labs', stipend: '₹25k', match: 88 },
  { title: 'AI Research Intern', company: 'VisionX', stipend: '₹30k', match: 84 },
]

export default function StudentDashboard() {
  return (
    <div className="space-y-8">
      <SectionHeader title="Student Dashboard" subtitle="Your profile, AI matches, and application status" />

      <div className="grid md:grid-cols-3 gap-6">
        <MotionCard className="p-6 md:col-span-1">
          <div className="flex items-start gap-4">
            <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-primary-600 to-violet-600" />
            <div>
              <div className="font-semibold">Anita Sharma</div>
              <div className="text-sm text-gray-500">CSE • 2026</div>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {skills.map(s => (
              <span className="badge" key={s}>{s}</span>
            ))}
          </div>
          <div className="mt-4 flex gap-2">
            <button className="btn-outline"><FileText size={16} /> Resume</button>
            <button className="btn-outline"><BadgeCheck size={16} /> Cover Letter</button>
          </div>
        </MotionCard>

        <MotionCard className="p-6 md:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <div className="font-semibold">AI Recommendation Feed</div>
            <div className="text-sm text-gray-500">Top Matched Internships</div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {recommendations.map((r) => (
              <div key={r.title} className="card p-4">
                <div className="font-medium">{r.title}</div>
                <div className="text-sm text-gray-500">{r.company}</div>
                <div className="mt-2 flex items-center justify-between text-sm">
                  <span>Stipend: {r.stipend}</span>
                  <span className="text-primary-600">{r.match}% match</span>
                </div>
                <button className="btn-primary w-full mt-3"><Rocket size={16} /> One-click Apply</button>
              </div>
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
    </div>
  )
}


