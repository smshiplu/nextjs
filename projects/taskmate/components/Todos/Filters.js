const filters = [
  { key: 'all', label: 'All' },
  { key: 'pending', label: 'Pending' },
  { key: 'completed', label: 'Completed' },
]

export default function Filters({ currentFilter, onFilterChange, counts }) {
  
  return (
    <section className="w-full my-10">
      <div className="flex flex-col sm:flex-row gap-2 items-center justify-between text-sm">
        <div>All({counts.all}) | Pending({counts.pending}) | Completed({counts.completed})</div>
        <div className="flex items-center gap-2">
          { 
            filters.map(filter => (
              <div key={filter.key} >

                {filter.key === "pending" && (" | ")}
                {filter.key === "completed" && (" | ")}

               <button
                onClick={() => onFilterChange(filter.key)}
                className={`${filter.key === currentFilter && "active "} [&.active]:bg-blue-500 px-2 py-0.5 rounded cursor-pointer`}>
                  {filter.label}
                </button>
              </div>
            ))
          }
        </div>
      </div>
    </section>
  )
}
