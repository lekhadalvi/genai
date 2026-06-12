import { Route, Routes } from 'react-router-dom'
import Login from '../features/auth/pages/Login'
import Register from '../features/auth/pages/Register'
import { Authprovider } from '../features/auth/context/auth.context'
import { Protected } from './components/Protected'
import Home from '../features/auth/pages/Home'
import Interview from '../features/interview/pages/Interview'
import { InterviewProvider } from '../features/interview/context/interview.context'
function App() {
 

  return (
   <Authprovider>
  <Routes>
    <Route path="/" element={<Login />} />
    <Route path="/register" element={<Register />} />
    <Route
      element={
        <InterviewProvider>
          <Protected />
        </InterviewProvider>
      }
    >
      <Route path="/home" element={<Home />} />
      <Route path="/interview" element={<Interview />} />
    </Route>
  </Routes>
</Authprovider>

  )
}

export default App
