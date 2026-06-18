"use client";
import Link from "next/link";
export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center">
      <h1 className="text-6xl font-bold mb-4">
        Instagram Clone
      </h1>

      <p className="text-gray-400 text-center max-w-md">
        Share photos, connect with friends and explore the world.
      </p>

      <div className="mt-8 flex gap-4">
        <Link href="/login">
  <button
  className="w-full bg-blue-500 p-3 rounded"
  onClick={() => alert("Login Successful")}
>
  Login
</button>
</Link>

<button
  className="bg-green-500 px-6 py-3 rounded-lg"
  onClick={() => alert("Signup page coming soon")}
>
  Test Button
</button>

        <Link href="/signup">
  <button className="bg-zinc-800 px-6 py-3 rounded-lg">
    Sign Up
  </button>
</Link>
      </div>
    </main>
  );
}