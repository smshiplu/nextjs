"use client";

import CartCard from "@/components/CartCard";
import { useCart } from '@/contexts/CartContext';

export default function Cart() {
  const {cartList, total} = useCart();

  return (
    <div>
      <h1 className="text-4xl font-semibold underline underline-offset-4">Cart</h1>
      <p className="w-full text-center font-semibold my-10">
        { cartList.length > 0 && (`Cart Item(s): ${cartList.length} / $${(total).toFixed(2)}`) }
      </p>
      <div className="w-full overflow-x-auto mt-6">
        {cartList && cartList.length === 0 ? (
          <p className="text-center text-gray-500 dark:text-gray-400 py-8">Your cart is empty</p>
        ) : (
          <table className="w-full border-collapse border border-gray-300 dark:border-gray-600">
            <thead>
              <tr className="bg-gray-100 dark:bg-gray-800">
                <th className="border border-gray-300 dark:border-gray-600 px-4 py-2 text-left">Product</th>
                <th className="border border-gray-300 dark:border-gray-600 px-4 py-2 text-left">Price</th>
                <th className="border border-gray-300 dark:border-gray-600 px-4 py-2 text-center">Quantity</th>
                <th className="border border-gray-300 dark:border-gray-600 px-4 py-2 text-left">Total</th>
                <th className="border border-gray-300 dark:border-gray-600 px-4 py-2 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {cartList.map((item) => (
                <CartCard key={item.id} item={item} />
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-gray-100 dark:bg-gray-800 font-semibold">
                <td colSpan="3" className="border border-gray-300 dark:border-gray-600 px-4 py-2 text-right">
                  Total:
                </td>
                <td className="border border-gray-300 dark:border-gray-600 px-4 py-2">
                  ${(total).toFixed(2)}
                </td>
                <td className="border border-gray-300 dark:border-gray-600 px-4 py-2"></td>
              </tr>
            </tfoot>
          </table>
        )}
      </div>
    </div>
  )
}
