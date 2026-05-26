import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="w-full min-h-screen">
      <div className="py-8 px-4 mx-auto max-w-7xl w-full h-full lg:py-16 relative">
        <div className="w-full md:w-1/3 pt-40">
          <h1 className="mb-6 text-4xl font-bold tracking-tighter text-heading md:text-5xl lg:text-6xl"><span className="p-2 bg-neutral-600/50 md:bg-transparent text-gray-800 dark:text-white">Manage your tasks in one place</span></h1>
          <p className="mb-8 text-base font-normal text-body md:text-xl "><span className="p-2 bg-neutral-600/50 md:bg-transparent text-gray-800 dark:text-white">Checkout our products and find the best suits for you.</span></p>
          <Link href="/todos" className="text-white bg-blue-700 box-border border border-transparent hover:bg-blue-800 focus:ring-4 focus:ring-blue-600 shadow-xs font-medium leading-5 rounded-lg text-sm px-4 py-2.5 focus:outline-none">Get Started</Link>
        </div>
        <div className="absolute top-4 right-0 w-full md:w-2/3 h-150 overflow-hidden">
          {/* 2. Image component with fill */}
          <Image
            src="home-bg.svg" // Local or remote path
            alt="Background Image"
            fill
            className="object-cover -z-10" // Scales like 'background-size: cover'
            priority // Recommended for images above the fold
          />
        </div>
      </div>
    </main>
  )
}
