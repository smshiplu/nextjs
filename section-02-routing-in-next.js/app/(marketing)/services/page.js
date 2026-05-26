import ServiceItem from "@/components/ServiceItem";
import ServiceList from "@/components/ServiceList";
import { cookies } from "next/headers";

const services = [
  {
    name: "Web Development",  
    description: "Building responsive and modern websites",
    href: "/services/web-development",
  },
  {
    name: "Mobile App Development",
    description: "Creating engaging mobile applications for iOS and Android",
    href: "/services/mobile-app-development",
  },
  {
    name: "UI/UX Design",
    description: "Designing intuitive and user-friendly interfaces",
    href: "/services/ui-ux-design",
  },
  {
    name: "Digital Marketing",
    description: "Promoting your brand through digital channels",
    href: "/services/digital-marketing",
  },
];

export const metadata = {
  title: "Services",
  description: "Learn more about our services",
};

// Force this page to be dynamic and not statically generated at build time
// export const dynamic = "force-dynamic";

export default async function Services({ searchParams }) {
  // await searchParams; // another way to make the page dynamic by awaiting a promise
  console.log("Running Services Page!");
  const myCookies = await cookies();
  console.log("myCookies: ", myCookies);
  
  return (
    <div className="mt-8 space-y-4">
      <h1 className="text-4xl font-bold text-zinc-900 dark:text-white">Services</h1>
      <p>We provide a wide range of services to help you achieve your goals.</p>
      <ServiceList>
        {services.map((service, idx) => (
          <ServiceItem key={idx} service={service} />
        ))}
      </ServiceList>
    </div>
  )
}
