import React, { useEffect, useRef, useState } from 'react'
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
    <nav className="relative z-50 shadow-xl bg-white">
      <div className=" mx-auto px-4 py-3 flex items-center justify-between">
        
    <div className='flex flex-row '>
            <Link to="/" className="flex items-center">
          <Logo />
        </Link>

        <div className="flex items-center space-x-6 px-10">
          <NavLink 
            to="/" 
            className={({ isActive }) => 
              `text-sm font-medium ${isActive ? 'text-[#006960] border-b border-[#006960]' : 'text-gray-600 hover:text-black'}`
            }
          >
            Home
          </NavLink>
          <NavLink 
            to="/interview" 
            className={({ isActive }) => 
              `text-sm font-medium ${isActive ? 'text-[#006960] border-b border-[#006960]' : 'text-gray-600 hover:text-black'}`
            }
          >
            Report
          </NavLink>
           <NavLink 
            to="/reports" 
            className={({ isActive }) => 
              `text-sm font-medium ${isActive ? 'text-[#006960] border-b border-[#006960]' : 'text-gray-600 hover:text-black'}`
            }
          >
            Plans
          </NavLink>
</div>
    </div>
 {user ? (
            /* Added 'relative' class and 'ref' targeting down below */
            <div className="relative" ref={dropdownRef}>
              <button 
                onClick={() => setIsopen(!isopen)}
                className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-xs font-bold shadow-sm cursor-pointer focus:outline-none"
              >
                {initials(user)}
              </button>
              
              {isopen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg py-1 z-50">
                  <div className="px-4 py-2 text-xs font-semibold text-gray-500 border-b border-gray-100 truncate">
                    {user?.email || user.username||user?.name }
                  </div>
                  <Link 
                    to="/profile" 
                    onClick={() => setIsopen(false)}
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                  >
                    Profile
                  </Link>
                  <button 
                    onClick={onLogout} 
                    className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 transition-colors cursor-pointer"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link 
              to="/login" 
              className="text-sm font-medium text-blue-600 hover:text-blue-700"
            >
              Login
            </Link>
          )}
        
      </div>
    </nav>
  )
}

export default Navbar
