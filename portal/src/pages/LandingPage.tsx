import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Brain, Calendar, CheckCircle2, FileText, Users, Bot, Sparkles } from 'lucide-react'
import { MotionCard, SectionHeader } from '../components/ui'

export default function LandingPage() {
  return (
    <div className="space-y-12">
      <section className="text-center py-8">
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold tracking-tight"
        >
          One Portal. Every Internship. Smarter Placements.
        </motion.h1>
        <p className="mt-4 text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          A unified, AI-powered platform connecting students, mentors, placement cells, and recruiters.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link to="/student" className="btn-primary">Get Started as Student</Link>
          <Link to="/placement" className="btn-outline">Placement Cell</Link>
          <Link to="/recruiter" className="btn-outline">Recruiter</Link>
        </div>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: FileText, title: 'Smart Profiles', desc: 'Resume, skills, and cover letters in one place.' },
            { icon: Brain, title: 'AI Matches', desc: 'Personalized recommendations for your goals.' },
            { icon: Calendar, title: 'Interview Scheduler', desc: 'Stay synced with upcoming interviews.' },
            { icon: Users, title: 'Collaboration', desc: 'Mentors, Placement Cell, and Recruiters.' },
          ].map(({ icon: Icon, title, desc }) => (
            <MotionCard key={title} className="p-5">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-primary-50 dark:bg-primary-900/30 text-primary-600">
                  <Icon size={18} />
                </div>
                <div>
                  <div className="font-semibold">{title}</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">{desc}</div>
                </div>
              </div>
            </MotionCard>
          ))}
        </div>
      </section>

      <section>
        <SectionHeader title="AI Auto-Apply" subtitle="Filters + instant applies on your behalf" />
        <div className="grid md:grid-cols-2 gap-6 items-stretch">
          <MotionCard className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Bot className="text-primary-600" />
              <div className="font-semibold">AI searches jobs for you & applies automatically</div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {['Skills', 'Stipend', 'Duration', 'Location'].map((f) => (
                <div key={f} className="card p-3 flex items-center justify-between">
                  <span className="text-sm">{f}</span>
                  <Sparkles size={16} className="text-primary-600" />
                </div>
              ))}
            </div>
          </MotionCard>
          <MotionCard className="p-6">
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
              <CheckCircle2 className="text-green-500" size={16} /> Instant auto-apply demo
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="h-48 rounded-xl bg-gradient-to-br from-primary-600 to-violet-600 flex items-center justify-center text-white font-semibold"
            >
              Watching jobs… matched role found → Applied
            </motion.div>
          </MotionCard>
        </div>
      </section>

      <section>
        <SectionHeader title="Placement Twin Finder" subtitle="Find alumni with similar profiles and follow their career path" />
        <MotionCard className="p-6">
          <div className="grid md:grid-cols-3 gap-4 items-center">
            <div className="space-y-2">
              <div className="text-sm text-gray-500">You</div>
              <div className="card p-4">
                <div className="font-semibold">Anita Sharma</div>
                <div className="text-sm text-gray-500">GPA 8.6 • React, Node, ML</div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-sm text-gray-500">Your Twin</div>
              <div className="card p-4">
                <div className="font-semibold">Alumni: Rohan Verma</div>
                <div className="text-sm text-gray-500">Interned @ XYZ Labs → Placed @ ABC Corp</div>
                <Link className="btn-outline mt-3 inline-flex" to="#">Connect for mentorship</Link>
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-sm text-gray-500">Career Path</div>
              <div className="card p-4">
                <ul className="text-sm space-y-1">
                  <li>Project: Vision AI</li>
                  <li>Internship: Computer Vision Intern</li>
                  <li>Placement: SDE @ ABC Corp</li>
                </ul>
              </div>
            </div>
          </div>
        </MotionCard>
      </section>
    </div>
  )
}


