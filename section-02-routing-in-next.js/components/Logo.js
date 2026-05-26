'use client'

import Image from "next/image"
import Link from "next/link"

export default function Logo() {
  return (
    <Link href="/" className="flex items-center space-x-3 rtl:space-x-reverse">
      <Image 
      blurDataURL="..."
      src="https://flowbite.com/docs/images/logo.svg" 
      width={28}
      height={28}
      className="w-7 h-7"
      alt="Flowbite Logo" />
      <span className="self-center text-xl text-heading font-semibold whitespace-nowrap">Flowbite</span>
  </Link>
  )
}
