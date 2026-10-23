import { Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from '../features/auth/context/auth.context'

import Home from '../features/auth/pages/Home'
import Auth from '../features/auth/pages/Auth'
import Protected from './components/Protected'
import PublicOnly from './components/PublicOnly'
import Interview from '../features/interview/page/Interview'
import Layout from './components/Layout'
import Reports from '../features/interview/page/Reports'
import Dashboard from '../features/interview/page/Dashboard'
import AdminPage from '../features/admin/pages/AdminPage'

function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Public-Only Routes (e.g., Auth forms) */}
        <Route element={<PublicOnly />}>
          <Route path="/login" element={<Auth />} />
          <Route path="/signup" element={<Auth />} />
        </Route>

        {/* Protected Candidate Routes sharing a Layout */}
        <Route element={<Protected />}>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/interview" element={<Interview />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/report/:id" element={<Dashboard />} />
          </Route>
        </Route>

        {/* Admin Portal Protected Route (credentials from .env) */}
        <Route path="/admin" element={<AdminPage />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  )
}

export default App
