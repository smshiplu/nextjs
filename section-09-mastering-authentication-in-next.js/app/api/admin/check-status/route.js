import getLoggedInUser from "@/lib/getLoggedInUser";

export async function GET() {
  try {
    const user = await getLoggedInUser();

    if (!user) {
      return Response.json(
        { isAdmin: false, message: "Not logged in" },
        { status: 401 }
      );
    }

    return Response.json(
      {
        isAdmin: user.isAdmin || false,
        userId: user._id,
        userName: user.name,
        email: user.email
      },
      { status: 200 }
    );

  } catch (error) {
    return new Response(JSON.stringify({ 
      isAdmin: false,
      message: "Error checking admin status" 
    }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}
