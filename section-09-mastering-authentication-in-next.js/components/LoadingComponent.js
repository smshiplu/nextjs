export default function LoadingComponent() {
  return (
    <div className="w-full h-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center bg-gray-50 dark:bg-gray-900 z-50">
      <div className="flex flex-col items-center">
        <div className="loader animate-spin ease-linear rounded-full border-8 border-t-8 border-gray-200 dark:border-gray-700 h-16 w-16 mb-4"></div>
        <p className="text-gray-600 dark:text-gray-300">Loading...</p>
      </div>
    </div>
  )
}
