import { connectDB } from "@/lib/connectDB";
import getLoggedInUser from "@/lib/getLoggedInUser";
import Todo from "@/models/todoModel";
import User from "@/models/userModel";

// GET tasks for a specific user
export async function GET(request, { params }) {
  try {
    await connectDB();
    const loggedInUser = await getLoggedInUser();

    if (!loggedInUser || !loggedInUser.isAdmin) {
      throw { message: "Unauthorized! Admin access required", status: 403 };
    }

    const { id } = await params;

    // Check if user exists
    const user = await User.findById(id);
    if (!user) {
      throw { message: "User not found!", status: 404 };
    }

    // Get user tasks
    const tasks = await Todo.find({ userId: id }).lean();

    return Response.json(
      {
        user: {
          id: user._id,
          name: user.name,
          email: user.email
        },
        tasks: tasks.map(task => ({
          id: task._id,
          text: task.text,
          completed: task.completed
        })),
        message: "User tasks fetched successfully!"
      },
      { status: 200 }
    );

  } catch (error) {
    return new Response(JSON.stringify({ message: error.message }), {
      status: error.status || 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}

// PUT - Update user task
export async function PUT(request, { params }) {
  try {
    await connectDB();
    const loggedInUser = await getLoggedInUser();

    if (!loggedInUser || !loggedInUser.isAdmin) {
      throw { message: "Unauthorized! Admin access required", status: 403 };
    }

    const { id } = await params;
    const { taskId, text, completed } = await request.json();

    // Check if user exists
    const user = await User.findById(id);
    if (!user) {
      throw { message: "User not found!", status: 404 };
    }

    // Find and update task
    const task = await Todo.findById(taskId);
    if (!task || task.userId.toString() !== id) {
      throw { message: "Task not found!", status: 404 };
    }

    if (text !== undefined) task.text = text;
    if (completed !== undefined) task.completed = completed;

    await task.save();

    return Response.json(
      {
        task: {
          id: task._id,
          text: task.text,
          completed: task.completed
        },
        message: "Task updated successfully!"
      },
      { status: 200 }
    );

  } catch (error) {
    return new Response(JSON.stringify({ message: error.message }), {
      status: error.status || 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}

// DELETE - Delete user task
export async function DELETE(request, { params }) {
  try {
    await connectDB();
    const loggedInUser = await getLoggedInUser();

    if (!loggedInUser || !loggedInUser.isAdmin) {
      throw { message: "Unauthorized! Admin access required", status: 403 };
    }

    const { id } = await params;
    const { taskId } = await request.json();

    // Check if user exists
    const user = await User.findById(id);
    if (!user) {
      throw { message: "User not found!", status: 404 };
    }

    // Find and delete task
    const task = await Todo.findById(taskId);
    if (!task || task.userId.toString() !== id) {
      throw { message: "Task not found!", status: 404 };
    }

    await Todo.findByIdAndDelete(taskId);

    return Response.json(
      {
        message: "Task deleted successfully!"
      },
      { status: 200 }
    );

  } catch (error) {
    return new Response(JSON.stringify({ message: error.message }), {
      status: error.status || 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}
