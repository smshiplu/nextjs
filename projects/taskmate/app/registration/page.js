'use client';
import { useUser } from "@/context/UserContext";
import useToastWithCountdownRedirect from "@/hooks/useToastWithCountdownRedirect";
import { FullScreenLoader } from "@/utils/loadingUI";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Registration() {
  const { user } = useUser();
  const router = useRouter();
  const { loadingBeforeRedirect, startCountdown } = useToastWithCountdownRedirect();
  // const [isLoading, setIsLoading] = useState(false);
  const [userData, setUserData] = useState({
    // full_name: "SM Nasir Uddin",
    // email_address: "nasiruddinshiplu@gmail.com",
    // country_code: "+880",
    // phone_number: "1696183665",
    // password: "random"
    full_name: "",
    email_address: "",
    country_code: "+880",
    phone_number: "",
    password: ""
  });

  useEffect(() => {
    if(user) {
      router.push("/")
    }
  }, [user, router]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData(prev => ({
      ...prev,
      [name]: value
    }));
  }

  const handleRegistration = async (e) => {
    e.preventDefault();
    // setIsLoading(true);
    try {
      // basic validate
      for (const key in userData) {
        if (!Object.hasOwn(userData, key)) continue;
        
        const element = userData[key];
        let filedName = ""; 
        if(!element || element.length === 0) {
          if(key.includes("_")) {
            const words = key.split("_");
            filedName = `${words[0][0].toUpperCase() + words[0].split("").splice(1).join("")} ${words[1][0].toUpperCase() + words[1].split("").splice(1).join("")}`;
          } else {
            filedName = `${key.split("")[0].toUpperCase() + key.split("").splice(1).join("")}`;
          }
          throw new Error(`${filedName} is a required field!`);
        }
      }

      const response = await fetch(`/api/registration`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(userData)
      });
      
      const data = await response.json();

      if(!response.ok) {
        const errorMessage = data.message || "User cannot be created!";
        throw new Error(errorMessage);
      }

      // setIsLoading(false);
      toast.success(data.message || "User created successfully!");
      await new Promise((resolve) => setTimeout(resolve, 5000));
      router.push("/login");

      // startCountdown(data.message, "success", "/login", 3);
      
    } catch (error) {
      // setIsLoading(false);
      console.log(error);
      toast.error(error.message);
    } finally {
      // setIsLoading(false);
    }
  }

  return (
    <main className="min-h-screen px-6 py-12 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      
      { loadingBeforeRedirect && FullScreenLoader() }

      <div className="p-6 mt-16 mx-auto max-w-2xl h-full text-gray-900 dark:text-white">
        <h1 className="text-2xl font-bold mb-2">Create an Account</h1>
        <p className="text-gray-500 dark:text-gray-400 mb-6">Please fill all the required fields.</p>
        <form onSubmit={handleRegistration} className="space-y-4 w-full mx-auto">
          <div>
            <label htmlFor="full-name" className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">Full Name</label>
            <input 
              id="full-name"
              name="full_name"
              type="text" 
              placeholder="John Doe" 
              className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none dark:bg-gray-900 dark:border-gray-700 dark:text-white"
              value={userData.full_name}
              onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="email-address" className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">Email Address</label>
            <input 
              id="email-address"
              name="email_address"
              type="email" 
              placeholder="john@example.com" 
              className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none dark:bg-gray-900 dark:border-gray-700 dark:text-white"
              value={userData.email_address}
              onChange={handleChange}
            />
          </div>
            
          <div>
            <label htmlFor="phone-number" className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">Phone Number</label>
            <div className="flex gap-2">
                <select onChange={handleChange} value={userData.country_code} id="phone-number" name="country_code" className="w-24 px-2 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none bg-gray-50 dark:bg-gray-900 dark:border-gray-700 dark:text-white text-sm">
                  <option value="+880">🇧🇩 +880</option>
                </select>
                <input 
                  type="tel"
                  name="phone_number"
                  placeholder="1xxxxxxxxx" 
                  className="flex-1 px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                  value={userData.phone_number}
                  onChange={handleChange}
                />
            </div>
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">Password</label>
            <input 
              id="password"
              name="password"
              type="password" 
              placeholder="••••••••" 
              className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none dark:bg-gray-900 dark:border-gray-700 dark:text-white"
              value={userData.password}
              onChange={handleChange}
            />
          </div>

          <button 
            type="submit"
            disabled={loadingBeforeRedirect}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-neutral-500 text-white font-semibold py-2 px-4 rounded-md transition-colors mt-6 cursor-pointer disabled:pointer-events-none">
              {!loadingBeforeRedirect ? "Register" : (
                <div role="status" className="flex items-center justify-center gap-2">
                  <svg aria-hidden="true" className="w-8 h-8 text-neutral-400 animate-spin fill-neutral-600" viewBox="0 0 100 101" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor"/><path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill"/></svg>
                  <span className="sr-only">Creating User...</span>
                  <span className="">Please await...</span>
                </div>
              )}
            
          </button>
          
          <p className="text-sm text-center sm:text-left text-gray-500 dark:text-gray-400 mt-4">
            Already have an account? <Link href="/login" className="text-blue-500 hover:underline">Log in</Link>
          </p>
        </form>
      </div>
    </main>
  )
}
