import { Route, Routes } from 'react-router-dom'
import { AuthProvider } from '../features/auth/context/auth.context'

import Home from '../features/auth/pages/Home'
import Login from '../features/auth/pages/Login'
import Signup from '../features/auth/pages/Signup'
import Protected from './components/Protected'
import PublicOnly from './components/PublicOnly'
import Interview from '../features/interview/page/Interview'

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route element={<PublicOnly />}>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Route>
        <Route element={<Protected />}>
          <Route path="/" element={<Home />} />
          <Route path="/interview" element={<Interview />} />
        </Route>
      </Routes>
    </AuthProvider>
  )
}

export default App
