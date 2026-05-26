"use client";

import { useUser } from "@/contexts/UserContext";
import ErrorComponent from "./ErrorComponent";
import LoadingComponent from "./LoadingComponent";

export default function StateHandler({ children }) {
  const { loading, error } = useUser();

  if (loading) {
    return (
      <div className="w-full h-screen  relative">
        <LoadingComponent />
      </div>
    )
  }

  if (error) {
    return (
      <div className="w-full h-screen  relative">
        <ErrorComponent message={error} />
      </div>
    )
  }

  return children;
}
