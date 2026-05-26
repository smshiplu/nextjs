'use client';
import { useUser } from "@/contexts/UserContext";

export default async function fetchLoggedInUser() {
  const  { fetchUser } = useUser();
  await fetchUser();
}
