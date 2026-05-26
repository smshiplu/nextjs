'use client'

import { useUser } from '@/contexts/UserContext'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'

export default function Login() {
  const  { user, fetchUser } = useUser();
  const router = useRouter();

  useEffect(() => {
    if(user) {
      router.push("/");
      return;
    }
  }, [user, router]);


  const [formData, setFormData] = useState({
    username: 'test@example.com',
    password: 'random'
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value.trim()
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    try {
      // validation
      for (const key in formData) {
        if (!Object.hasOwn(formData, key)) continue;
        
        const element = formData[key];
        
        if(!element || element.trim() === "") {
          toast.error(`${key.toLocaleUpperCase()} field is required!`);
          return;
        }
      }

      const response = await fetch(`/api/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      if(response.status !== 200) {
        const error = await response.json();
        throw Error(error.message || response.statusText);
      }

      const data = await response.json();
      toast.success(data.message);
      await new Promise((resolve) => setTimeout(resolve, 2000));
      router.push("/");
      await fetchUser();

    } catch (err) {
      console.log(err);
      toast.error(err.message)
    }

  }

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full mx-auto space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900 dark:text-white">
            Sign in to your account
          </h2>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <label htmlFor="username" className="sr-only">
                Email address or Mobile Number
              </label>
              <input
                id="username"
                name="username"
                type="text"
                // required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 placeholder-gray-500 dark:placeholder-gray-400 text-gray-900 dark:text-white rounded-t-md bg-white dark:bg-gray-800 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                placeholder="Email Address or Mobile Number"
                value={formData.username}
                onChange={handleChange}
              />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                // required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 placeholder-gray-500 dark:placeholder-gray-400 text-gray-900 dark:text-white rounded-b-md bg-white dark:bg-gray-800 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-600"
            >
              Sign in
            </button>
          </div>
        </form>
      </div>
      <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-10">
        Don't have an account?{' '}
        <Link href="/register" className="font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-500 dark:hover:text-indigo-400">
          Sign up
        </Link>
      </p>
    </main>
  )
}
