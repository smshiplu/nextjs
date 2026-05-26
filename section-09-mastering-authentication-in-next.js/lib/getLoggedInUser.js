import Session from "@/models/sessionModel";
import User from "@/models/userModel";
import { createHmac } from "crypto";
import { cookies } from "next/headers";

export default async function getLoggedInUser() {

  const cookieStore = await cookies();

  // get userId from cookie 
  const cookie = cookieStore.get("sid")?.value;
  
  if(!cookie) {
    return false;
  }

  const sessionId = verifyCookie(cookie);

  if(!sessionId) {
    return sessionId;
  }

  // check if this id exists or not in DB
  const session = await Session.findById(sessionId);
  if(!session) {
    return false;
  }

  const user = await User.findById(session.userId);
  if(!user) {
    return false;
  }
  // if everything ok return userId  
  return user;
}

export async function getSessionId() {
  const cookieStore = await cookies();
  const cookie = cookieStore.get("sid")?.value;
  const sessionId = verifyCookie(cookie);
  return sessionId;
}

export function signedCookie(cookie) {
  const signature = createHmac("sha256", process.env.COOKIE_SECRET)
      .update(cookie)
      .digest("hex");

  return `${cookie}.${signature}`;
}

export function verifyCookie(signedCookie) {
  const [cookie, cookieSignature] = signedCookie.split(".");

  const signature = createHmac("sha256", process.env.COOKIE_SECRET)
      .update(cookie)
      .digest("hex");
  
  if(cookieSignature !== signature) {
    return false;
  }

  return cookie;
}
