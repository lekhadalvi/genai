import { Route, Routes } from 'react-router-dom'
import { AuthProvider } from '../features/auth/context/auth.context'
import Home from '../features/auth/pages/Home'
import Login from '../features/auth/pages/Login'
import Signup from '../features/auth/pages/Signup'

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </AuthProvider>
  )
}

export default App
