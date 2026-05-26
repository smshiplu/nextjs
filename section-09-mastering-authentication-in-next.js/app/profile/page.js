"use client";

import { useUser } from "@/contexts/UserContext";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Profile() {
  const { user, fetchUser } = useUser();
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    mobile: "",
    avatar: ""
  });

  useEffect(() => {
    if (!user || Object.keys(user)?.length === 0) {
      router.push("/login");
      return;
    }

    setUserData({
      name: user?.name || "",
      email: user?.email || "",
      mobile: user?.mobile || "",
      avatar: user?.avatar || ""
    });    
  }, [user, router]);


  const handleChange = (e) => {
    const { name, value, files, type } = e.target;

    if (type === "file" && files.length > 0) {
      setAvatarPreview(URL.createObjectURL(files?.[0]));
    } else {
      setAvatarPreview(null);
    }

    setUserData((prev) => ({
      ...prev,
      [name]: type === "file" && files.length > 0 ? files?.[0] : value,
    }));
  };

  const handleEnableEdit  = () => {
    setIsEditing(true);
    setAvatarPreview(null);    
  }

  const handleDisableEdit = () => {
    setIsEditing(false);
    setAvatarPreview(null);
    setUserData({
      name: user?.name || "",
      email: user?.email || "",
      mobile: user?.mobile || "",
      avatar: user?.avatar || ""
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const formData = new FormData();
      formData.append("name", userData?.name);
      formData.append("email", userData?.email);
      formData.append("mobile", userData?.mobile);
      formData.append("avatar", userData?.avatar);

      // console.log("formData contents:", Object.fromEntries(formData.entries()));

      const response = await fetch(`/api/user/${user._id}`, {
        method: "PUT",
        // headers: {
        //   "Content-Type": "application/json"
        // },
        body: formData, // no need to use JSON.stringify. because headers content type is not application/json
      });

      if(response.status === 401) {
        router.push("/login");
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw Error(data.message || "Failed to update profile!");
      }

      toast.success(data.message);
      await fetchUser();
      handleDisableEdit();

    } catch (error) {
      console.error(error);
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      <div className="max-w-2xl mx-auto relative">
        {isLoading && (
          <div role="status" className="absolute -translate-x-1/2 -translate-y-1/2 top-2/4 left-1/2 z-10">
            <svg aria-hidden="true" className="w-8 h-8 text-neutral-tertiary animate-spin fill-brand" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor"/><path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill"/></svg>
            <span className="sr-only">Loading...</span>
          </div>
        )}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
            My Profile
          </h1>

          {!isEditing ? (
            // View Mode
            <div className="space-y-6">
              <div> 
                <div className="w-36 h-36 rounded-full overflow-hidden relative">
                  <Image 
                    src={user?.avatar || "/uploads/user-placeholder.jpg"}
                    alt={user?.name || "user avatar"}
                    fill
                    sizes="144px"
                    placeholder="blur"
                    blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==" 
                    className="object-cover" // Ensures the image fills the circle without stretching
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Name
                </label>
                <p className="text-lg text-gray-900 dark:text-white bg-gray-100 dark:bg-gray-700 p-3 rounded">
                  {user?.name}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Email
                </label>
                <p className="text-lg text-gray-900 dark:text-white bg-gray-100 dark:bg-gray-700 p-3 rounded">
                  {user?.email}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  mobile
                </label>
                <p className="text-lg text-gray-900 dark:text-white bg-gray-100 dark:bg-gray-700 p-3 rounded">
                  {user?.mobile}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Member Since
                </label>
                <p className="text-lg text-gray-900 dark:text-white bg-gray-100 dark:bg-gray-700 p-3 rounded">
                  {new Date(Date(user?.createdAt)).toLocaleDateString()}
                </p>
              </div>

              <button
                onClick={handleEnableEdit}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors"
              >
                Edit Profile
              </button>
            </div>
          ) : (
            // Edit Mode
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <div className="w-36 h-36 rounded-full overflow-hidden relative">
                  <Image 
                    src={avatarPreview || user?.avatar}
                    alt={userData?.name || "User avatar"}
                    fill
                    sizes="144px"
                    placeholder="blur"
                    blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==" 
                    className="object-cover" // Ensures the image fills the circle without stretching
                  />
                </div>
                
                <input 
                  type="file" 
                  name="avatar"
                  className="inline-block my-4 text-sm text-slate-500
                  file:mr-4 file:py-2 file:px-4
                  file:rounded-full file:border-0
                  file:text-sm file:font-semibold
                  file:bg-violet-50 file:text-violet-700
                  hover:file:bg-violet-100"
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={userData.name}
                  onChange={handleChange}
                  disabled={isLoading}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={userData.email}
                  onChange={handleChange}
                  disabled={isLoading}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Mobile
                </label>
                <input
                  type="text"
                  name="mobile"
                  value={userData.mobile}
                  onChange={handleChange}
                  disabled={isLoading}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div className="flex gap-4">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-zinc-400 text-white font-semibold py-3 rounded-lg transition-colors"
                >
                  {isLoading ? "Saving..." : "Save Changes"}
                </button>
                <button
                  type="button"
                  onClick={handleDisableEdit}
                  disabled={isLoading}
                  className="flex-1 bg-gray-600 hover:bg-gray-700 disabled:bg-zinc-400 text-white font-semibold py-3 rounded-lg transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
