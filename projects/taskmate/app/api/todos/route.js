// import { readFile, writeFile } from "fs/promises";
import { getLoggedInUser } from "@/lib/auth";
import connectDB from "@/lib/connectDB";
import Todo from "@/models/todoModel";
import User from "@/models/userModel";
import { cookies } from "next/headers";

// DB operations for file(todos.json)

// async function readData() {
//   const todosJsonString = await readFile("todos.json", "utf-8");
//   const todos = JSON.parse(todosJsonString);
//   return todos;
// }

// export async function GET() {
//   const todos = await readData();
//   return Response.json(todos);
// }

// export async function POST(request) {
//   const todos = await readData();
//   const  { text }  = await request.json();
//   console.log(text);
  
//   if(!text.trim()) {
//     return new Response(JSON.stringify({error: "Please enter a todo title"}), {
//       status: 400,
//       headers: {
//         "Content-Type": "application/json"
//       }
//     })
//   }

//   const newTodo = {
//     id: crypto.randomUUID(),
//     text,
//     completed: false
//   }

//   todos.push(newTodo);
//   await writeFile("todos.json", JSON.stringify(todos, null, 2));
  
//   return new Response(JSON.stringify(newTodo), {
//     status: 201,
//     message: "Success" ,
//     headers: {
//       "Content-Type": "application/json"
//     }
//   });
// }


// mongoDB operations

export async function GET() {
  try {
    await connectDB();

    // get user from cookie
    const user = await getLoggedInUser();
    if(!user) {
      throw { message: "Unauthorized access, please login!", status: 401 }
    }

    // find todos by sid
    const todos = await Todo.find({ user_id: user._id });
    const modifiedTodos = todos.map(({ _id: id, text, completed, user_id}) => ({ id, text, completed, user_id }));

    return Response.json(
      {
        success: true,
        todos: modifiedTodos,
        message: "Todos found successfully!"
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

export async function POST(request) {
  try {
    await connectDB();
    const cookieStore = await cookies();
    const sid = cookieStore.get("sid")?.value;
    const sessionUser = await getLoggedInUser();

    // find user with the session id
    const user = await User.findById(sessionUser._id);
    if(!user) {
      throw { message: "Unauthorized access, please login!", status: 401 }
    }

    const newText  = await request.json();
    if(!newText || newText.trim().length === 0  ) {
      throw { message: "Please enter a todo title!", status: 400 }
    }

    const newTodo = {
      user_id: sessionUser._id,
      text: newText,
      completed: false
    }

    const { _id: id, text, completed, user_id } = await Todo.create(newTodo);

    const todo = { id, text, completed, user_id }

    if(!todo || Object.keys(todo).length === 0) {
      throw { message: "Something went wrong!", status: 500 }
    }

    return Response.json(
      {
        success: true,
        todo,
        message: "Todo created successfully!"
      },
      {
        status: 200
      }
    );

  } catch (error) {
    console.log(error);
    return new Response(JSON.stringify({ message: error.message || "There was a server side error!" }), {
      status: error.status || 500,
      headers: {
        "Content-Type": "application/json"
      }
    })
  }
}