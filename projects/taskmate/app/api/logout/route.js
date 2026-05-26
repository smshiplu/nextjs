import { getSessionId } from "@/lib/auth";
import connectDB from "@/lib/connectDB";
import Session from "@/models/sessionModel";
import { cookies } from "next/headers";

export async function POST() {
  try {
    await connectDB();
    const cookieStore = await cookies();

    // get session ID
    const sessionId = await getSessionId();
    if(!sessionId) {
      throw { message: "Unauthorized error, please login!", status: 401 }
    }

    // find session from DB using session ID
    const result = await Session.deleteOne({ _id: sessionId });
    if(result.deletedCount === 0) {
      throw { message: "Something went wrong!", status: 500 }
    }

    // clear browser cookie
    cookieStore.delete("sid");

    return new Response(null, {
      status: 204
    });

  } catch (error) {
    console.log(error);
    return new Response(JSON.stringify({ message: error.message}), {
      status: error.status,
      headers: { "Content-Type": "application/json" },
    });
  }
}