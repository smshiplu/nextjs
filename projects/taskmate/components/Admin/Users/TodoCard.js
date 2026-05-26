
export default function TodoCard({ todo }) {
  return (
    <tr className="hover:bg-gray-50 hover:dark:bg-gray-800 transition-colors">
      <td className="whitespace-nowrap px-6 py-4 font-medium text-gray-900 dark:text-white">
        {todo.text.length > 20 ? `${todo.text.split("").splice(0, 20).join("")}...` : todo.text }
      </td>
      <td className="whitespace-nowrap px-6 py-4">
        
        {todo.completed ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-1 text-xs font-medium text-green-700">
            <span className="h-1.5 w-1.5 rounded-full bg-green-600"></span>
            Completed
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-full bg-purple-50 px-2.5 py-1 text-xs font-medium text-purple-700">
            <span className="h-1.5 w-1.5 rounded-full bg-purple-600"></span>
            Pending
          </span>
        )}
      </td>
      <td className="whitespace-nowrap px-6 py-4">
        {new Date(Date(todo.createdAt)).toLocaleString()}
      </td>
      <td className="whitespace-nowrap px-6 py-4 text-right">
        <div className="flex justify-end gap-3">
          <button className="text-indigo-600 hover:text-indigo-900 font-medium cursor-pointer">Edit</button>
          <button className="text-red-600 hover:text-red-900 font-medium cursor-pointer">Delete</button>
        </div>
      </td>
    </tr>
  )
}
