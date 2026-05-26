'use client' // Error boundaries must be Client Components
 
import { useRouter } from 'next/navigation';
import { startTransition, useEffect } from 'react';
 
export default function Error({ error, reset }) {
  const router = useRouter();
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error)
  }, [error])
 
  return (
    <div className='w-full max-w-7xl mx-auto p-4 min-h-screen flex flex-col items-center justify-center'>
      <h2 className='text-2xl font-semibold'>Something went wrong!</h2>
      <button
        className='my-2 py-1 px-2 cursor-pointer bg-blue-700 rounded'
        onClick={ () => {
           // Attempt to recover by trying to re-render the segment
          startTransition(() => {
            router.refresh();
            reset();
          })
        }}
      >
        Try again
      </button>
    </div>
  )
}