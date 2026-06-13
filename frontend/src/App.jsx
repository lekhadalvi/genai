import { Route, Routes } from 'react-router-dom'
import { AuthProvider } from '../features/auth/context/auth.context'
import Home from '../features/auth/pages/Home'
import Login from '../features/auth/pages/Login'
import Signup from '../features/auth/pages/Signup'
import Protected from './components/Protected'

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route element={<Protected />}>
          <Route path="/" element={<Home />} />
        </Route>
      </Routes>
    </AuthProvider>
  )
}

export default App
