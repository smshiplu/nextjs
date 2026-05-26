import { connectDB } from "@/lib/connectDB";
import getLoggedInUser from "@/lib/getLoggedInUser";

export async function GET() {
  try {
    await connectDB();
    const user = await getLoggedInUser();
    
    if(!user) {
      throw { message: "Unauthorized access, please login!", status: 401 }
    }

    return Response.json(
      {
        user,
        message: "User found successfully!"
      },
      {
        status: 200
      }
    );

  } catch (error) {

    console.log(error);
    return new Response(JSON.stringify({ message: error.message }), {
      status: error.status,
      headers: {
        "Content-type": "application/json"
      }
    });
  }
}

