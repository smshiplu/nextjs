
export default function Last5Todos({ last5AddedTodos }) {
  return (
    <div className="my-10">
      <h3 className="text-gray-800 dark:text-gray-300 text-xl mb-4">Last 5 Tasks</h3>
      <div className="flex flex-col">
          <div className="overflow-x-auto">
            <div className="inline-block min-w-full ">
                <div className="overflow-hidden border border-gray-200 rounded-lg shadow-sm">
                  <table className="min-w-full text-left text-sm font-light">
                      {/* <!-- Table Header --> */}
                      <thead className="border-b text-gray-700 dark:text-white">
                        <tr>
                        <th scope="col" className="px-6 py-4">Title</th>
                        <th scope="col" className="px-6 py-4">Completed</th>
                        <th scope="col" className="px-6 py-4">User Name</th>
                        <th scope="col" className="px-6 py-4">User Role</th>
                        <th scope="col" className="px-6 py-4">Crated at</th>
                        </tr>
                      </thead>
                      
                      {/* <!-- Table Body --> */}
                      {/* bg-white */}
                      <tbody className="divide-y divide-gray-200">
                        {last5AddedTodos.length > 0 && last5AddedTodos.map(todo => (
                          <tr key={todo._id} className="dark:hover:bg-gray-800/70 hover:bg-gray-50 transition-colors">
                              <td className="whitespace-nowrap px-6 py-4 font-medium truncate">
                                {todo.text.length > 20 ? `${todo.text.split("").splice(0, 20).join("")}...` : todo.text}
                              </td>
                              <td className="whitespace-nowrap px-6 py-4">
                                { todo.completed ? (
                                  <span className="inline-flex items-center rounded-full bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-700/10">Completed</span>
                                ) : (
                                  <span className="inline-flex items-center rounded-full bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10">Pending</span>
                                )}
                              </td>
                              <td className="whitespace-nowrap px-6 py-4">{todo.user.full_name}</td>
                              <td className="whitespace-nowrap px-6 py-4">
                                {todo.isAdmin ? (
                                  <span className="inline-flex items-center rounded-full bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10">Admin</span>
                                ) : (
                                  <span className="inline-flex items-center rounded-full bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-700/10">Member</span>
                                )}
                              </td>
                              <td className="whitespace-nowrap px-6 py-4">
                                { new Date(Date(todo.createdAt)).toLocaleString() }
                              </td>
                          </tr>
                        ))}
                      </tbody>
                  </table>
                </div>
            </div>
          </div>
      </div>
    </div>
  )
}
