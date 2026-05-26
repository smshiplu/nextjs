import { getLoggedInUser } from "@/lib/auth";
import connectDB from "@/lib/connectDB";
import User from "@/models/userModel";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^1[3-9]\d{8}$/;
const countryCodeRegex = /^(\+880)$/;

export async function GET() {
  try {
    await connectDB();

    const user = await getLoggedInUser();
    if (!user) {
      throw { message: "Unauthorized access, please login", status: 401 };
    }

    return Response.json(
      {
        success: true,
        user,
        message: "Profile loaded successfully",
      },
      { status: 200 }
    );
  } catch (error) {
    return new Response(JSON.stringify({ message: error.message }), {
      status: error.status || 500,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }
}

export async function PATCH(request) {
  try {
    await connectDB();

    const user = await getLoggedInUser();
    if (!user) {
      throw { message: "Unauthorized access, please login", status: 401 };
    }

    const updateData = await request.json();

    if (!updateData.full_name || updateData.full_name.trim() === "" || updateData.full_name.trim().length > 15) {
      throw { message: "Please enter a valid full name up to 15 characters", status: 422 };
    }

    if (!updateData.email_address || updateData.email_address.trim() === "" || !emailRegex.test(updateData.email_address)) {
      throw { message: "Please enter a valid email address", status: 422 };
    }

    if (!updateData.country_code || updateData.country_code.trim() === "" || !countryCodeRegex.test(updateData.country_code)) {
      throw { message: "Please enter a valid country code", status: 422 };
    }

    if (!updateData.phone_number || updateData.phone_number.trim() === "" || isNaN(updateData.phone_number) || !phoneRegex.test(updateData.phone_number)) {
      throw { message: "Please enter a valid phone number", status: 422 };
    }

    const existingEmail = await User.findOne({
      email_address: updateData.email_address,
      _id: { $ne: user._id },
    });
    if (existingEmail) {
      throw { message: "Email address already in use", status: 409 };
    }

    const existingPhone = await User.findOne({
      phone_number: updateData.phone_number,
      _id: { $ne: user._id },
    });
    if (existingPhone) {
      throw { message: "Phone number already in use", status: 409 };
    }

    const updatedUser = await User.findByIdAndUpdate(
      user._id,
      {
        full_name: updateData.full_name.trim(),
        email_address: updateData.email_address.trim().toLowerCase(),
        country_code: updateData.country_code.trim(),
        phone_number: updateData.phone_number.trim(),
        avatar: updateData.avatar || user.avatar || "",
      },
      { new: true, runValidators: true, context: "query" }
    ).select("-password");

    if (!updatedUser) {
      throw { message: "Unable to update profile", status: 500 };
    }

    return Response.json(
      {
        success: true,
        user: updatedUser,
        message: "Profile updated successfully",
      },
      { status: 200 }
    );
  } catch (error) {
    return new Response(JSON.stringify({ message: error.message }), {
      status: error.status || 500,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }
}
