import React from 'react'
import useAuth from '../hooks/auth.hooks'

const displayName = (user) => user?.name || user?.username || 'there'

const Home = () => {
  const { user } = useAuth()

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 py-8">
      <div className="mx-auto px-4">
        <h1 className="text-2xl font-bold tracking-tight mb-2">
          Welcome back, {displayName(user)}!
        </h1>
        <p className="text-gray-600">This is your home dashboard content area.</p>
      </div>
    </div>
  )
}

export default Home
