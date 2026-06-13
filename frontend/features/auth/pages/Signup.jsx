import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthForm from '../../../src/components/AuthForm'
import useAuth from '../hooks/auth.hooks'

const fields = [
  {
    name: 'username',
    label: 'Username',
    type: 'text',
    placeholder: 'janedoe',
    validation: {
      required: 'Username is required',
      minLength: { value: 3, message: 'At least 3 characters' },
    },
  },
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
        Start preparing smarter, today.
      </h1>
      <p className="mt-4 text-white/80">
        Join thousands of candidates using AI-powered mock interviews to land
        their dream roles.
      </p>
      <ul className="mt-6 space-y-3 text-sm text-white/90">
        <li className="flex items-center gap-2">✓ Unlimited practice sessions</li>
        <li className="flex items-center gap-2">✓ Instant, detailed feedback</li>
        <li className="flex items-center gap-2">✓ Progress tracking</li>
      </ul>
    </div>

    <div className="relative text-sm text-white/70">
      No credit card required.
    </div>
  </>
)

const Signup = () => {
  const { handleRegister, loading } = useAuth()
  const navigate = useNavigate()
  const [serverError, setServerError] = useState('')

  const onSubmit = async (values) => {
    setServerError('')
    const res = await handleRegister(values)
    if (res) {
      navigate('/')
    } else {
      setServerError('Could not create account. Email or username may already exist.')
    }
  }

  return (
    <AuthForm
      brand={brand}
      title="Create your account"
      subtitle="It only takes a minute to get started."
      fields={fields}
      submitLabel="Create account"
      loadingLabel="Creating account…"
      loading={loading}
      serverError={serverError}
      onSubmit={onSubmit}
      footer={
        <>
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-violet-600 hover:underline">
            Sign in
          </Link>
        </>
      }
    />
  )
}

export default Signup
