import Link from "next/link";

export default function ServiceItem({ service }) {
  if(typeof window === "undefined") {
    console.log("Running Service Item as Server Component");
  } else {
    console.log("Running Service Item as Client Component");
  }
  return (
    <li><Link href={`${service.href}`}>{service.name}</Link></li>
  )
}
