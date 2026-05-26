'use client';

import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import ThemeToggle from './ThemeToggle';
import TodoFilter from './TodoFilter';
import TodoForm from './TodoForm';
import TodoItem from './TodoItem';


// const initialTodos = [
//   { id: 1, text: 'Learn Next.js', completed: false },
//   { id: 2, text: 'Build a Todo App', completed: true },
//   { id: 3, text: 'Master React', completed: false },
// ];

export default function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    setTodos(todos);
  }, [todos])

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    const response = await fetch(`/todos`);
    const todosData = await response.json(); 
    setTodos(todosData.reverse());
  }

  const addTodo = async (text) => {
    
    const response = await fetch(`/todos`, {
      method: "POST",
      headers: {
        "Content-type": "application/json"
      },
      body: JSON.stringify(text)
    });

    if(response.status !== 201) {
      toast("Todo cannot be created!");
      return;
    }

    const data = await response.json();

    setTodos([data, ...todos]);
    toast("Todo created!");
  };

  const toggleTodo = async (id) => {
    const todoIndex = todos.findIndex(t => t.id === id);
    const todo = todos.find(t=> t.id === id);

    const updatedTodo =  {
      text: todo.text, 
      completed: !todo.completed
    }

    const response = await fetch(`/todos/${id}`, {
      method: "PUT",
      headers: {
        "Content-type": "application/json"
      },
      body: JSON.stringify(updatedTodo)
    });

    if(response.status !== 200) {
      toast("Todo cannot be toggled!");
      return;
    }

    const data = await response.json();

    const newTodos = [...todos];
    newTodos[todoIndex] = data;
    setTodos(newTodos);
    // fetchTodos();

  };

  const editTodo = async (id, newText) => {

    const todoIndex = todos.findIndex(t => t.id === id);
    const todo = todos.find(t => t.id === id);

    let updatedTodo = {
      text: newText,
      completed: todo.completed
    }

    const response = await fetch(`http://localhost:3000/todos/${id}`, {
      method: "PUT",
      headers: {
        "Content-type": "application/json"
      },
      body: JSON.stringify(updatedTodo)
    });

    if(response.status !== 200) {
      toast("Todo cannot be updated!");
      return;
    }

    const data = await response.json();
    
    // fetchTodos();
    const updatedTodos = [...todos];
    updatedTodos[todoIndex] = data;

    setTodos(updatedTodos);
    toast("Todo was edited!");
  };

  const deleteTodo = async (id) => {
    const response = await fetch(`/todos/${id}`, {
      method: "DELETE",
      headers: {
        "Content-type": "application/json"
      }
    });

    if(response.status !== 204) {
      toast("Todo cannot be deleted!");
      return;
    }

    const todoIndex = todos.findIndex(t => t.id === id);
    
    // fetchTodos();

    // todos.splice(todoIndex, 1);
    // setTodos([...todos]);

    const newTodos = todos.filter(t => t.id !== id);
    setTodos(newTodos);
    toast("Todo deleted!");
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'pending') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const pendingCount = todos.filter((todo) => !todo.completed).length;
  const completedCount = todos.filter((todo) => todo.completed).length;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      <ThemeToggle />
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-900 dark:text-white">
          Todo App
        </h1>

        <TodoForm onAddTodo={addTodo} />

        <TodoFilter currentFilter={filter} onFilterChange={setFilter} />

        <div className="mb-6 text-sm text-gray-600 dark:text-gray-400">
          {filter === 'all' && (
            <span>
              Total: {todos.length} | Pending: {pendingCount} | Completed: {completedCount}
            </span>
          )}
          {filter === 'pending' && (
            <span>Pending todos: {pendingCount}</span>
          )}
          {filter === 'completed' && (
            <span>Completed todos: {completedCount}</span>
          )}
        </div>

        <div className="space-y-3">
          {filteredTodos.length === 0 ? (
            <div className="text-center py-12 text-gray-500 dark:text-gray-400">
              {filter === 'all'
                ? 'No todos yet. Add one above!'
                : `No ${filter} todos.`}
            </div>
          ) : (
            filteredTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onEdit={editTodo}
                onDelete={deleteTodo}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}