import { Outlet, Link, NavLink, useLocation } from 'react-router-dom'
import { Moon, Sun, GraduationCap, Home } from 'lucide-react'
import { useEffect, useState } from 'react'

function ThemeToggle() {
  const [dark, setDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    return (
      localStorage.getItem('theme') === 'dark' ||
      (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)
    )
  })

  useEffect(() => {
    const root = document.documentElement
    if (dark) {
      root.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      root.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }, [dark])

  return (
    <button aria-label="Toggle theme" className="btn-outline" onClick={() => setDark(d => !d)}>
      {dark ? <Sun size={18} /> : <Moon size={18} />}
      <span className="hidden sm:inline">{dark ? 'Light' : 'Dark'} Mode</span>
    </button>
  )
}

export default function AppLayout() {
  const location = useLocation()
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900">
      <header className="sticky top-0 z-40 backdrop-blur border-b border-gray-200/60 dark:border-gray-800/60 bg-white/60 dark:bg-gray-950/40">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-semibold">
            <GraduationCap className="text-primary-600" />
            <span>Campus Portal</span>
          </Link>
          <nav className="hidden md:flex items-center gap-1 text-sm">
            {[
              { to: '/', label: 'Home', icon: Home },
              { to: '/student', label: 'Student' },
              { to: '/placement', label: 'Placement Cell' },
              { to: '/mentor', label: 'Mentor' },
              { to: '/recruiter', label: 'Recruiter' },
            ].map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-xl transition-colors ${
                    isActive || (to === '/' && location.pathname === '/')
                      ? 'bg-primary-600 text-white'
                      : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`
                }
              >
                <span className="inline-flex items-center gap-2">
                  {Icon ? <Icon size={16} /> : null}
                  {label}
                </span>
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8">
        <Outlet />
      </main>
      <footer className="border-t border-gray-200/60 dark:border-gray-800/60 py-6 text-sm text-gray-500">
        <div className="mx-auto max-w-7xl px-4">© {new Date().getFullYear()} Campus Portal</div>
      </footer>
    </div>
  )
}


