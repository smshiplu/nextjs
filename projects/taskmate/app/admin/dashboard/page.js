'use client';
import Count from "@/components/Admin/Count";
import Last5AddedUser from "@/components/Admin/Last5AddedUser";
import Last5LoggedInUser from "@/components/Admin/Last5LoggedInUser";
import Last5Todos from "@/components/Admin/Last5Todos";
import { useUser } from "@/context/UserContext";
import { FullScreenLoader } from "@/utils/loadingUI";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Dashboard() {
   const {user, loadingUser} = useUser();
   const router = useRouter();
   const [isLoading, setIsLoading] = useState(false);
   const [totalLoggedInUsers, setTotalLoggedInUsers] = useState(0);
   const [totalUser, setTotalUser] = useState(0);
   const [totalTodos, setTotalTodos] = useState(0);
   const [last5LoggedInUsers, setLast5LoggedInUsers] = useState([]);
   const [last5AddedUsers, setLast5AddedUsers] = useState([]);
   const [last5AddedTodos, setLast5AddedTodos] = useState([]);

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
            fetch(`/api/admin/todos`)
         ])

         const userData = await userResponse.json();
         const todoData = await todoResponse.json();

         if(userResponse.status === 409 || todoResponse.status === 409) {
            return router.push("/");
         }

         if(!userResponse.ok || userResponse.status !== 200 || !todoResponse.ok || todoResponse.status !== 200) {
            throw new Error("Something went wrong!")
         }

         setTotalLoggedInUsers(userData.allSessionUsers.length);
         setTotalUser(userData.allUsers.filter(u => u.isAdmin === false).length);

         const sessionUserIds = new Set(userData.allSessionUsers.map(s => s.user_id));

         const sessionUsers = userData.allUsers.filter(u => sessionUserIds.has(u._id));
         setLast5LoggedInUsers(sessionUsers);

         setLast5AddedUsers(userData.last5AddedUsers);

         setTotalTodos(todoData.allTodos.length);

         const todosWithUser = todoData.last5Todos.map(todo => {
            userData.allUsers.forEach(user => {
               if(todo.user_id === user._id) {
                  todo.user = user;
               }
            });
            return todo;
         });
         
         setLast5AddedTodos(todosWithUser);
         setIsLoading(false);

      } catch (error) {
         console.log(error);
         setIsLoading(false);
         toast.error(error.message);
      } finally {
         setIsLoading(false)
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
            <Count 
               totalLoggedInUsers={totalLoggedInUsers}
               totalUser={totalUser}
               totalTodos={totalTodos}
            />
            <Last5AddedUser last5AddedUsers={last5AddedUsers} />

            <Last5LoggedInUser last5LoggedInUsers={last5LoggedInUsers}/>

            <Last5Todos last5AddedTodos={last5AddedTodos} />

         </div>
      </div>
   )
}
