import { connectDB } from "@/lib/connectDB";
import getLoggedInUser from "@/lib/getLoggedInUser";
import Todo from "@/models/todoModel";
import User from "@/models/userModel";

// GET last 5 users with their tasks
export async function GET() {
  try {
    await connectDB();
    const loggedInUser = await getLoggedInUser();

    if (!loggedInUser || !loggedInUser.isAdmin) {
      throw { message: "Unauthorized! Admin access required", status: 403 };
    }

    // Get last 5 registered users (excluding admin)
    const users = await User.find({ isAdmin: false })
      .sort({ createdAt: -1 })
      .limit(5)
      .lean();

    // Get tasks for each user
    const usersWithTasks = await Promise.all(
      users.map(async (user) => {
        const tasks = await Todo.find({ userId: user._id }).lean();
        return {
          id: user._id,
          name: user.name,
          email: user.email,
          mobile: user.mobile,
          createdAt: user.createdAt,
          tasksCount: tasks.length,
          tasks: tasks.map(task => ({
            id: task._id,
            text: task.text,
            completed: task.completed
          }))
        };
      })
    );

    return Response.json(
      {
        users: usersWithTasks,
        message: "Users fetched successfully!"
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
