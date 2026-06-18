"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
export default function Navbar() {
  const router = useRouter();
  return (
    <nav className="bg-black text-white border-b border-zinc-800 px-8 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold">
        SuChats
      </h1>

      <div className="flex gap-6">
        <Link href="/">Home</Link>
        <Link href="/feed">Feed</Link>
        <Link href="/profile">Profile</Link>
        <Link href="/login">Login</Link>
        <Link href="/signup">Signup</Link>
        <Link href="/about">About</Link>
        <button
  onClick={() => {
  localStorage.removeItem("user");

  alert("Logged Out");

  router.push("/login");
}}
>
  Logout
</button>
      </div>
    </nav>
  );
}