"use client";
import UserDetail from "@/components/Admin/Users/UserDetail";
import { useUser } from "@/context/UserContext";
import { FullScreenLoader } from "@/utils/loadingUI";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Users() {
  const { user, loadingUser } = useUser();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState([]);
  const [users, setUser] = useState([]);

  useEffect(() => {
    if(loadingUser) return;
    if(!user && !user?.isAdmin) {
      return router.push("/");
    }
  }, [user, loadingUser, router]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const [userResponse, todoResponse] = await Promise.all([
        fetch(`/api/admin/users`),
        fetch(`/api/admin/todos`),
      ]);

      if(userResponse.status === 409 || todoResponse.status === 409) {
        return router.push("/");
      }

      if(!userResponse.ok || userResponse.status !== 200 || !todoResponse.ok || todoResponse.status !== 200) {
        throw new Error("Something went wrong!")
      }

      const userData = await userResponse.json();
      const todoData = await todoResponse.json();

      const userWithTodos = userData.allUsers.map(user => {
        user.todos = [];
        todoData.allTodos.filter(todo => {
          if(todo.user_id === user._id) {
            user.todos.push(todo);
          }
        });
        return user;
      });

      const adminUser = userWithTodos.find(user => user.isAdmin === true);
      const sortedUsers = userWithTodos.filter(user => user.isAdmin !== true);
      sortedUsers.unshift(adminUser); // keep Admin user in first index
      
      setUser(sortedUsers);
      setIsLoading(false);

    } catch (error) {

      console.log(error);
      setIsLoading(false);
      toast.error(error.message);

    } finally {
      setIsLoading(false);
    }

  }

    if(isLoading) {
      return (
        <main className="min-h-screen px-6 py-12 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
          <FullScreenLoader/>
        </main>
      )
   }

  return (
    <div className="p-4 sm:ml-64 mt-4 sm:mt-8">
      <div className="p-4 border  border-zinc-300 dark:border-zinc-800 border-dashed rounded-lg overflow-hidden">
        <div className="rounded-lg border border-gray-500 overflow-hidden shadow-xs">
          {users.length > 0 && users.map(user => (
            <UserDetail key={user._id} user={user} />
          ))}
        </div>
      </div>
    </div>
  )
}
