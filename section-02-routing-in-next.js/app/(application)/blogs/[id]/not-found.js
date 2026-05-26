'use client';
import { usePathname } from "next/navigation";
export default function BlogNotFound() {
  
  const pathname = usePathname().split('/').slice(-1)[0];

  if(!/^\d+$/.test(pathname)) {
    return (
      <div className="mt-8 space-y-4">
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-white">"{pathname}" is Not a Valid Pathname</h1>
        <p>Please ensure the pathname is a valid number.</p>
      </div>
    )
  }

  return (
      <div className="mt-8 space-y-4">
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-white">Post Not Found</h1>
        <p>The post you are looking for does not exist.</p>
    </div>
  )
}
