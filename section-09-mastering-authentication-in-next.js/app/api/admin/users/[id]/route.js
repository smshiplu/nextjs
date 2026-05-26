import { connectDB } from "@/lib/connectDB";
import getLoggedInUser from "@/lib/getLoggedInUser";
import Todo from "@/models/todoModel";
import User from "@/models/userModel";

// PUT - Update user
export async function PUT(request, { params }) {
  try {
    await connectDB();
    const loggedInUser = await getLoggedInUser();

    if (!loggedInUser || !loggedInUser.isAdmin) {
      throw { message: "Unauthorized! Admin access required", status: 403 };
    }

    const { id } = await params;
    const updateData = await request.json();

    // Check if user exists
    const user = await User.findById(id);
    if (!user) {
      throw { message: "User not found!", status: 404 };
    }

    // Don't allow updating email or mobile to existing values
    if (updateData.email && updateData.email !== user.email) {
      const existingEmail = await User.findOne({ email: updateData.email });
      if (existingEmail) {
        throw { message: "Email already in use!", status: 409 };
      }
    }

    if (updateData.mobile && updateData.mobile !== user.mobile) {
      const existingMobile = await User.findOne({ mobile: updateData.mobile });
      if (existingMobile) {
        throw { message: "Mobile already in use!", status: 409 };
      }
    }

    // Update allowed fields
    const allowedFields = ['name', 'email', 'mobile', 'avatar'];
    allowedFields.forEach(field => {
      if (updateData[field] !== undefined) {
        user[field] = updateData[field];
      }
    });

    await user.save();

    return Response.json(
      {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          mobile: user.mobile,
          avatar: user.avatar
        },
        message: "User updated successfully!"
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

// DELETE - Delete user and their tasks
export async function DELETE(request, { params }) {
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

    // Delete all tasks of this user
    await Todo.deleteMany({ userId: id });

    // Delete the user
    await User.findByIdAndDelete(id);

    return Response.json(
      {
        message: "User and their tasks deleted successfully!"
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
