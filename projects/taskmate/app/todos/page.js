"use client";
import AddTask from "@/components/Todos/AddTask";
import Filters from "@/components/Todos/Filters";
import Task from "@/components/Todos/Task";
import useToastWithCountdownRedirect from "@/hooks/useToastWithCountdownRedirect";
import { FullScreenLoader } from "@/utils/loadingUI";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Todos() {
  const { loadingBeforeRedirect, startCountdown } = useToastWithCountdownRedirect();
  const router = useRouter();
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");
  const [isLoading, setIsLoading] = useState(false);


  useEffect(() => {
    setTodos(todos);
  }, [todos]);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/todos`);

      const data = await response.json();

      if(response.status === 401) {
        // startCountdown(data.message, "error", "/login", 5);
        router.push("/login");
        throw new Error(data.message);
      }

      if(!response.ok) {
        const errorMessage = data.message;
        throw new Error(errorMessage || "Todos cannot be fetched!");
      }
      
      setTodos(data.todos.reverse());
      setIsLoading(false);

    } catch (error) {
      setIsLoading(false);
      console.log(error);
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  const addTodo = async (text) => {
    setIsLoading(true);
    try {
      if(!text) {
        toast.error("Please add a title!");
        return;
      }

      const response = await fetch(`/api/todos`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(text)
      });

      if(response.status == 401) {
        startCountdown(data.message, "error", "/login", 3);
      }

      const data = await response.json();

      if(!response.ok) {
        const errorMessage = data.message;
        throw new Error(errorMessage || "Todos cannot be created!");
      }

      setTodos([data.todo, ...todos]);
      setIsLoading(false);
      toast.success(data.message);

    } catch (error) {
      setIsLoading(false);
      console.log(error);
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  const toggleCompleted = async (id) => {
    setIsLoading(true);
    try {
      const todo = todos.find(t => t.id === id);
      if(!todo) {
        throw new Error("Something went wrong!");
      }

      const updatedData = {
        text: todo.text,
        completed: !todo.completed
      }
      
      const response = await fetch(`/api/todos/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(updatedData)
      });

      if(response.status == 401) {
        startCountdown(data.message, "error", "/login", 3);
      }

      const data = await response.json();

      if(!response.ok) {
        const errorMessage = data.message;
        throw new Error(errorMessage || "Todo cannot be toggled!")
      }

      const newTodos = [...todos];
      const todoIndex = todos.findIndex(t => t.id === id);
      newTodos[todoIndex] = data.todo;

      setTodos(newTodos);
      setIsLoading(false);
      toast.success(data.message);

    } catch (error) {
      console.log(error);
      setIsLoading(false);
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  const editTodo = async (id, newText) => {
    setIsLoading(true);
    try {
      const todo = todos.find(t => t.id === id);
      if(!todo) {
        throw new Error("Something went wrong!");
        return;
      }

      todo.text= newText;

      const response = await fetch(`/api/todos/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(todo)
      });

      const data = await response.json();
      if(response.status === 401) {
        startCountdown(data.message, "error", "/login", 3);
      }

      if(!response.ok) {
        const errorMessage = data.message;
        throw new Error(errorMessage || "Todo cannot be edited!")
      }

      const newTodos = [...todos];
      const todoIndex = todos.findIndex(t => t.id === id);
      newTodos[todoIndex] = data.todo;
      setTodos(newTodos);
      setIsLoading(false);
      toast.success(data.message);
    } catch (error) {
      setIsLoading(false);
      console.log(error);
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  const deleteTodo = async (id) => {
    setIsLoading(true);
    try {
      const todo = todos.find(t => t.id === id);
      if(!todo) {
        toast.error("Something went wrong!");
        return;
      }

      const response = await fetch(`/api/todos/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json"
        }
      });

      if(response.status == 401) {
        const data = await response.json();
        startCountdown(data.message, "error", "/login", 3);
      }

      if(!response.ok) {
        const data = await response.json();
        const errorMessage = data.message || "Todo cannot be deleted!";
        throw new Error(errorMessage);
      }

      const newTodos = todos.filter(t => t.id !== id);
      setTodos(newTodos);
      setIsLoading(false);
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  const filteredTodos = todos.filter(todo => {
    if(filter === "pending") return !todo.completed;
    if(filter === "completed") return todo.completed;
    return true;
  });
  
  const pendingCount = todos.filter(todo => !todo.completed).length;
  const completedCount = todos.filter(todo => todo.completed).length;

  const filteredTodosCount = {
    all: todos.length,
    pending: pendingCount,
    completed: completedCount
  } 

  return (
    <main className="min-h-screen px-6 py-12 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <div className="py-8 px-4 mx-auto max-w-7xl h-full lg:py-16 relative">
        {isLoading && ( FullScreenLoader() )}
        <AddTask onAddTodo={addTodo} />
        <Filters currentFilter={filter} onFilterChange={setFilter} counts={filteredTodosCount} />
        {
          filteredTodos.length === 0 ? 
          (
            <p className="w-full text-center py-12 text-gray-500 dark:text-gray-400">
              {
                filter === "all" ?
                `No todo yet. Add above one!`
                :
                `No ${filter} todos`
              }
            </p>
          ) 
          : 
          (
            <Task 
              todos={filteredTodos}
              onToggleCompleted={toggleCompleted}
              onEditTodo={editTodo}
              onDelete={deleteTodo}
            />    
          )
        }
      </div>
    </main>
  );
}
