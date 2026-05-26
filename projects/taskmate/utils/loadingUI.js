const LoadingOverlay = ({ message = "Loading..." }) => (
  <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-transparent  text-gray-800 dark:text-white backdrop-blur-sm">
    <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-500 border-t-transparent"></div>
    <p className="mt-4 font-medium text-gray-700">{message}</p>
  </div>
);

const FullScreenLoader = () => (
  <div className="fixed inset-0 z-9999 flex items-center justify-center bg-transparent text-gray-800 dark:text-white">
    <div className="flex flex-col items-center gap-2">
      {/* Animated dots or custom spinner */}
      <div className="flex space-x-2">
        <div className="h-3 w-3 animate-bounce rounded-full bg-blue-500 [animation-delay:-0.3s]"></div>
        <div className="h-3 w-3 animate-bounce rounded-full bg-blue-500 [animation-delay:-0.15s]"></div>
        <div className="h-3 w-3 animate-bounce rounded-full bg-blue-500"></div>
      </div>
      <span className="text-sm font-semibold uppercase tracking-widest">Processing</span>
    </div>
  </div>
);


module.exports = {
  LoadingOverlay,
  FullScreenLoader
}