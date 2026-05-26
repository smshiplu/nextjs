
export default function MarketingLayout({ children }) {
  return (
    <>
      <header className="max-w-7xl w-full bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900">Marketing</h1>
        </div>
      </header>
      <main className="max-w-7xl w-full mx-auto py-6 px-4 sm:px-6 lg:px-8">
        {children}
      </main>
    </>
  )
}
