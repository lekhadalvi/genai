import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from '../features/auth/context/auth.context'

import Home from '../features/auth/pages/Home'
import Auth from '../features/auth/pages/Auth'
import Protected from './components/Protected'
import PublicOnly from './components/PublicOnly'
import Layout from './components/Layout'
import Loader from './components/Loader'

const Interview = lazy(() => import('../features/interview/page/Interview'))
const Reports = lazy(() => import('../features/interview/page/Reports'))
const Dashboard = lazy(() => import('../features/interview/page/Dashboard'))
const AdminPage = lazy(() => import('../features/admin/pages/AdminPage'))

function App() {
  return (
    <AuthProvider>
      <Suspense fallback={<Loader />}>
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
      </Suspense>
    </AuthProvider>
  )
}

export default App
