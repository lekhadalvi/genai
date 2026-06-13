import React from 'react'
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
                <span className="hidden text-sm text-slate-500 sm:inline">
                  Hi, {user.name || user.username || 'there'}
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

      {/* Hero */}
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
              to={user ? '/interview' : '/signup'}
              className="rounded-lg bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
            >
              {user ? 'Start an interview' : 'Get started free'}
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

      {/* Features */}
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
