"use client";
import { useCart } from "@/contexts/CartContext";

export default function CartCard({ item }) {
  const { increaseQuantity, decreaseQuantity, removeFromCart } = useCart();
  
  return (
    <tr className="hover:bg-gray-50 dark:hover:bg-gray-700">
      <td className="border border-gray-300 dark:border-gray-600 px-4 py-2">
        <div className="flex items-center space-x-3">
          <img
            src={item.image}
            alt={item.name}
            className="w-12 h-12 object-cover rounded"
          />
          <span className="font-medium invisible sm:visible">{item.name}</span>
        </div>
      </td>
      <td className="border border-gray-300 dark:border-gray-600 px-2 py-1">
        ${(item.price).toFixed(2)}
      </td>
      <td className="border border-gray-300 dark:border-gray-600 px-4 py-2 text-center">
        <div className="flex items-center justify-center space-x-2">
          <button
            onClick={() => decreaseQuantity(item)}
            className="w-8 h-8 bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 rounded flex items-center justify-center text-sm font-bold"
            disabled={item.quantity <= 1}
          >
            -
          </button>
          <span className="w-8 text-center">{item.quantity}</span>
          <button
            // onClick={() => updateQuantity(item.id, item.quantity + 1)}
            onClick={ () => increaseQuantity(item) }
            className="w-8 h-8 bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 rounded flex items-center justify-center text-sm font-bold"
          >
            +
          </button>
        </div>
      </td>
      <td className="border border-gray-300 dark:border-gray-600 px-4 py-2">
        ${(item.price * item.quantity).toFixed(2)}
      </td>
      <td className="border border-gray-300 dark:border-gray-600 px-4 py-2 text-center">
        <button
          onClick={() => removeFromCart(item)}
          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
        >
          Remove
        </button>
      </td>
    </tr>
  )
}
