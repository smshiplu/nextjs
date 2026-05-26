
import { getLoggedInUser } from "@/lib/auth";
import connectDB from "@/lib/connectDB";
import Session from "@/models/sessionModel";
import User from "@/models/userModel";

export async function GET () {
  await connectDB();
  try {
    const user = await getLoggedInUser();
    if(!user || !user.isAdmin) {
      throw { message: "Unauthorized access, please login!", status: 409 }
    }
    const allSessionUsers = await Session.find();
    if(!allSessionUsers) {
      throw { message: "Something went wrong!", status: 400 }
    }

    const allUsers = await User.find().select("-password");
    if(!allUsers) {
      throw { message: "Something went wrong!", status: 400 }
    }

    const last5AddedUsers = await User.find().sort({ createdAt: -1 }).limit(5).select("-password");
    if(!last5AddedUsers) {
      throw { message: "Something went wrong!", status: 400 }
    }

    return Response.json(
      {
        success: true,
        allSessionUsers,
        allUsers,
        last5AddedUsers,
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