import React from 'react'
import useAuth from '../../features/auth/hooks/auth.hooks'
import { Navigate, Outlet } from 'react-router-dom'

const Protected = () => {
    const {user,loading} = useAuth()

    if(loading) return <div>Loading...</div>
    if(!user)  return <Navigate to="/login" replace />
  return (
 <Outlet/>
  )
}

export default Protected
