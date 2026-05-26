// 'use client'
import Session from "@/models/sessionModel";
import User from "@/models/userModel";
import { createHmac } from "crypto";
import { cookies } from "next/headers";

export async function getLoggedInUser() {
  const cookieStore = await cookies();

  const signedCookie = cookieStore.get("sid")?.value;
  if(!signedCookie) {
    return false;
  }

  const sessionId = verifyCookie(signedCookie);
  if(!sessionId) {
    return false;
  }

  // find session by session id
  const session = await Session.findById(sessionId);
    if(!session) {
    return false;
  }

  // find user by the cookie's user id
  const user = await User.findById(session.user_id).select("-password");
  if(!user) {
    return false;
  }

  return user;
}

export async function getSessionId() {
  const cookieStore = await cookies();
  const cookie = cookieStore.get("sid")?.value;
  if(!cookie) {
    return false;
  }
  const sessionId = verifyCookie(cookie);
  return sessionId;
}

export function getSignedCookie(cookie) {
  const signature = createHmac("sha256", process.env.COOKIE_SECRET).update(cookie).digest("hex");
  return `${cookie}.${signature}`;
}

export function verifyCookie(signedCookie) {
  const [cookie, signatureFromCookie] = signedCookie.split(".") || [];
  if(!cookie) {
    return false;
  }

  // const signature = createHmac("sha256", process.env.COOKIE_SECRET)
  //                   .update(cookie)
  //                   .digest("hex");

  const signature = getSignedCookie(cookie).split(".")[1];

  if(signature !== signatureFromCookie) {
    return false;
  }

  return cookie;
}