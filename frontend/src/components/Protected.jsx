import useAuth from '../../features/auth/hooks/auth.hooks'
import { Navigate, Outlet } from 'react-router-dom'
import Loader from './Loader'

const Protected = () => {
    const {user,loading} = useAuth()

    if(loading) return <Loader />
    if(!user)  return <Navigate to="/login" replace />
  return (
 <Outlet/>
  )
}

export default Protected
