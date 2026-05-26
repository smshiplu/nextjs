'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import TodoFilter from './TodoFilter';
import TodoForm from './TodoForm';
import TodoItem from './TodoItem';


export default function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');

  const router = useRouter();

  useEffect(() => {
    setTodos(todos);
  }, [todos])

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const response = await fetch(`/api/todos`);
      if(response.status === 401) {
        return router.push("/login");
      }

      const data = await response.json();
      
      if(response.status !== 200) {
        const error = data.message;
        throw Error(error || response.statusText);
      }
      setTodos(data.todos.reverse());

    } catch (err) {
      console.log(err);
      toast.error(err.message);
    }

  }

  const addTodo = async (text) => {
    try {
      const response = await fetch(`/api/todos`, {
        method: "POST",
        headers: {
          "Content-type": "application/json"
        },
        body: JSON.stringify(text)
      });

      if(response.status === 401) {
        router.push("/login");
      }

      const data = await response.json();

      if(response.status !== 201) {
        const error = data.message;
        throw Error(error || response.statusText);
      }

      setTodos([data.todo, ...todos]);
      toast.success(data.message);

    } catch (err) {
      console.log(err);
      toast.error(err.message);
    }
    
  };

  const toggleTodo = async (id) => {
    try {
      const todoIndex = todos.findIndex(t => t.id === id);
      const todo = todos.find(t=> t.id === id);

      const updatedTodo =  {
        text: todo.text, 
        completed: !todo.completed
      }

      const response = await fetch(`/api/todos/${id}`, {
        method: "PUT",
        headers: {
          "Content-type": "application/json"
        },
        body: JSON.stringify(updatedTodo)
      });

      if(response.status === 401) {
        router.push("/login");
      }

      const data = await response.json();

      if(response.status !== 200) {
        const error = data.message;
        throw Error(error || response.statusText);
      }

      const newTodos = [...todos];
      newTodos[todoIndex] = data.todo;
      setTodos(newTodos);
      // fetchTodos();

    } catch (error) {
      // console.log(err);
      toast.error(err.message);
    }

  };

  const editTodo = async (id, newText) => {
    try {
      const todoIndex = todos.findIndex(t => t.id === id);
      const todo = todos.find(t => t.id === id);

      let updatedTodo = {
        text: newText,
        completed: todo.completed
      }

      const response = await fetch(`http://localhost:3000/api/todos/${id}`, {
        method: "PUT",
        headers: {
          "Content-type": "application/json"
        },
        body: JSON.stringify(updatedTodo)
      });

      if(response.statusText === 401) {
        router.push("/login");
      }

      const data = await response.json();

      if(response.status !== 200) {
        const error = data.message;
        throw Error(error || response.statusText);
      }
      
      // fetchTodos();
      const updatedTodos = [...todos];
      updatedTodos[todoIndex] = data.todo;

      setTodos(updatedTodos);
      toast.success(data.message);

    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  const deleteTodo = async (id) => {
    try {

      const response = await fetch(`/api/todos/${id}`, {
        method: "DELETE",
        headers: {
          "Content-type": "application/json"
        }
      });

      if(response.statusText === 401) {
        router.push("/login");
      }

      if(response.status !== 204) {
        const error = await response.json();
        throw Error(error.message || response.statusText);
      }

      const todoIndex = todos.findIndex(t => t.id === id);
      
      // fetchTodos();

      // todos.splice(todoIndex, 1);
      // setTodos([...todos]);

      const newTodos = todos.filter(t => t.id !== id);
      setTodos(newTodos);
      toast.success(response.statusText);

    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'pending') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const pendingCount = todos.filter((todo) => !todo.completed).length;
  const completedCount = todos.filter((todo) => todo.completed).length;

  return (

      <section>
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
      </section>
  );
}