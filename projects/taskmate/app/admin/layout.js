'use client';
import SidebarMenu from "@/components/Admin/SidebarMenu";
import { useState } from "react";

export default function layout({ children }) {
  const [toggleMenu, setToggleMenu] = useState(true);
  return (
    <main className="min-h-screen px-6 py-12 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
      <SidebarMenu 
        toggleMenu={toggleMenu}
        onToggleMenu={setToggleMenu}
      />
      {children}
    </main>
  )
}
