"use client"
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";


export default function NavItem({item, paths}) {
  const [secondLevelPath, setSecondLevelPath] = useState(null);
  const pathname = usePathname();
  const trimmedPath = pathname.split("/")[2];


  useEffect(() => {
    if(trimmedPath !== "undefined") {
      setSecondLevelPath(item.href + "/" + paths.find(path => path === trimmedPath));
    }
  }, [trimmedPath]);
 
  return (
    <li>
      <Link href={item.href} className={`${pathname === item.href || pathname === secondLevelPath  ? "active" : ""} [&.active]:text-blue-900 [&.active]:font-semibold block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:p-0 md:dark:hover:bg-transparent`} aria-current="page">{item.name}</Link>
    </li>
  )
}
