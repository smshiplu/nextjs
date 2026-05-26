import Link from 'next/link'

export default function LoggedOutMenu() {
  return (
    <>
      <li>
        <Link href="/login" className="text-gray-800 dark:text-white block py-2 px-3 bg-brand rounded md:bg-transparent md:text-fg-brand md:p-0" aria-current="page">Login</Link>
      </li>
      <li>
        <Link href="/registration" className=" text-gray-800 dark:text-white block py-2 px-3 bg-brand rounded md:bg-transparent md:text-fg-brand md:p-0" aria-current="page">Register</Link>
      </li>
    </>
  )
}
