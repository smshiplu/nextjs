"use client";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    setProducts(products);
  }, [products])

  useEffect(() => {
    fetchProducts();
  }, [])

  const fetchProducts = async () => {
    // const response = await fetch(`https://api.escuelajs.co/api/v1/products?offset=0&limit=10`);
    const response = await fetch(`/products`);

    if(response.status !== 200) {
      toast.error(response.statusText);
    }
    console.log(response);
    
    const products = await response.json();
        console.log("products:" , products);
    const modifiedProducts = products.map(product => {
      product.quantity = 0
      return product;
    });

    
    setProducts(modifiedProducts);
  }

  return (
    <section className="mt-10">
      <div className="text-gray-800 dark:text-white w-full max-w-7xl mx-auto p-4">
        <div className="cards flex flex-wrap gap-4 min-h-full  justify-around items-stretch">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>

  );
}
