// "use client";

export default function AddTask({ onAddTodo }) {

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const text = e.target.text.value.trim();
    onAddTodo(text);
    
    e.target.reset();
  }

  return (
    <section className="w-full mt-10">
      <form onSubmit={handleSubmit} className="max-w-lg w-full mx-auto">   
        <label htmlFor="add task" className="block mb-2.5 text-sm font-medium text-heading sr-only ">add task</label>
        <div className="w-full relative">
          <input type="text" name="text" className="border rounded-lg text-heading focus:ring-1 focus:border block w-full px-4 py-3.5 shadow-xs placeholder:text-body" placeholder="Enter a title" />

          <button type="submit" className="bg-neutral-800 dark:bg-white absolute end-1.5 bottom-2.5 text-white box-border border border-transparent shadow-xs font-medium leading-5 rounded px-2 py-1 focus:outline-none focus:scale-95 transition-all cursor-pointer">
            <svg className="w-6 h-6 text-white dark:text-gray-800 text-extrabold" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14m-7 7V5"/>
            </svg>
          </button>
        </div>
      </form>
    </section>
  )
}
