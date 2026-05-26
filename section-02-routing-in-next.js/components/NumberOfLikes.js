"use client";

import { useState } from "react";

export default function NumberOfLikes() {
  const [likeCount, setLikeCount] = useState(0);

  return (
    <div onClick={() => setLikeCount(prev => prev + 1)}>{likeCount} Likes</div>
  )
}
