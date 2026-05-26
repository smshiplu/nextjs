import { connectDB } from "@/lib/connectDB";
import getLoggedInUser from "@/lib/getLoggedInUser";
import Todo from "@/models/todoModel";

export async function GET(_, {params}) {
  try {
    await connectDB();
    const user = await getLoggedInUser();

    if(!user) {
      throw { message: "Unauthorized access, please login!", status: 401 };
    }

    const {id: todoId} = await params;

    // const { _id: id, text, completed } = await Todo.findOne({ _id: todoId, userId: user._id });
    const todo = await Todo.findOne({ _id: todoId, userId: user._id });

    if (!todo) {
      throw { message: "Something went wong!", status: 500 };
    }

    const { id, text, completed } = todo;

    return Response.json(
      {
        todo: { id, text, completed },
        message: "Todo was found!"
      }
    );

  } catch (error) {
    console.log(error);

    return new Response(JSON.stringify({ message: error.message}), {
      status: error.status,
      headers: { "Content-Type": "application/json" },
    });
  }
}

export async function PUT(request, { params }) {
  try {
    await connectDB();
    const user = await getLoggedInUser();

    if(!user) {
      throw { message: "Unauthorized access, please login!", status: 401 };
    }

    const { id: todoId } = await params;
    const updatedData = await request.json();

    const todo = await Todo.findByIdAndUpdate(
      { _id: todoId, userId: user._id },
      updatedData,
      { new: true }
    );

    if(!todo) {
      throw { message: "Something went wong!", status: 500 };
    }

    const { _id: id, text, completed } = todo;
    
    return Response.json(
      {
        todo: { id, text, completed },
        message: "Todo was updated successfully!"
      },
      {
        status: 200
      }
    );

  } catch (error) {
    console.log(error);

    return new Response(JSON.stringify({ message: error.message}), {
      status: error.status,
      headers: { "Content-Type": "application/json" },
    });
  }
}

export async function DELETE(_, { params }) {
  try {
    await connectDB();
    const user = await getLoggedInUser();

    if(!user) {
      throw { message: "Unauthorized access, please login!", status: 401 };
    }

    const {id} = await params;

    const todo = await Todo.findByIdAndDelete({ _id: id, userId: user._id });

    if(!todo) {
      throw { message: "Something went wrong!", status: 500 };
    }

    return new Response(null, {
      status: 204,
      statusText: "Todo was deleted successfully!",
      headers: {"content-type": "application/json"},
    });

    // return Response.json(
    //   {
    //     todo: null,
    //     message: "Todo was deleted!"
    //   },
    //   {
    //     status: 204
    //   }
    // );

  } catch (error) {
    console.log(error);
    return new Response(JSON.stringify({ message: error.message}), {
      status: error.status,
      headers: { "Content-Type": "application/json" },
    });
  }
}
