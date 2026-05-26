"use client";

import { useUser } from "@/contexts/UserContext";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import LoggedInMenu from "./LoggedInMenu";
import LoggedOutMenu from "./LoggedOutMenu";
import ThemeToggle from "./ThemeToggle";

export default function Header() {

  const { user, logout } = useUser();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  
  const toggleDropdown = () => {
    if(!user) {
      setIsDropdownOpen(false);
      return 
    }
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleLogout = async () => {
    await logout();
    setIsDropdownOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className=" bg-gray-50 dark:bg-gray-900 py-6 border-b border-neutral-300 dark:border-neutral-800">
      <div className="max-w-2xl w-full mx-auto py-4 px-4">
        <div className="flex items-center justify-between">
          <Link href="/">
            <h1 className="text-4xl font-bold text-center text-gray-900 dark:text-white">Todo App</h1>
          </Link>
          <nav>
            <ul className="flex items-center justify-between space-x-4">
              {!user && (
                <LoggedOutMenu /> 
              )}
              
              {user && (
                <LoggedInMenu 
                  ref={dropdownRef}
                  user={user}
                  isDropdownOpen={isDropdownOpen}
                  onToggleDropdown={toggleDropdown}
                  onLogOut={handleLogout}
                />
              )}
              <li>
                <ThemeToggle />
              </li>
            </ul>
          </nav>
          
        </div>
      </div>
    </header>
  )
}
