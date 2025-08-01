"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
const page = () => {
  const router = useRouter();
  const [user, setUser] = useState(true);

  const handleSubmit = () => {
    if (user) {
      router.push("/home/dashboard");
    } else {
      router.push("/home/sorry");
    }
  };

  return (
    <div>
      <h1>Welcome to Home Page</h1>
      <p>Please Login to account</p>
      <button onClick={handleSubmit} style={{cursor:'pointer', border:'1px solid'}}>Login</button>
    </div>
  );
};

export default page;
