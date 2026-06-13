import { Route, Routes } from 'react-router-dom'
import { AuthProvider } from '../features/auth/context/auth.context'
import Signup from '../features/auth/pages/Signup'
function App() {
 

  return (
   <AuthProvider>
  <Routes>
    <Route path="/" element={<Signup/>} />
  </Routes>
</AuthProvider>


  )
}

export default App
