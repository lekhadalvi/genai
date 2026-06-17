import { Route, Routes } from 'react-router-dom'
import { AuthProvider } from '../features/auth/context/auth.context'

import Home from '../features/auth/pages/Home'
import Auth from '../features/auth/pages/Auth'
import Protected from './components/Protected'
import PublicOnly from './components/PublicOnly'
import Interview from '../features/interview/page/Interview'
import Layout from './components/Layout'

function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Public-Only Routes (e.g., Auth forms) */}
        <Route element={<PublicOnly />}>
          <Route path="/login" element={<Auth />} />
          <Route path="/signup" element={<Auth />} />
        </Route>

        {/* Protected Routes sharing a Layout */}
        <Route element={<Protected />}>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/interview" element={<Interview />} />
          </Route>
        </Route>
      </Routes>
    </AuthProvider>
  )
}

export default App
