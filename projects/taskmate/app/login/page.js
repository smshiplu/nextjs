'use client';
import { useUser } from "@/context/UserContext";
import useToastWithCountdownRedirect from "@/hooks/useToastWithCountdownRedirect";
import { FullScreenLoader } from "@/utils/loadingUI";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Login() {
  const { user } = useUser();
  const router = useRouter();
  const { getSessionUser } = useUser();
  const { loadingBeforeRedirect, startCountdown } = useToastWithCountdownRedirect();
  // const [isLoading, setIsLoading] = useState(false);
  const [loginData, setLoginData] = useState(
    {
      // username: "nasiruddinshiplu@gmail.com",
      username: 1686183666,
      password: "random"

      // username: "",
      // password: ""
    }
  );

  useEffect(() => {
    if(user) {
      router.push("/")
    }
  }, [user, router]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLoginData(prev => ({
      ...prev,
      [name]: value
    }));
  }

  const handleLogin = async (e) => {
    e.preventDefault();
    
    // setIsLoading(true);
    try {
      // validation
      for (const key in loginData) {
        if (!Object.hasOwn(loginData, key)) continue;
        
        const element = loginData[key];
        if(!element || element.length === 0) {
          const fieldName = `${key[0].toUpperCase()}${key.split("").splice(1).join("").toLowerCase()}`
          throw new Error(`${fieldName} cannot be empty!`);
        }
      }

      const response = await fetch(`/api/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(loginData)
      });      

      const data = await response.json();

      if(!response.ok || response.status !== 200) {
        const errorMessage = data.message || "User cannot be logged in!";
        throw new Error(errorMessage);
      }

      // console.log(data);
      e.target.reset();
      // startCountdown(data.message, "success", "/", 5);
      
      toast.success(data.message || "User logged in successful!");
      await new Promise(resolve => setTimeout(resolve, 1000))
      router.push("/");
      await getSessionUser();

      // setIsLoading(false);

    } catch (error) {
      // setIsLoading(false);
      console.log(error);
      toast.error(error.message);
    } finally {
      // setIsLoading(false);
    }
  }

  return (
    <main className="w-full min-h-screen">
      {loadingBeforeRedirect && (
        // LoadingOverlay("Loading...")
        FullScreenLoader()
      )}

      <div className="p-6 mt-16 mx-auto max-w-2xl h-full text-gray-900 dark:text-white">
        <h1 className="text-2xl font-bold mb-2 ">Account Login</h1>
        <p className="text-gray-500 dark:text-gray-400 mb-6">Please enter your details to sign in.</p>
        
        <form onSubmit={handleLogin} className="space-y-4 w-full">
          {/* Username Field (Email or Phone) */}
          <div>
            <label htmlFor="username" className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">
              Email or Phone Number
            </label>
            <input 
              id="username"
              type="text"
              name="username"
              placeholder="username@mail.com or +880..." 
              className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none dark:bg-gray-900 dark:border-gray-700 dark:text-white transition-all"
              value={loginData?.username || ""}
              onChange={handleChange}
            />
          </div>

          {/* Password Field */}
          <div>
            <div className="flex justify-between mb-1">
              <label htmlFor="password" className="text-sm font-medium text-gray-700 dark:text-gray-300">Password</label>
              <a href="#" className="text-xs text-blue-500 hover:underline">Forgot password?</a>
            </div>
            <input 
              id="password"
              type="password"
              name="password"
              placeholder="••••••••" 
              className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none dark:bg-gray-900 dark:border-gray-700 dark:text-white transition-all"
              value={loginData?.password || ""}
              onChange={handleChange}
            />
          </div>

          {/* Remember Me Checkbox */}
          <div className="flex items-center">
            <input 
              type="checkbox" 
              id="remember" 
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label htmlFor="remember" className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
              Remember me
            </label>
          </div>

          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md transition-colors mt-6 shadow-sm">
            {!loadingBeforeRedirect ? "Log In" : (
              <div role="status" className="flex items-center justify-center gap-2">
                <svg aria-hidden="true" className="w-8 h-8 text-neutral-400 animate-spin fill-neutral-600" viewBox="0 0 100 101" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor"/><path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill"/></svg>
                <span className="sr-only">Logging User...</span>
                <span className="">Please await...</span>
              </div>
            )}
          </button>
          
          <p className="text-sm text-center sm:text-left text-gray-500 dark:text-gray-400 mt-4">
            Don't have an account? <Link href="/registration" className="text-blue-500 hover:underline">Sign up for free</Link>
          </p>
          <p className="text-sm text-center sm:text-left text-gray-500 dark:text-gray-400 mt-4">
            To login as admin, use  below credentials <br />
              Username: nasiruddinshiplu@gmail.com <br />
              Password: Admin@1234
          </p>
        </form>
      </div>
    </main>
  )
}
