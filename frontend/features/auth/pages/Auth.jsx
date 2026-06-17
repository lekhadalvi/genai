import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import useAuth from '../hooks/auth.hooks'
import Logo from '../../../src/components/Logo'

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
const UserIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
)
export const TrendIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" {...props}>
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
    <polyline points="16 7 22 7 22 13" />
  </svg>
)

  const bars = [40, 65, 55, 90, 105]


const inputClass =
  'w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-11 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-500'

const labelClass =
  'block text-xs font-semibold tracking-wider text-slate-500 uppercase mb-1'

const Auth = () => {
  const { handleLogin, handleRegister, loading } = useAuth()
  const navigate = useNavigate()
  const [mode, setMode] = useState('login') // 'login' | 'signup'
  const [serverError, setServerError] = useState('')
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()

  const isLogin = mode === 'login'

  const switchMode = (next) => {
    setMode(next)
    setServerError('')
    reset()
  }

  const onSubmit = async (values) => {
    setServerError('')
    try {
      if (isLogin) {
        await handleLogin(values)
      } else {
        await handleRegister(values)
      }
      navigate('/')
    } catch (err) {
      setServerError(
        err?.message ||
          (isLogin
            ? 'Login failed. Please try again.'
            : 'Could not create account. Please try again.')
      )
    }
  }

  return (
    <div className=" flex bg-slate-50 text-slate-900">
      {/* ---------- Left: form ---------- */}
      <div className="w-full lg:w-3/5 flex flex-col justify-center px-6 sm:px-10 lg:px-20 py-8 overflow-y-auto">
        <div className="mb-10">
          <div className="flex flex-row items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#0F172A] text-teal-400 flex items-center justify-center shrink-0">
              <TrendIcon className="w-4 h-4" />
            </div>
            <Logo/>
          </div>
          <p className="mt-2 text-slate-500 mr-3">Precision mapping for career trajectory.</p>
        </div>

        <div className="w-full max-w-lg bg-white border border-slate-200 rounded-2xl shadow-sm p-8 sm:p-10">
          {/* ---------- Toggle ---------- */}
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1 mb-4">
            <button
              type="button"
              onClick={() => switchMode('login')}
              className={`rounded-md py-2 text-sm font-semibold transition-colors ${
                isLogin ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => switchMode('signup')}
              className={`rounded-md py-2 text-sm font-semibold transition-colors ${
                !isLogin ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Sign Up
            </button>
          </div>

          <h2 className="text-2xl font-bold text-slate-900!">
            {isLogin ? 'Welcome back' : 'Create your account'}
          </h2>
          <p className="mt-2 text-slate-500">
            {isLogin
              ? 'Access your growth dashboard and competency matrix.'
              : 'Start mapping your career trajectory today.'}
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5">
            {serverError && (
              <p className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-600">
                {serverError}
              </p>
            )}

            {!isLogin && (
              <div>
                <label className={labelClass}>Username</label>
                <div className="relative">
                  <UserIcon className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    placeholder="jane_doe"
                    className={inputClass}
                    {...register('username', { required: 'Username is required' })}
                  />
                </div>
                {errors.username && <p className="mt-1 text-sm text-red-500">{errors.username.message}</p>}
              </div>
            )}

            <div>
              <label className={labelClass}>Corporate Email</label>
              <div className="relative">
                <MailIcon className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  placeholder="name@company.com"
                  className={inputClass}
                  {...register('email', { required: 'Email is required' })}
                />
              </div>
              {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-semibold tracking-wider text-slate-500 uppercase">
                  Password
                </label>
                {isLogin && (
                  <Link to="/forgot-password" className="text-xs font-semibold tracking-wider text-teal-600 uppercase hover:underline">
                    Forgot?
                  </Link>
                )}
              </div>
              <div className="relative">
                <LockIcon className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="password"
                  placeholder="••••••••"
                  className={inputClass}
                  {...register('password', {
                    required: 'Password is required',
                    ...(isLogin
                      ? {}
                      : { minLength: { value: 6, message: 'Password must be at least 6 characters' } }),
                  })}
                />
              </div>
              {errors.password && <p className="mt-1 text-sm text-red-500">{errors.password.message}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 rounded-lg bg-[#0F172A] py-3.5 font-semibold text-white hover:bg-[#1e293b] transition-colors disabled:opacity-60"
            >
              {loading
                ? isLogin ? 'Signing in…' : 'Creating account…'
                : isLogin
                  ? <>Sign In to Dashboard <span aria-hidden>→</span></>
                  : <>Create Account <span aria-hidden>→</span></>}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            {isLogin ? "Don't have an account? " : 'Already have an account? '}
            <button
              type="button"
              onClick={() => switchMode(isLogin ? 'signup' : 'login')}
              className="font-semibold text-teal-600 hover:underline"
            >
              {isLogin ? 'Sign up' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>

      {/* ---------- Right: brand panel ---------- */}
      <div className="hidden lg:flex lg:w-2/5 bg-[#0F172A] text-white flex-col justify-center px-16 py-8 overflow-y-auto">
        <h2 className="text-4xl font-bold leading-tight text-white!">
          Scale your team's potential with data-driven insights.
        </h2>

        <div className="mt-10 space-y-7 mb-10">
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

        <div className=" rounded-2xl border border-slate-600 bg-[#0F172A] p-4 shadow-lg">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
          Average Team Progress
        </h3>

        <span className="text-md font-bold text-[#8CF5E6]">
          +12.4% MoM
        </span>
      </div>

      <div className="mt-8 flex h-32 items-end gap-1">
        {bars.map((height, index) => (
          <div
            key={index}
            className="flex-1 rounded-t-sm"
            style={{
              height: `${height}%`,
              background:
                index === bars.length - 1
                  ? '#08776F'
                  : '#114A5A',
            }}
          />
        ))}
      </div>
    </div>
      </div>
    </div>
  )
}

export default Auth;
