'use client';

import Link from "next/link";
import { useState } from "react";
import TodoCard from "./TodoCard";

export default function UserDetail({ user }) {

  const [isToggle, setIsToggle] = useState(false);

  return (
    <>
      <h2 className="flex items-center justify-between p-5 font-medium rtl:text-right text-body rounded-t-lg border border-t-0 border-x-0  border-gray-500 hover:text-heading hover:bg-neutral-secondary-medium gap-3">
        <span onClick={() => setIsToggle(!isToggle)} className="flex-1 text-lg font-semibold">{user.full_name}</span>
        <div className="flex items-center gap-4">
          <Link href={`/admin/users/${user._id}`} className="text-indigo-600 hover:text-indigo-900 ">Edit</Link>

          <button type="button" className="text-red-600 hover:text-red-900 cursor-pointer">
            Delete
          </button>

          <button
            onClick={() => setIsToggle(!isToggle)}
            type="button" 
            className="ml-10 cursor-pointer">
            <svg data-accordion-icon className={`${!isToggle ? 'rotate-180' : 'rotate-0'} w-5 h-5  shrink-0 transition-transform duration-300 ease-in-out`} aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m5 15 7-7 7 7"/></svg>
          </button>
        </div>
      </h2>

      <div id="accordion-collapse-body-1" className={`${isToggle ? "visible" : "hidden"} border border-s-0 border-e-0 border-t-0  border-gray-500`}>
        <div className="p-4 md:p-5">
          {user?.todos.length > 0 ? (
            <div className="w-full max-w-6xl mx-auto p-4">
              {/* <!-- Table Container with Horizontal Scroll for Mobile --> */}
              <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
                <table className="w-full border-collapse bg-white dark:bg-transparent text-left text-sm text-gray-500 dark:text-gray-50">
                
                  <thead className="bg-gray-50 dark:bg-transparent text-xs font-semibold uppercase tracking-wider text-gray-700 dark:text-gray-50">
                    <tr>
                      <th scope="col" className="px-6 py-4">Title</th>
                      <th scope="col" className="px-6 py-4">Status</th>
                      <th scope="col" className="px-6 py-4">Created At</th>
                      <th scope="col" className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  
                  {/* <!-- Table Body --> */}
                  <tbody className="divide-y divide-gray-100 border-t border-gray-100">
                    
                    {user?.todos.map(todo => (
                      <TodoCard key={todo._id} todo={todo} />
                    ))}
                  
                  </tbody>
                </table>
              </div>
            </div>
          ) : <p className="text-center text-amber-900 text-sm">{`${user.full_name} has no Todo yet, `} <Link href="/todos" className="text-indigo-700 underline"> Add One!</Link></p>}
          
        </div>
      </div>
    </>
  )
}
