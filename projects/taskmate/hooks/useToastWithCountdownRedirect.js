// 'use client';
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";

export default function useToastWithCountdownRedirect() {
  const [loadingBeforeRedirect, setLoadingBeforeRedirect] = useState(false);
  const router = useRouter();

  const startCountdown = (message, type, targetPath = "/", seconds = 5) => {
    let timeLeft = seconds;
    setLoadingBeforeRedirect(true);

    // Create initial toast
    let toastId;
    if(type === "success") {
      toastId = toast.success(`${message}. Redirecting in ${timeLeft}s`, {
        autoClose: (seconds + 1) * 1000, 
      });
    } else if(type === "error") {
      toastId = toast.error(`${message}. Redirecting in ${timeLeft}s`, {
        autoClose: (seconds + 1) * 1000, 
      });
    } else {
      toastId = toast.info(`${message}. Redirecting in ${timeLeft}s`, {
        autoClose: (seconds + 1) * 1000, 
      });
    }

    const timer = setInterval(() => {
      timeLeft--;

      if (timeLeft > 0) {
        toast.update(toastId, {
          render: `${message}. Redirecting in ${timeLeft}s`,
        });
      } else {
        clearInterval(timer);
        toast.dismiss(toastId); // Close toast before redirect
        setLoadingBeforeRedirect(false);
        // Delay redirect by 1 second as requested
        setTimeout(() => {
          router.push(targetPath);
        }, 1000);
      }
    }, 1000);
  };

  return { loadingBeforeRedirect, setLoadingBeforeRedirect, startCountdown };

}
