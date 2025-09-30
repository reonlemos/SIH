import { MotionCard, SectionHeader } from '../components/ui'
import { BadgeCheck, Briefcase, ListOrdered, ShieldCheck } from 'lucide-react'

export default function RecruiterDashboard() {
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
            {['Anita — Frontend', 'Rahul — AI', 'Meera — Fullstack'].map(c => (
              <div key={c} className="card p-3 flex items-center justify-between">
                <span>{c}</span>
                <button className="btn-outline">View Profile</button>
              </div>
            ))}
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
    </div>
  )
}


