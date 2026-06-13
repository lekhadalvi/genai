import useAuth from '../../features/auth/hooks/auth.hooks'
import { Navigate, Outlet } from 'react-router-dom'

const PublicOnly = () => {
    const {user,loading} = useAuth()

    if(loading) return <div>Loading...</div>
    if(user)  return <Navigate to="/" replace />
  return (
 <Outlet/>
  )
}

export default PublicOnly
