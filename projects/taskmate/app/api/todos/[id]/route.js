// import { readFile, writeFile } from "fs/promises";

import { getLoggedInUser } from "@/lib/auth";
import connectDB from "@/lib/connectDB";
import Todo from "@/models/todoModel";

// DB operations for file(todos.json)

// async function readData() {
//   const todosJsonString = await readFile("todos.json", "utf-8");
//   const todos = JSON.parse(todosJsonString);
//   return todos;
// }

// export async function GET(_, { params }) {
//   const todos = await readData();
//   const { id } = await params;

//   const todo = todos.find(t => t.id === id);

//   if(!todo) {
//     return new Response(JSON.stringify({ error: "Bad request!" }), {
//       status: 400,
//       headers: {
//         "Content-Type": "application/json"
//       }
//     })
//   }

//   return Response.json(todo);
// }

// export async function PUT(request, { params }) {

//   const todos = await readData();
//   const { id } = await params;
//   const updatedData = await request.json();

//   const todo = todos.find(t => t.id === id);

//   if(!todo) {
//     return new Response(JSON.stringify({ error: "Bad request!" }), {
//       status: 400,
//       headers: {
//         "Content-Type": "application/json"
//       }
//     })
//   }

//   const updatedTodo = {...todo, ...updatedData };
//   const todoIndex = todos.findIndex(t => t.id === id);
//   todos[todoIndex] = updatedTodo;

//   await writeFile("todos.json", JSON.stringify(todos, null, 2));

//   return Response.json(updatedTodo);
// }

// export async function DELETE(_, { params }) {

//   const todos = await readData();
//   const { id } = await params;

//   const todo = todos.find(t => t.id === id);
  
//   if(!todo) {
//     return new Response(JSON.stringify({ error: "Bad request!" }), {
//       status: 400,
//       headers: {
//         "Content-Type": "application/json"
//       }
//     })
//   }

//   const todoIndex = todos.findIndex(t => t.id === id);
//   todos.splice(todoIndex, 1);
//   await writeFile("todos.json", JSON.stringify(todos, null, 2));
  
//   return new Response(null, {
//     status: 204,
//      headers: {
//       "Content-Type": "application/json"
//     }
//   });
// }


// mongoDB operations

export async function PUT(request, { params }) {
  try {
    await connectDB();
    const sessionUser = await getLoggedInUser();
    if(!sessionUser) {
      throw { message: "Unauthorized access, please login!", status: 401 }
    }

    const { id: todoId } = await params;

    // find todo by id and user_id
    const todo = await Todo.findOne({ 
      _id: todoId, 
      user_id: sessionUser._id 
    });

    if(!todo) {
      throw { message: "Something went wrong!", status: 400 }
    }

    const updatedData = await request.json();
    const filter = { _id: todoId, user_id: sessionUser._id };
    const update = { $set: updatedData };
    const options = { new: true, runValidators: true };
    
    const { _id: id, text, completed, user_id } = await Todo.findByIdAndUpdate(
      filter, // filters to update todo by its _id and user_id
      update,
      options
    );
    const updatedTodo = { id, text, completed, user_id }

    return Response.json(
      {
        success: true,
        todo: updatedTodo,
        message: "Todo was updated successfully!"
      },
      {
        status: 200
      }
    );

  } catch (error) {
    console.log(error);
    return new Response(JSON.stringify({ message: error.message }), {
      status: error.status || 500,
      headers: {
        "Content-Type": "application/json"
      }
    })
  }
}

export async function DELETE(_, { params }) {
  try {
    await connectDB();
    const sessionUser = await getLoggedInUser();
    if(!sessionUser) {
      throw { message: "Unauthorized access, please login!", status: 401 }
    }

    const { id: todoId } = await params;

    // find todo by id and user_id
    const todo = await Todo.findOne({ 
      _id: todoId, 
      user_id: sessionUser._id 
    });

    if(!todo) {
      throw { message: "Something went wrong!", status: 400 }
    }

    const result = await Todo.deleteOne({ _id: todoId, user_id: sid });
    
    if(result.deletedCount === 0) {
      throw { message: "Something went wrong!", status: 400 }
    }

    return new Response(null, {
      status: 204,
      headers: {
        "Content-Type": "application/json"
      }
    });

  } catch (error) {
    console.log(error);
    return new Response(JSON.stringify({ message: error.message }), {
      status: error.status,
      headers: {
        "Content-Type": "application/json"
      }
    })
  }
}