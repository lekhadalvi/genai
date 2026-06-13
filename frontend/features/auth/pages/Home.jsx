import { Link, useNavigate } from 'react-router-dom'
import useAuth from '../hooks/auth.hooks'

const features = [
  {
    icon: '🎯',
    title: 'Role-specific questions',
    desc: 'Get questions tailored to the job you’re targeting, from frontend to data science.',
  },
  {
    icon: '🤖',
    title: 'AI-powered feedback',
    desc: 'Receive instant, actionable feedback on your answers, tone, and structure.',
  },
  {
    icon: '📈',
    title: 'Track your progress',
    desc: 'See how you improve over time with detailed performance analytics.',
  },
]

const dashboardActions = [
  {
    icon: '🚀',
    title: 'Start a new interview',
    desc: 'Pick a role and run a realistic AI-led mock interview.',
    to: '/interview',
    primary: true,
  },
  {
    icon: '📄',
    title: 'Upload your resume',
    desc: 'Get tailored questions and spot skill gaps before you apply.',
    to: '/resume',
  },
  {
    icon: '📊',
    title: 'View past reports',
    desc: 'Revisit feedback and track how your answers improve over time.',
    to: '/reports',
  },
]

const displayName = (user) => user?.name || user?.username || 'there'

const initials = (user) => {
  const n = user?.name || user?.username || 'U'
  return n
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

const Home = () => {
  const { user, handleLogout } = useAuth()
  const navigate = useNavigate()

  const onLogout = async () => {
    await handleLogout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Navbar */}
      <header className="sticky top-0 z-10 border-b border-slate-100 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2 text-lg font-semibold">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-violet-600 text-white">
              ⚡
            </span>
            PrepWise AI
          </div>

          <nav className="flex items-center gap-3">
            {user ? (
              <>
                <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-violet-600 to-fuchsia-600 text-sm font-semibold text-white">
                  {initials(user)}
                </span>
                <span className="hidden text-sm text-slate-600 sm:inline">
                  {displayName(user)}
                </span>
                <button
                  onClick={onLogout}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                >
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="rounded-lg px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                >
                  Sign in
                </Link>
                <Link
                  to="/signup"
                  className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-violet-700"
                >
                  Get started
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      {user ? (
        /* ---------- Logged-in dashboard ---------- */
        <main className="mx-auto max-w-6xl px-6 py-12">
          <div className="rounded-3xl bg-gradient-to-br from-violet-600 via-fuchsia-600 to-indigo-700 p-8 text-white sm:p-10">
            <p className="text-sm font-medium text-white/80">Welcome back 👋</p>
            <h1 className="mt-1 text-3xl font-semibold sm:text-4xl">
              {displayName(user)}
            </h1>
            <p className="mt-3 max-w-xl text-white/85">
              Ready for another round? Start a mock interview or pick up where you
              left off.
            </p>
            <Link
              to="/interview"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-violet-700 transition hover:bg-violet-50"
            >
              Start an interview →
            </Link>
          </div>

          <h2 className="mt-12 text-lg font-semibold text-slate-900">
            Quick actions
          </h2>
          <div className="mt-4 grid gap-6 sm:grid-cols-3">
            {dashboardActions.map((a) => (
              <Link
                key={a.title}
                to={a.to}
                className={`group rounded-2xl border p-6 transition hover:-translate-y-0.5 hover:shadow-md ${
                  a.primary
                    ? 'border-violet-200 bg-violet-50'
                    : 'border-slate-100 bg-white shadow-sm'
                }`}
              >
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-white text-xl shadow-sm">
                  {a.icon}
                </div>
                <h3 className="mt-4 text-base font-semibold text-slate-900">
                  {a.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-500">{a.desc}</p>
                <span className="mt-3 inline-block text-sm font-medium text-violet-600 opacity-0 transition group-hover:opacity-100">
                  Open →
                </span>
              </Link>
            ))}
          </div>
        </main>
      ) : (
        /* ---------- Marketing landing ---------- */
        <>
          <section className="relative overflow-hidden">
            <div className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-200/40 blur-3xl" />
            <div className="relative mx-auto max-w-3xl px-6 py-24 text-center">
              <span className="inline-block rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs font-medium text-violet-700">
                AI-powered interview prep
              </span>
              <h1 className="mt-6 text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl">
                Practice interviews that feel{' '}
                <span className="bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent">
                  real
                </span>
              </h1>
              <p className="mx-auto mt-5 max-w-xl text-lg text-slate-500">
                Sharpen your skills with realistic mock interviews and instant AI
                feedback. Walk into your next interview with confidence.
              </p>
              <div className="mt-8 flex items-center justify-center gap-3">
                <Link
                  to="/signup"
                  className="rounded-lg bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
                >
                  Get started free
                </Link>
                <Link
                  to="/login"
                  className="rounded-lg border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  I already have an account
                </Link>
              </div>
            </div>
          </section>

          <section className="mx-auto max-w-6xl px-6 pb-24">
            <div className="grid gap-6 sm:grid-cols-3">
              {features.map((f) => (
                <div
                  key={f.title}
                  className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:shadow-md"
                >
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-violet-50 text-xl">
                    {f.icon}
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">{f.title}</h3>
                  <p className="mt-2 text-sm text-slate-500">{f.desc}</p>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      {/* Footer */}
      <footer className="border-t border-slate-100">
        <div className="mx-auto max-w-6xl px-6 py-8 text-center text-sm text-slate-400">
          © {new Date().getFullYear()} PrepWise AI. All rights reserved.
        </div>
      </footer>
    </div>
  )
}

export default Home
