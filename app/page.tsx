"use client";

import { Test } from "@/_component/test";

export default function Home() {
  const createdUser = async () => {
    fetch("/api/user", {
      method: "POST",
      body: JSON.stringify({
        username: "",
        email: "",
        post: "",
      }),
    });
  };

  return (
    <div>
      <button
        onClick={() => {
          createdUser();
        }}
      >
        create
      </button>
      <Test />
    </div>
  );
}
