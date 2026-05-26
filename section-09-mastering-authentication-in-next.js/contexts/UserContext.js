'use client';

import { useRouter } from 'next/navigation';
import { createContext, useContext, useEffect, useState } from 'react';
import { toast } from 'react-toastify';

const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const router = useRouter();

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(`/api/user`);
      
      if(response.status === 401) {
        router.push("/login");
        return;
      }

      const data = await response.json();

      if(response.status !== 200) {
        const errorMessage = data.message || response.statusText;
        setError(errorMessage);
        throw new Error(errorMessage);
      }
      
      setUser(data.user);
      setError(null);
      
    } catch (error) {
      console.log(error);
      setUser(null);
      setError(error.message);
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  const logout = async () => {
    try {
      const response = await fetch(`/api/logout`, {
        method: "POST"
      });

      if(response.status === 401) {
        router.push("/login");
        return;
      }

      // const data = await response.json(); // because didn't sent any json type data

      if(!response.ok || response.status !== 204) {
        throw Error("There was a server side error!");
      }

      setUser(null);
      setError(null);
      setLoading(false);
      router.push("/login");

    } catch (error) {
      console.log(error);
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  const value = {
    user,
    loading,
    error,
    fetchUser,
    logout
  }

  return (
    <UserContext.Provider value={value}>
      { children }
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within UserProvider');
  }
  return context;
}