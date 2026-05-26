
export default function Count({ totalLoggedInUsers, totalUser, totalTodos }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3  gap-4 mb-4">
      <div className="w-full flex items-center justify-center h-24 rounded-base bg-blue-700/70 rounded shadow">
        <p className="text-gray-300 text-center font-semibold">Logged in User(s) <span className="block">{totalLoggedInUsers}</span></p>
      </div>
      <div className="flex items-center justify-center h-24 rounded-base bg-pink-700/70 rounded shadow">
        <p className="text-gray-300 text-center font-semibold">Total User(s) <span className="block text-center">{totalUser}</span></p>
      </div>
      <div className="col-span-full sm:col-span-1 flex items-center justify-center h-24 rounded-base bg-violet-700/70 rounded shadow">
        <p className="text-gray-300 text-center font-semibold">Total Task(s) <span className="block text-center">{totalTodos}</span></p>
      </div>
    </div>
  )
}
