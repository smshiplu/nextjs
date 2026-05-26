import { getLoggedInUser } from "@/lib/auth";
import connectDB from "@/lib/connectDB";

export async function GET() {
  try {
    await connectDB();
    const user = await getLoggedInUser();
    if(!user) {
      throw { message: "Unauthorized access, please login", status: 401 }
    }
    
    return Response.json(
      {
        success: true,
        user,
        message: "User exists in session!"
      }, 
      {
        status: 200
      }
    )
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