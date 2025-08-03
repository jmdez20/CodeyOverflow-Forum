import React from "react";

export default function Body({ username, profileImg, comment }) {
  return (
    <div>
      <p>{comment}</p>
    </div>
  );
}