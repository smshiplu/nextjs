import Link from "next/link";

export default function  LoggedOutMenu() {
  return (
    <>
      <li>
        <Link href="/login" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">
          Login
        </Link>
      </li>
      <li>
        <Link href="/register" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">
          Register
        </Link>
      </li>
    </>
  )
}
