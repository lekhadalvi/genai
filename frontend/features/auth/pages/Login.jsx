import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import useAuth from '../hooks/auth.hooks'

/* ---------- tiny inline icons (no extra deps) ---------- */
const MailIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
)
const LockIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
)
const TrendIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" {...props}>
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
    <polyline points="16 7 22 7 22 13" />
  </svg>
)
const GoogleIcon = (props) => (
  <svg viewBox="0 0 24 24" {...props}>
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1Z" />
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z" />
    <path fill="#FBBC05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84Z" />
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.06l3.66 2.84C6.71 7.3 9.14 5.38 12 5.38Z" />
  </svg>
)
const GitHubIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 2A10 10 0 0 0 8.84 21.5c.5.08.66-.22.66-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.1-1.47-1.1-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.16.57.67.48A10 10 0 0 0 12 2Z" />
  </svg>
)

const Login = () => {
  const { handleLogin, loading } = useAuth()
  const navigate = useNavigate()
  const [serverError, setServerError] = useState('')
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

  const onSubmit = async (values) => {
    setServerError('')
    try {
      await handleLogin(values)
      navigate('/')
    } catch (err) {
      setServerError(err?.message || 'Login failed. Please try again.')
    }
  }

  return (
    <div className="h-screen overflow-hidden flex bg-slate-50 text-slate-900">
      {/* ---------- Left: form ---------- */}
      <div className="w-full lg:w-3/5 flex flex-col justify-center px-6 sm:px-10 lg:px-20 py-8 overflow-y-auto">
        {/* brand */}
        <div className="mb-10">
          <div className="flex flex-row items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#0F172A] text-teal-400 flex items-center justify-center shrink-0">
              <TrendIcon className="w-6 h-6" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900!">SkillGrowth</h1>
          </div>
          <p className="mt-2 text-slate-500">Precision mapping for career trajectory.</p>
        </div>

        {/* card */}
        <div className="w-full max-w-lg bg-white border border-slate-200 rounded-2xl shadow-sm p-8 sm:p-10">
          <h2 className="text-2xl font-bold text-slate-900!">Welcome back</h2>
          <p className="mt-2 text-slate-500">Access your growth dashboard and competency matrix.</p>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5">
            {/* email */}
            <div>
              <label className="block text-xs font-semibold tracking-wider text-slate-500 uppercase mb-2">
                Corporate Email
              </label>
              <div className="relative">
                <MailIcon className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  placeholder="name@company.com"
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 py-3 pl-11 pr-3 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-500"
                  {...register('email', { required: 'Email is required' })}
                />
              </div>
              {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
            </div>

            {/* password */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-semibold tracking-wider text-slate-500 uppercase">
                  Password
                </label>
                <Link to="/forgot-password" className="text-xs font-semibold tracking-wider text-teal-600 uppercase hover:underline">
                  Forgot?
                </Link>
              </div>
              <div className="relative">
                <LockIcon className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 py-3 pl-11 pr-3 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-500"
                  {...register('password', { required: 'Password is required' })}
                />
              </div>
              {errors.password && <p className="mt-1 text-sm text-red-500">{errors.password.message}</p>}
            </div>

          
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 rounded-lg bg-[#0F172A] py-3.5 font-semibold text-white hover:bg-[#1e293b] transition-colors disabled:opacity-60"
            >
              {loading ? 'Signing in…' : <>Sign In to Dashboard <span aria-hidden>→</span></>}
            </button>
          </form>

        
        </div>
      </div>

     
      <div className="hidden lg:flex lg:w-2/5 bg-[#0F172A] text-white flex-col justify-center px-16 py-8 overflow-y-auto">
        <h2 className="text-4xl font-bold leading-tight text-white!">
          Scale your team's potential with data-driven insights.
        </h2>

        <div className="mt-10 space-y-7">
          <div className="flex gap-4">
            <TrendIcon className="w-6 h-6 shrink-0 text-teal-400" />
            <div>
              <h3 className="font-semibold text-white">Competency Matrix</h3>
              <p className="mt-1 text-slate-400">Real-time skill gap analysis across your entire organization.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <TrendIcon className="w-6 h-6 shrink-0 text-teal-400" />
            <div>
              <h3 className="font-semibold text-white">Growth Roadmaps</h3>
              <p className="mt-1 text-slate-400">Personalized multi-year career mapping and certification paths.</p>
            </div>
          </div>
        </div>

       
      </div>
    </div>
  )
}



export default Login
