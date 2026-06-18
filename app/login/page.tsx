"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
export default function LoginPage() {
  const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const router = useRouter();
  return (
    <main className="min-h-screen flex items-center justify-center bg-black text-white">
      <div className="w-96 p-8 bg-zinc-900 rounded-lg">
        <h1 className="text-3xl font-bold mb-6">Login</h1>

        <input
  type="email"
  placeholder="Email"
  className="w-full p-3 mb-4 rounded bg-zinc-800"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>

        <input
  type="password"
  placeholder="Password"
  className="w-full p-3 mb-4 rounded bg-zinc-800"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
/>

      <button
  className="w-full bg-blue-500 p-3 rounded"
  onClick={async () => {
  const res = await fetch("/api/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      password,
    }),
  });

  const data = await res.json();

   if (data.success) {
  localStorage.setItem(
    "user",
    JSON.stringify({
      username: data.username,
      email,
    })
  );

  alert(`Welcome ${data.username} 🎉`);
  router.push("/feed");
}else {
    alert(data.message);
  }
}}
>
  Login
</button>
      </div>
    </main>
  );
}