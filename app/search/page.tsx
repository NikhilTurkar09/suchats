"use client";

import { useState } from "react";
import Link from "next/link";
export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [users, setUsers] = useState<any[]>([]);

  const searchUsers = async () => {
    const res = await fetch("/api/search-users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username: query,
      }),
    });

    const data = await res.json();

    setUsers(data);
  };

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <h1 className="text-3xl font-bold mb-6">
        Search Users 🔍
      </h1>

      <div className="flex gap-3">
        <input
          type="text"
          placeholder="Enter username..."
          value={query}
          onChange={(e) =>
            setQuery(e.target.value)
          }
          className="p-3 rounded bg-zinc-800 w-80"
        />

        <button
          onClick={searchUsers}
          className="bg-blue-500 px-4 rounded"
        >
          Search
        </button>
      </div>

      <div className="mt-8">
        {users.map((user) => (
          <Link
  key={user._id}
  href={`/user/${user.username}`}
>
  <div className="bg-zinc-900 p-4 rounded-lg mb-3 hover:bg-zinc-800">
    <h2 className="font-bold">
      {user.username}
    </h2>

    <p className="text-gray-400">
      {user.email}
    </p>
  </div>
</Link>
        ))}
      </div>
    </main>
  );
}