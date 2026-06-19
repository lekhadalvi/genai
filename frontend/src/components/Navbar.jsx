import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import Logo from './Logo'
import useAuth from "../../features/auth/hooks/auth.hooks"

const initials = (user) => {
  const n = user?.name || user?.username || 'U'
  return n
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}


const Navbar = () => {
    const [isopen,setIsopen] = useState(false)
    const dropdownRef = useRef(null)
  const { user, handleLogout } = useAuth()
  const navigate = useNavigate()

  const onLogout = async () => {
    await handleLogout()
    navigate('/login')
  }

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsopen(false)
      }
    }
    
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
  <nav className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="h-16 flex items-center justify-between">

      {/* Left Side */}
      <div className="flex items-center gap-8">

        <Link to="/" className="flex items-center shrink-0">
          <Logo />
        </Link>

        <div className="hidden md:flex items-center gap-6">

          <NavLink
            to="/"
            className={({ isActive }) =>
              `text-sm font-medium transition-colors ${
                isActive
                  ? "text-[#006960] border-b-2 border-[#006960] pb-1"
                  : "text-slate-600 hover:text-slate-900"
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/interview"
            className={({ isActive }) =>
              `text-sm font-medium transition-colors ${
                isActive
                  ? "text-[#006960] border-b-2 border-[#006960] pb-1"
                  : "text-slate-600 hover:text-slate-900"
              }`
            }
          >
            Reports
          </NavLink>

          <NavLink
            to="/reports"
            className={({ isActive }) =>
              `text-sm font-medium transition-colors ${
                isActive
                  ? "text-[#006960] border-b-2 border-[#006960] pb-1"
                  : "text-slate-600 hover:text-slate-900"
              }`
            }
          >
            Learning Plans
          </NavLink>

        </div>
      </div>

      {/* Right Side */}
      {user ? (
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setIsopen(!isopen)}
            className="w-10 h-10 rounded-full bg-[#0F172A] text-white flex items-center justify-center text-sm font-bold hover:opacity-90 transition"
          >
            {initials(user)}
          </button>

          {isopen && (
            <div className="absolute right-0 mt-3 w-56 bg-white border border-slate-200 rounded-xl shadow-lg overflow-hidden">

              <div className="px-4 py-3 text-xs text-slate-500 border-b truncate">
                {user?.email || user?.username || user?.name}
              </div>

              <Link
                to="/profile"
                onClick={() => setIsopen(false)}
                className="block px-4 py-3 text-sm text-slate-700 hover:bg-slate-50"
              >
                Profile
              </Link>

              <button
                onClick={onLogout}
                className="w-full text-left px-4 py-3 text-sm text-red-600 hover:bg-red-50"
              >
                Logout
              </button>

            </div>
          )}
        </div>
      ) : (
        <Link
          to="/login"
          className="px-4 py-2 rounded-lg bg-[#006960] text-white text-sm font-medium hover:bg-[#00554d]"
        >
          Login
        </Link>
      )}

    </div>
  </div>
</nav>
  )
}

export default Navbar
