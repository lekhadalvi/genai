import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Menu, X, Shield } from 'lucide-react'
import Logo from './Logo'
import useAuth from "../../features/auth/hooks/auth.hooks"
import { useToast } from './toast/ToastContext'

const navItems = [
  { to: "/", label: "Home" },
  { to: "/interview", label: "New Scan" },
  { to: "/reports", label: "Reports" },
]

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
    const [isopen, setIsopen] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)
    const [loggingOut, setLoggingOut] = useState(false)
    const dropdownRef = useRef(null)
  const { user, handleLogout } = useAuth()
  const navigate = useNavigate()
  const toast = useToast()

  const onLogout = async () => {
    if (loggingOut) return
    setLoggingOut(true)
    try {
      await handleLogout()
      toast.success('Logged out successfully')
      navigate('/login')
    } catch (err) {
      console.error(err)
      toast.error(err?.response?.data?.message || 'Failed to log out')
    } finally {
      setLoggingOut(false)
    }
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
  <div className="px-6">
    <div className="h-16 flex items-center justify-between">

      {/* Left Side */}
      <div className="flex items-center gap-8">

        <Link to="/" className="flex items-center shrink-0">
          <Logo />
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive
                    ? "text-[#006960] border-b-2 border-[#006960] pb-1"
                    : "text-slate-600 hover:text-slate-900"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-3">
        {user ? (
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsopen(!isopen)}
              className="w-10 h-10 rounded-full bg-[#0F172A] text-white flex items-center justify-center text-sm font-bold hover:opacity-90 transition cursor-pointer"
            >
              {initials(user)}
            </button>

            {isopen && (
              <div className="absolute right-0 mt-3 w-56 bg-white border border-slate-200 rounded-xl shadow-lg overflow-hidden z-50">

                <div className="px-4 py-3 text-xs text-slate-500 border-b truncate">
                  {user?.email || user?.username || user?.name}
                </div>

                <Link
                  to="/admin"
                  onClick={() => setIsopen(false)}
                  className="px-4 py-3 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2 border-b border-slate-100"
                >
                  <Shield size={14} className="text-teal-600" />
                  <span>Admin Portal</span>
                </Link>

                <button
                  onClick={onLogout}
                  disabled={loggingOut}
                  className="w-full text-left px-4 py-3 text-sm text-red-600 hover:bg-red-50 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                >
                  {loggingOut ? 'Logging out…' : 'Logout'}
                </button>

              </div>
            )}
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Link
              to="/admin"
              className="px-3 py-1.5 text-xs text-slate-600 hover:text-slate-900 font-semibold flex items-center gap-1 border border-slate-200 rounded-lg"
            >
              <Shield size={13} className="text-teal-600" />
              <span>Admin</span>
            </Link>
            <Link
              to="/login"
              className="px-4 py-2 rounded-lg bg-[#006960] text-white text-sm font-medium hover:bg-[#00554d]"
            >
              Login
            </Link>
          </div>
        )}

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

    </div>

    {/* Mobile menu */}
    {mobileOpen && (
      <div className="md:hidden border-t border-slate-100 py-3 flex flex-col gap-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-[#006960]/10 text-[#006960]"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
        <Link
          to="/admin"
          onClick={() => setMobileOpen(false)}
          className="px-3 py-2 rounded-lg text-sm font-medium text-teal-700 hover:bg-teal-50 flex items-center gap-2"
        >
          <Shield size={15} />
          <span>Admin Portal</span>
        </Link>
      </div>
    )}
  </div>
</nav>
  )
}

export default Navbar
