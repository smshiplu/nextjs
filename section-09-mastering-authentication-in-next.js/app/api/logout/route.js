import { connectDB } from "@/lib/connectDB";
import { getSessionId } from "@/lib/getLoggedInUser";
import Session from "@/models/sessionModel";
import { cookies } from "next/headers";

export async function POST() {
  try {
    await connectDB();
    const cookieStore = await cookies();
    const sessionId = await getSessionId();
    
    if(!sessionId) {
      throw { message: "Authentication failure!", status: 401 }
    }

    // delete session from DB
    const session = await Session.findByIdAndDelete(sessionId);

    // clear cookie from browser
    if(session) {
      cookieStore.delete("sid");
    }

    return new Response(null, {
      status: 204
    })

  } catch (error) {
    console.log(error);
    return new Response(JSON.stringify({ message: error.message }), {
      status: error.status,
      headers: {
        "Content-type": "application/json"
      }
    })
  }
}