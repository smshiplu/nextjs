import TaskList from "./TaskList"

export default function Task({ todos, onToggleCompleted, onEditTodo, onDelete }) {
  return (
    <section className="w-full">
      {
        todos.map(todo => (
          <TaskList 
            key={todo.id} 
            todo={todo}
            onToggleCompleted={onToggleCompleted}
            onEditTodo={onEditTodo}
            onDelete={onDelete}
          />
        ))
      }
    </section>
  )
}
