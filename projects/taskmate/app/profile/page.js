'use client';

import EditMode from "@/components/Profile/EditMode";
import ViewMode from "@/components/Profile/ViewMode";
import { useUser } from "@/context/UserContext";
import { FullScreenLoader } from "@/utils/loadingUI";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const MAX_AVATAR_SIZE = 1 * 1024 * 1024; // 1MB

export default function Profile() {
  const router = useRouter();
  const { user, loadingUser, getSessionUser } = useUser();
  const [formData, setFormData] = useState({
    full_name: "",
    email_address: "",
    country_code: "+880",
    phone_number: "",
    avatar: "",
    createdAt: ""
  });
  const [avatarPreview, setAvatarPreview] = useState("");
  const [saving, setSaving] = useState(false);
  const [enableEdit, setEnableEdit] = useState(false);

  useEffect(() => {
    if (loadingUser) return;

    if (user) {
      setFormData({
        full_name: user.full_name || "",
        email_address: user.email_address || "",
        country_code: user.country_code || "+880",
        phone_number: user.phone_number || "",
        avatar: user.avatar || "",
        createdAt: user.createdAt || "",
      });
      setAvatarPreview(user.avatar || "");
      return;
    }
    router.push("/");

  }, [user, loadingUser, router]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file.");
      return;
    }

    if (file.size > MAX_AVATAR_SIZE) {
      toast.error("Profile picture must be smaller than 2MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setFormData((prev) => ({
        ...prev,
        avatar: reader.result || "",
      }));
      setAvatarPreview(reader.result || "");
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const response = await fetch("/api/profile", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Unable to update profile");
      }

      toast.success(data.message || "Profile updated successfully");
      if (getSessionUser) {
        getSessionUser();
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSaving(false);
    }
  };

  const handleCancelEdit = () => {
    setAvatarPreview(user.avatar || "");
    setEnableEdit(false);
  }

  if (loadingUser && !user) {
    return (
      <main className="min-h-screen flex items-center justify-center px-6 py-12 text-gray-700 dark:text-gray-200">
        {FullScreenLoader()}
      </main>
    );
  }

  return (
    <main className="min-h-screen px-6 py-12 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <div className="mx-auto max-w-3xl rounded-lg border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/50 dark:border-slate-700 dark:bg-slate-900 dark:shadow-black/20">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold">Your Profile</h1>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Update your account details and upload a profile picture.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative h-24 w-24 overflow-hidden rounded-full border border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-950">
              {avatarPreview ? (
                <img
                  src={avatarPreview}
                  alt="Profile avatar preview"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-slate-200 text-xl text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {user?.full_name?.split(" ").map((part) => part[0]).join("") || "U"}
                </div>
              )}
            </div>
          </div>
        </div>
        {
          !enableEdit ? 
          (
            // view mode
            <ViewMode 
              formData={formData}
              onEnableEdit={setEnableEdit}
            />
          ) 
          :
          (
            // edit mode
            <EditMode
              formData={formData}
              avatarPreview={avatarPreview}
              saving={saving}
              onHandleSubmit={handleSubmit}
              onHandleCancelEdit={handleCancelEdit}
              onHandleChange={handleChange}
              onHandleFileChange={handleFileChange}
            />
          )
        }
      </div>
    </main>
  );
}
