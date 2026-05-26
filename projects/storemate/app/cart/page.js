import Cart from "@/components/Cart";


export const metadata = {
  title: "Cart | Shop mate",
  description: "An eCommerce shop created with nextJs",
};


export default function page() {
  return (
    <section className="mt-10">
      <div className="text-gray-800 dark:text-white w-full max-w-7xl mx-auto p-4">
       <Cart />
      </div>
    </section>
  )
}
