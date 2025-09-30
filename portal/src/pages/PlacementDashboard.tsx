import { MotionCard, SectionHeader } from '../components/ui'
import { BarChart3, NotebookPen, Workflow } from 'lucide-react'

export default function PlacementDashboard() {
  return (
    <div className="space-y-8">
      <SectionHeader title="Placement Cell Dashboard" subtitle="Openings, analytics, and approvals" />

      <div className="grid md:grid-cols-3 gap-6">
        <MotionCard className="p-6 md:col-span-2">
          <div className="flex items-center gap-2 mb-4"><NotebookPen className="text-primary-600" /> Post Opening</div>
          <form className="grid sm:grid-cols-2 gap-3">
            <input className="card p-3" placeholder="Role" />
            <input className="card p-3" placeholder="Skills (comma separated)" />
            <input className="card p-3" placeholder="Stipend" />
            <input className="card p-3" placeholder="Duration" />
            <textarea className="card p-3 sm:col-span-2" placeholder="Description" rows={4} />
            <button className="btn-primary sm:col-span-2">Publish Opening</button>
          </form>
        </MotionCard>

        <MotionCard className="p-6">
          <div className="flex items-center gap-2 mb-4"><BarChart3 className="text-primary-600" /> Analytics</div>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="card p-3"><div className="text-gray-500">Unplaced</div><div className="text-2xl font-semibold">124</div></div>
            <div className="card p-3"><div className="text-gray-500">Upcoming Interviews</div><div className="text-2xl font-semibold">18</div></div>
            <div className="card p-3"><div className="text-gray-500">Avg Stipend</div><div className="text-2xl font-semibold">₹28k</div></div>
            <div className="card p-3"><div className="text-gray-500">Offers</div><div className="text-2xl font-semibold">76</div></div>
          </div>
        </MotionCard>
      </div>

      <MotionCard className="p-6">
        <div className="flex items-center gap-2 mb-3"><Workflow className="text-primary-600" /> Digital Approval Workflow</div>
        <div className="grid md:grid-cols-4 gap-3 text-sm">
          {['Submission', 'Mentor Review', 'Placement Approval', 'Recruiter Finalize'].map((s, i) => (
            <div key={s} className={`card p-4 ${i <= 1 ? 'ring-1 ring-primary-600/30' : ''}`}>
              <div className="font-semibold">{s}</div>
              <div className="text-gray-500">Status: {i <= 1 ? 'In Progress' : 'Pending'}</div>
            </div>
          ))}
        </div>
      </MotionCard>
    </div>
  )
}


