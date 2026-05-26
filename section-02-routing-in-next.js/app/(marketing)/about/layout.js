import Link from "next/link";

export default function AboutLayout({ children }) {
  return (
    <div>
      <nav className="mb-10">
        <ul className="flex space-x-4 text-xl">
          <li><Link href="/about/mission">Mission</Link></li>
          <li><Link href="/about/vision">Vision</Link></li>
        </ul>
      </nav>
      {children}
    </div>
  )
}
