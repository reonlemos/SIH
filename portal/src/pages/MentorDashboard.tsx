import { MotionCard, SectionHeader } from '../components/ui'
import { Calendar, Check, X, MessageSquare } from 'lucide-react'

const applicants = [
  { name: 'Anita Sharma', role: 'Frontend Intern' },
  { name: 'Rahul Mehta', role: 'AI Intern' },
]

export default function MentorDashboard() {
  return (
    <div className="space-y-8">
      <SectionHeader title="Mentor Dashboard" subtitle="Review applications, schedule, and give feedback" />

      <div className="grid md:grid-cols-2 gap-6">
        <MotionCard className="p-6">
          <div className="font-semibold mb-3">Approve / Reject Applications</div>
          <div className="space-y-3">
            {applicants.map(a => (
              <div key={a.name} className="card p-4 flex items-center justify-between">
                <div>
                  <div className="font-medium">{a.name}</div>
                  <div className="text-sm text-gray-500">{a.role}</div>
                </div>
                <div className="flex gap-2">
                  <button className="btn-outline"><X size={16} /> Reject</button>
                  <button className="btn-primary"><Check size={16} /> Approve</button>
                </div>
              </div>
            ))}
          </div>
        </MotionCard>

        <MotionCard className="p-6">
          <div className="flex items-center gap-2 mb-3"><Calendar className="text-primary-600" /> Upcoming Interviews</div>
          <div className="space-y-2 text-sm">
            <div className="card p-3">Mon 10:00 — Frontend @ PixelSoft</div>
            <div className="card p-3">Tue 14:00 — AI @ VisionX</div>
          </div>
        </MotionCard>
      </div>

      <MotionCard className="p-6">
        <div className="flex items-center gap-2 mb-3"><MessageSquare className="text-primary-600" /> Feedback Form</div>
        <form className="grid md:grid-cols-3 gap-3">
          <input className="card p-3" placeholder="Student Name" />
          <input className="card p-3" placeholder="Role" />
          <input className="card p-3" placeholder="Score (0-10)" />
          <textarea className="card p-3 md:col-span-3" rows={4} placeholder="Feedback" />
          <button className="btn-primary md:col-span-3">Submit & Generate Certificate</button>
        </form>
      </MotionCard>
    </div>
  )
}


