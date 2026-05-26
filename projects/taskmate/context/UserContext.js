'use client';
// import { useRouter } from "next/navigation";
import { useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const router = useRouter();

  const [error, setError] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);
  const [user, setUser] = useState(null);

  // const router = useRouter();

  useEffect(() => {
    getSessionUser();
  }, []);  

  const getSessionUser = async () => {
    setLoadingUser(true);
    try {
      const response = await fetch(`/api/sessionUser`);

      if (response.status === 401) {
        setUser(null);
        setError("Unauthorized access, please login!");
        setLoadingUser(false);
        throw new Error("Unauthorized access, please login!");
      }

      if (response.ok || response.status === 200) {
        const data = await response.json();
        setUser(data.user);
        setLoadingUser(false);
      }

    } catch (err) {
      console.log(err);
      setError(err.message);
      setLoadingUser(false);
      // toast.error(err.message);
    } finally {
      setLoadingUser(false);
    }
  }

  const logout = async () => {
    setLoadingUser(true);
    try {
      const response = await fetch(`/api/logout`, {
        method: "POST"
      });

      if (response.status === 401) {
        router.push("/login");
        return;
      }

      if (!response.ok || response.status !== 204) {
        throw new Error("There was a server side error!");
      }

      setUser(null);
      setError(null);
      setLoadingUser(false);
      router.push("/");

    } catch (error) {
      console.log(error);
      toast.error(error.message);
    } finally {
      setLoadingUser(false);
    }
  }

  const value = {
    loadingUser,
    error,
    user,
    getSessionUser,
    logout
  }

  return (
    <UserContext.Provider value={value}>
      { children }
    </UserContext.Provider>
  );
}

export const useUser = () => {
  const context = useContext(UserContext);
  return context;
} 