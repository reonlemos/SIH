import { X, GitBranch, Star, FolderKanban, Trophy, Gauge } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export type StudentInsights = {
  name: string
  contributionsThisYear: number
  primaryLanguage: string
  projectCategories: string[]
  snapshot: string
  cp?: {
    preferredLanguage: string
    ranks: {
      codechef?: string
      codeforces?: string
      leetcode?: string
    }
    // simple topic -> solved count
    problemStats?: Record<string, number>
  }
}

export function AIInsightsPanel({
  open,
  onClose,
  insights,
  role,
  categories,
}: {
  open: boolean
  onClose: () => void
  insights: StudentInsights | null
  role?: string
  categories?: string[]
}) {
  const contributionClass = (() => {
    const n = insights?.contributionsThisYear ?? 0
    if (n < 100) return 'bg-red-500 text-white'
    if (n > 200) return 'bg-green-400 text-black'
    if (n > 100) return 'bg-yellow-300 text-black'
    return 'bg-gray-200'
  })()

  const computeReadiness = (): number => {
    const stats = insights?.cp?.problemStats ?? {}
    const normalize = (score: number) => Math.max(0, Math.min(100, Math.round(score)))
    const totalSolved = Object.values(stats).reduce((a, b) => a + b, 0)
    if (totalSolved === 0) return 0
    const focusByRole: Record<string, string[]> = {
      'Backend Developer': ['binary tree', 'graphs', 'hashmap'],
      'Frontend Developer': ['strings', 'arrays', 'heap'],
      'Data Scientist / ML Engineer': ['dp', 'graphs', 'arrays'],
      'DevOps / SRE': ['bit manipulation', 'greedy', 'graphs'],
      Default: ['arrays', 'dp'],
    }
    const keys = (role && focusByRole[role]) ? focusByRole[role] : focusByRole.Default
    const focusSolved = keys.reduce((sum, k) => sum + (stats[k] ?? 0), 0)
    const ratio = focusSolved / totalSolved
    // weight by overall volume to reward breadth+depth
    const volumeBoost = Math.min(1, totalSolved / 300)
    return normalize((ratio * 80 + volumeBoost * 20) * 100)
  }

  const readiness = computeReadiness()

  const perCategory = (categories ?? []).map(cat => {
    const solved = insights?.cp?.problemStats?.[cat] ?? 0
    // heuristic buckets
    let pct = 10
    if (solved >= 40) pct = 100
    else if (solved >= 25) pct = 80
    else if (solved >= 15) pct = 60
    else if (solved >= 8) pct = 40
    else if (solved >= 3) pct = 25
    const color = pct >= 90 ? 'bg-green-500' : pct >= 60 ? 'bg-yellow-400' : 'bg-red-500'
    return { cat, solved, pct, color }
  })

  return (
    <AnimatePresence>
      {open ? (
        <motion.aside
          initial={{ x: 420, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 420, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 30 }}
          className="fixed inset-y-16 right-0 w-full sm:w-2/3 md:w-1/2 lg:w-2/5 xl:w-1/4 2xl:w-1/4 p-4 md:p-6 z-50"
          role="dialog"
          aria-label="AI Insights Panel"
        >
          <div className="card h-full p-4 md:p-6 flex flex-col gap-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">AI Insights</div>
                <h3 className="text-lg font-semibold">{insights?.name ?? 'Candidate'}</h3>
              </div>
              <button aria-label="Close" className="btn-outline" onClick={onClose}>
                <X size={16} />
                Close
              </button>
            </div>

            <div className="card p-3 bg-white/80 dark:bg-gray-900/70">
              <p className="text-sm">
                {insights?.snapshot ?? 'Select a candidate to view AI insights.'}
              </p>
            </div>

            <div className="card p-4">
              <div className="mb-2 inline-flex items-center gap-2 bg-green-300 text-black px-2 py-1 rounded-md uppercase tracking-wider text-base font-semibold">
                <GitBranch size={16} /> GitHub Insights
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Contribution Activity</div>
                  <div className={`inline-flex items-center justify-center rounded-lg px-3 py-2 text-xl font-extrabold ${contributionClass}`}>
                    {insights?.contributionsThisYear ?? 0}
                  </div>
                  <div className="text-[11px] text-gray-500 mt-1">contributions this year</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mb-1 inline-flex items-center gap-1">
                    <Star size={14} /> Primary Language
                  </div>
                  <span className="badge text-[11px] font-semibold">
                    Major Language: {insights?.primaryLanguage ?? '—'}
                  </span>
                </div>
              </div>
              <div className="mt-3">
                <div className="text-xs text-gray-500 dark:text-gray-400 mb-2 inline-flex items-center gap-1">
                  <FolderKanban size={14} /> Recent Project Types
                </div>
                <div className="flex flex-wrap gap-2">
                  {(insights?.projectCategories ?? []).map(cat => (
                    <span key={cat} className="badge">
                      {cat}
                    </span>
                  ))}
                  {(insights?.projectCategories?.length ?? 0) === 0 ? (
                    <span className="text-xs text-gray-500">No recent projects detected</span>
                  ) : null}
                </div>
              </div>
            </div>

            <div className="card p-4">
              <div className="mb-2 inline-flex items-center gap-2 bg-yellow-400 text-black px-2 py-1 rounded-md uppercase tracking-wider text-base font-semibold">
                <Trophy size={16} /> Competitive Programming Platforms Insights
              </div>
              <div className="grid gap-3">
                <div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Preferred Language</div>
                  <span className="badge text-[11px] font-semibold">{insights?.cp?.preferredLanguage ?? '—'}</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-sm">
                  <div className="card p-3">
                    <div className="text-[11px] text-gray-500">CodeChef</div>
                    <div className="font-semibold">{insights?.cp?.ranks?.codechef ?? '—'}</div>
                  </div>
                  <div className="card p-3">
                    <div className="text-[11px] text-gray-500">CodeForces</div>
                    <div className="font-semibold">{insights?.cp?.ranks?.codeforces ?? '—'}</div>
                  </div>
                  <div className="card p-3">
                    <div className="text-[11px] text-gray-500">LeetCode</div>
                    <div className="font-semibold">{insights?.cp?.ranks?.leetcode ?? '—'}</div>
                  </div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mb-1 inline-flex items-center gap-1">
                    <Gauge size={14} /> Coding Round Readiness {role ? `for ${role}` : ''}
                  </div>
                  <div className="w-full h-3 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary-600"
                      style={{ width: `${readiness}%` }}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={readiness}
                      role="progressbar"
                    />
                  </div>
                  <div className="text:[11px] text-gray-500 mt-1">{readiness}% readiness</div>
                </div>
                {perCategory.length > 0 ? (
                  <div className="mt-2">
                    <div className="text-xs text-gray-500 dark:text-gray-400 mb-2">Eligibility by prioritized categories</div>
                    <div className="space-y-2">
                      {perCategory.map(({ cat, pct, color }) => (
                        <div key={cat} className="grid grid-cols-3 gap-2 items-center">
                          <div className="text-xs text-gray-600 dark:text-gray-300 col-span-1 truncate">{cat}</div>
                          <div className="col-span-2 flex items-center gap-2">
                            <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                              <div className={`h-full ${color}`} style={{ width: `${pct}%` }} />
                            </div>
                            <div className="text-xs w-10 text-right">{pct}%</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            </div>

            <div className="mt-auto text-[11px] text-gray-500 dark:text-gray-400">
              This snapshot is auto-generated from recent public GitHub activity.
            </div>
          </div>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  )
}


