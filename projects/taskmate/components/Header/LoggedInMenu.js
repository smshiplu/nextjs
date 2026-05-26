import { useUser } from "@/context/UserContext";
import Link from "next/link";

export default function LoggedInMenu({ dropdownRef, isOpen, setIsOpen }) {

  const { user, logout } = useUser();

  const handleLogout = async ()  => {
    await logout();
    setIsOpen(false);
  }

  return (
    <>
      <li>
        <Link href="/todos" className="text-gray-800 dark:text-white block py-2 px-3 text-white bg-brand rounded md:bg-transparent md:text-fg-brand md:p-0" aria-current="page">Todos</Link>
      </li>
      <li>
        <div className="relative inline-block text-left" ref={dropdownRef}>
          {/* Parent Button with SVG Icon */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center justify-center p-1 rounded-full hover:bg-gray-100 transition-colors border border-gray-200 cursor-pointer"
            aria-expanded={isOpen}
          >
            <svg 
              className="w-6 h-6 text-gray-600" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </button>

          {/* Dropdown Menu */}
          {isOpen && (
            <div className="absolute right-0 mt-2 w-48 origin-top-right rounded-md dark:bg-zinc-900 bg-white text-gray-800 dark:text-white shadow-lg ring-1 ring-black ring-opacity-5 divide-y divide-gray-100 z-50">
              
              {/* 1. User Name Section */}
              <div className="px-4 py-3">
                <p className="text-sm text-gray-500">Signed in as</p>
                <p className="text-md font-semibold truncate">{user?.full_name}</p>
              </div>

              {/* 2. Dashboard Link */}
              {user.isAdmin === true && (
                <div className="py-1">
                  <Link 
                    href="/admin/dashboard" 
                    className="block px-4 py-2 text-sm hover:text-gray-800 hover:bg-gray-50 transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    Dashboard
                  </Link>
                </div>
              )}

              {/* 3. Profile Link */}
              <div className="py-1">
                <Link 
                  href="/profile" 
                  className="block px-4 py-2 text-sm hover:text-gray-800 hover:bg-gray-50 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  Profile
                </Link>
              </div>

              {/* 4. Logout Button */}
              <div className="py-1">
                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                >
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </li>
    </>

  )
}
