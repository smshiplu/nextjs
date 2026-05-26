import { connectDB } from "@/lib/connectDB";
import getLoggedInUser from "@/lib/getLoggedInUser";
import Todo from "@/models/todoModel";


export async function GET() {
  try {
    await connectDB();
    const user = await getLoggedInUser();
    
    if(!user) {
      throw { message: "Unauthorized access, please login!", status: 401 };
    } 

    const todos = await Todo.find({ userId: user._id });
    
    return Response.json(
      {
        todos: todos.map(({ _id: id, text, completed }) => ({ id, text, completed })),
        message: "Todos fetched successfully!"
      },
      {
        status: 200
      }
    );

  } catch (error) {

    console.log(error);
    return new Response(JSON.stringify({message: error.message}),{
      status: error.status,
      headers: {
        "Content-Type": "application/json"
      }
    });

  }
}

export async function POST(request) {
  try {
    await connectDB();
    const newText = await request.json();
    const user = await getLoggedInUser();

    if(!user) {
      throw { message: "Unauthorized access, please login!", status: 401 };
    }

    if(newText.trim() === "") {
      throw { message: "Please enter a todo title!", status: 400 }
    }

    const newTodo = {
      text: newText.trim(),
      userId: user._id
    }
    const { _id: id, text, completed } = await Todo.create(newTodo);
    const todo = { id, text, completed };
    
    return Response.json(
      {
        todo,
        message: "User created successfully!"
      },
      {
        status: 201
      }
    );

  } catch (error) {
    // console.log(error);
    return new Response(JSON.stringify({message: error.message}),{
      status: error.status,
      headers: {
        "Content-Type": "application/json"
      }
    });
  }
  
}
