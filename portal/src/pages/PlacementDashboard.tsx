import { MotionCard, SectionHeader } from '../components/ui'
import { BarChart3, NotebookPen, Workflow, Mail, Building2, Building, CheckCircle2, XCircle } from 'lucide-react'

export default function PlacementDashboard() {
  const technicalCompanies = [
    { name: 'CodeWave', response: 'Confirmed for on-campus drive in October', status: 'accepted' },
    { name: 'GraphIQ', response: 'Interested, wants profiles by next week', status: 'accepted' },
    { name: 'Nebula Systems', response: 'No openings this quarter', status: 'declined' },
  ] as const
  const nonTechnicalCompanies = [
    { name: 'BrightMedia', response: 'Will revert after internal review', status: 'pending' },
    { name: 'FinServe', response: 'Not hiring interns currently', status: 'declined' },
    { name: 'HealthPlus', response: 'Agreed to conduct virtual assessments', status: 'accepted' },
  ] as const
  const totalEmails = technicalCompanies.length + nonTechnicalCompanies.length
  const accepted = [...technicalCompanies, ...nonTechnicalCompanies].filter(c => c.status === 'accepted').length
  const declinedOrPending = totalEmails - accepted
  return (
    <div className="space-y-8">
      <SectionHeader title="Placement Cell Dashboard" subtitle="Openings, analytics, and approvals" />

      {/* AI Placement Head - primary overview at top */}
      <MotionCard className="p-6">
        <div className="flex items-center gap-2 mb-4"><Mail className="text-primary-600" /> AI Placement Head</div>
        <div className="grid sm:grid-cols-3 gap-3 text-sm mb-4">
          <div className="card p-4">
            <div className="text-gray-500">Total Automated Emails</div>
            <div className="text-2xl font-semibold">{totalEmails}</div>
          </div>
          <div className="card p-4">
            <div className="text-gray-500">Technical Companies</div>
            <div className="text-2xl font-semibold">{technicalCompanies.length}</div>
          </div>
          <div className="card p-4">
            <div className="text-gray-500">Participating / Others</div>
            <div className="text-2xl font-semibold">{accepted}/{declinedOrPending}</div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="card p-4">
            <div className="flex items-center gap-2 mb-2"><Building2 size={16} className="text-primary-600" /> Technical</div>
            <div className="space-y-2 max-h-64 overflow-auto pr-1">
              {technicalCompanies.map((c) => (
                <div key={c.name} className="p-3 rounded-xl border border-gray-200/60 dark:border-gray-800/60 flex items-start justify-between gap-3">
                  <div>
                    <div className="font-semibold">{c.name}</div>
                    <div className={`text-sm ${c.status === 'accepted' ? 'text-green-600' : c.status === 'declined' ? 'text-red-600' : 'text-gray-500'}`}>{c.response}</div>
                  </div>
                  {c.status === 'accepted' ? <CheckCircle2 className="text-green-600" /> : c.status === 'declined' ? <XCircle className="text-red-600" /> : null}
                </div>
              ))}
            </div>
          </div>
          <div className="card p-4">
            <div className="flex items-center gap-2 mb-2"><Building size={16} className="text-primary-600" /> Non-Technical</div>
            <div className="space-y-2 max-h-64 overflow-auto pr-1">
              {nonTechnicalCompanies.map((c) => (
                <div key={c.name} className="p-3 rounded-xl border border-gray-200/60 dark:border-gray-800/60 flex items-start justify-between gap-3">
                  <div>
                    <div className="font-semibold">{c.name}</div>
                    <div className={`text-sm ${c.status === 'accepted' ? 'text-green-600' : c.status === 'declined' ? 'text-red-600' : 'text-gray-500'}`}>{c.response}</div>
                  </div>
                  {c.status === 'accepted' ? <CheckCircle2 className="text-green-600" /> : c.status === 'declined' ? <XCircle className="text-red-600" /> : null}
                </div>
              ))}
            </div>
          </div>
        </div>
      </MotionCard>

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


