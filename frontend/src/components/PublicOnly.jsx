import useAuth from '../../features/auth/hooks/auth.hooks'
import { Navigate, Outlet } from 'react-router-dom'
import Loader from './Loader'

const PublicOnly = () => {
    const {user,loading} = useAuth()

    if(loading) return <Loader />
    if(user)  return <Navigate to="/" replace />
  return (
 <Outlet/>
  )
}

export default PublicOnly
