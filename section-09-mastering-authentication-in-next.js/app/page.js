import TodoApp from '../components/TodoApp';

export default function Home() {
  return(
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <TodoApp />
      </div>
    </main>
  ) 
}
