import { useCart } from "@/contexts/CartContext";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";


export default function ProductCard({ product }) {
  const { cartList, addToCart, removeFromCart } = useCart();
  const [isProductExistInCart, setIsProductExistInCart] = useState(false);

  useEffect(() => {
    checkIsProductInCart();
  }, [cartList, product]);

  const checkIsProductInCart  = () => {
    const productFound = cartList.find(item => item.id === product.id);
    productFound ? setIsProductExistInCart(true) : setIsProductExistInCart(false);
  }

  return (
    <div className="card max-w-xs w-full h-full bg-neutral-100 dark:bg-neutral-900 block p-4 border border-slate-500 dark:border-slate-800 rounded-lg shadow-xl overflow-hidden">
      <Link href="/" className="block w-full h-[300] overflow-hidden rounded-lg" >
        <Image 
          src={product.image}
          alt={product.name}
          width={0} 
          height={0}
          sizes="100vw"
          style={{ objectFit:"cover", width: 'auto', height: '100%' }}
          // fill={true}
        />
      </Link>
      
      <Link href="/">
        <h5 className="my-3 text-xl h-14 font-semibold tracking-tight text-heading line-clamp-2">{product.name}</h5>
      </Link>
      <div className="flex items-center justify-between mt-4">
        <p className="text-xl font-bold">$ {product.price}</p>
        {
          !isProductExistInCart ? (
            <button onClick={() => addToCart(product)} className="inline-flex items-center text-body bg-blue-800 text-white box-border border border-blue-900 hover:bg-neutral-blue-900 hover:scale-105 focus:ring-4 focus:ring-neutral-tertiary shadow-xs font-medium leading-5 rounded text-sm px-3 py-2 focus:outline-none cursor-pointer">
              Add To Cart
              <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M21 5L19 12H7.37671M20 16H8L6 3H3M11.5 7L13.5 9M13.5 9L15.5 7M13.5 9V3M9 20C9 20.5523 8.55228 21 8 21C7.44772 21 7 20.5523 7 20C7 19.4477 7.44772 19 8 19C8.55228 19 9 19.4477 9 20ZM20 20C20 20.5523 19.5523 21 19 21C18.4477 21 18 20.5523 18 20C18 19.4477 18.4477 19 19 19C19.5523 19 20 19.4477 20 20Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path> </g></svg>
            </button>
          ) : (
            <button onClick={() => removeFromCart(product)} className="inline-flex items-center text-body bg-red-800 text-white box-border border border-red-900 hover:bg-neutral-blue-900 hover:scale-105 focus:ring-4 focus:ring-neutral-tertiary shadow-xs font-medium leading-5 rounded text-sm px-3 py-2 focus:outline-none cursor-pointer">
              Remove From Cart
              <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M21 5L19 12H7.37671M20 16H8L6 3H3M13.5 3V9M13.5 3L11.5 5M13.5 3L15.5 5M9 20C9 20.5523 8.55228 21 8 21C7.44772 21 7 20.5523 7 20C7 19.4477 7.44772 19 8 19C8.55228 19 9 19.4477 9 20ZM20 20C20 20.5523 19.5523 21 19 21C18.4477 21 18 20.5523 18 20C18 19.4477 18.4477 19 19 19C19.5523 19 20 19.4477 20 20Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path> </g></svg>
            </button>
          )
        }
      </div>
    </div>
  )
}

