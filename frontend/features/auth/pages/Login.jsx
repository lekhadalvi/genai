import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthForm from '../../../src/components/AuthForm'
import useAuth from '../hooks/auth.hooks'

const fields = [
  {
    name: 'email',
    label: 'Email',
    type: 'email',
    placeholder: 'you@example.com',
    validation: {
      required: 'Email is required',
      pattern: {
        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        message: 'Enter a valid email',
      },
    },
  },
  {
    name: 'password',
    label: 'Password',
    type: 'password',
    placeholder: '••••••••',
    validation: {
      required: 'Password is required',
      minLength: { value: 6, message: 'At least 6 characters' },
    },
  },
]

const brand = (
  <>
    <div className="relative flex items-center gap-2 text-lg font-semibold">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/20 backdrop-blur">⚡</span>
      PrepWise AI
    </div>

    <div className="relative max-w-md">
      <h1 className="text-4xl font-semibold leading-tight">
        Ace your next interview with an AI coach.
      </h1>
      <p className="mt-4 text-white/80">
        Practice real questions, get instant feedback, and track your progress —
        all in one place.
      </p>
    </div>

    <div className="relative text-sm text-white/70">
      “The most realistic mock interviews I’ve ever done.”
    </div>
  </>
)

const Login = () => {
  const { handleLogin, loading } = useAuth()
  const navigate = useNavigate()
  const [serverError, setServerError] = useState('')

  const onSubmit = async (values) => {
    setServerError('')
    const res = await handleLogin(values)
    if (res) {
      navigate('/')
    } else {
      setServerError('Invalid email or password. Please try again.')
    }
  }

  return (
    <AuthForm
      brand={brand}
      title="Welcome back"
      subtitle="Sign in to continue your preparation."
      fields={fields}
      submitLabel="Sign in"
      loadingLabel="Signing in…"
      loading={loading}
      serverError={serverError}
      onSubmit={onSubmit}
      footer={
        <>
          Don’t have an account?{' '}
          <Link to="/signup" className="font-semibold text-violet-600 hover:underline">
            Sign up
          </Link>
        </>
      }
    />
  )
}

export default Login
