import { useState } from "react";

export default function TaskList({ todo, onToggleCompleted, onEditTodo, onDelete }) {

  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleEdit = () => {
    if(editText.trim() && editText.trim() !== todo.text) {
      onEditTodo(todo.id, editText.trim());
    }
    setIsEditing(false);
  }

  const handleToggleChange = () => {
    onToggleCompleted(todo.id);
  }

  const handleEnableEdit = () => {
    setIsEditing(true);
  }

  const handleCompleteEdit = () => {
    handleEdit();
    setIsEditing(false);
  }

  const cancelEdit = () => {
    setEditText(todo.text);
    setIsEditing(false);
  }

  const handleKeyPress = (e) => {
    if(e.key === "Enter") {
      handleEdit();
    } else if(e.key === "Escape") {
      cancelEdit();
    }
  }

  const handleDelete = () => {
    onDelete(todo.id);
  }

  return (
    <div className="flex items-center justify-between gap-3 border border-neutral-700 shadow-lg rounded p-2 my-3">
      <div className="flex-1 flex items-center gap-1">
        <input onChange={handleToggleChange} type="checkbox" className="w-4 h-4 border border-default-medium rounded-xs bg-neutral-secondary-medium focus:ring-2 focus:ring-brand-soft" checked={todo.completed ? true : false}></input>
        
        <input 
          type="text" 
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={handleKeyPress}
          className={`${todo.completed && "line-through"} ${isEditing && "ring-1"} text-sm rounded w-full px-2.5 py-2 shadow-xs placeholder:text-body cursor-blink`} 
          disabled={isEditing ? false : true} 
        />
      </div>
      <div className="flex items-center gap-2">
          {!isEditing &&
            (<button onClick={handleEnableEdit} className="cursor-pointer p-1">
             <svg className="w-6 h-6 text-blue-800" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m14.304 4.844 2.852 2.852M7 7H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-4.5m2.409-9.91a2.017 2.017 0 0 1 0 2.853l-6.844 6.844L8 14l.713-3.565 6.844-6.844a2.015 2.015 0 0 1 2.852 0Z"/>
              </svg>
            </button>)
          }
          {
            isEditing && 
            (<button onClick={cancelEdit} className="text-sm text-violet-800 cursor-pointer p-1">Cancel</button>)
          }
          {
            isEditing && 
            (<button onClick={handleCompleteEdit} className="text-sm text-green-800 cursor-pointer p-1">Save</button>)
          }

        <button onClick={handleDelete} className="cursor-pointer p-1">
          <svg className="w-6 h-6 text-rose-800" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 7h14m-9 3v8m4-8v8M10 3h4a1 1 0 0 1 1 1v3H9V4a1 1 0 0 1 1-1ZM6 7h12v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V7Z"/>
          </svg>
        </button>
      </div>
    </div>
  )
}
