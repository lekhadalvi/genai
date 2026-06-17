import { Route, Routes } from 'react-router-dom'
import { AuthProvider } from '../features/auth/context/auth.context'

import Home from '../features/auth/pages/Home'
import Auth from '../features/auth/pages/Auth'
import Protected from './components/Protected'
import PublicOnly from './components/PublicOnly'
import Interview from '../features/interview/page/Interview'

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route element={<PublicOnly />}>
          <Route path="/login" element={<Auth />} />
          <Route path="/signup" element={<Auth />} />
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
