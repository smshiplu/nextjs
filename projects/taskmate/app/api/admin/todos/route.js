
import { getLoggedInUser } from "@/lib/auth";
import connectDB from "@/lib/connectDB";
import Todo from "@/models/todoModel";

export async function GET () {
  await connectDB();
  try {
    const user = await getLoggedInUser();
    if(!user || !user.isAdmin) {
      throw { message: "Unauthorized access, please login!", status: 409 }
    }

    const allTodos = await Todo.find();
    if(!allTodos) {
      throw { message: "Something went wrong!", status: 400 }
    }

    const last5Todos = await Todo.find().sort({ _id: -1 }).limit(5);
    if(!last5Todos) {
      throw { message: "Something went wrong!", status: 400 }
    }

    return Response.json(
      {
        success: true,
        allTodos,
        last5Todos,
        message: "Last 5 tasks fetched successfully!"
      },
      {
        status: 200
      }
    )
  } catch (error) {
    // console.log(error);
    return new Response(JSON.stringify({ message: error.message }), {
      status: error.status || 500,
      headers: {
        "Content-Type": "application/json"
      }
    });
  }
} 