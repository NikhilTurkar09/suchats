"use client";

import { useEffect, useState } from "react";

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null);
  const [posts, setPosts] = useState<any[]>([]);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");

    if (!savedUser) {
      window.location.href = "/login";
      return;
    }

    const currentUser = JSON.parse(savedUser);

    setUser(currentUser);

    fetchMyPosts(currentUser.username);
  }, []);

  const fetchMyPosts = async (username: string) => {
    const res = await fetch("/api/my-posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username,
      }),
    });

    const data = await res.json();

    setPosts(data);
  };

  const deletePost = async (id: string) => {
    await fetch("/api/delete-post", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id,
      }),
    });

    setPosts(
      posts.filter(
        (post) => post._id !== id
      )
    );
  };

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <div>
        <h1 className="text-3xl font-bold">
          {user?.username}
        </h1>

        <p className="text-gray-400">
          {user?.email}
        </p>

        <p className="text-gray-400">
          Building SuChats 🔥
        </p>
      </div>

      <div className="mt-6 flex gap-8">
        <div>
          <h3 className="font-bold">Posts</h3>
          <p>{posts.length}</p>
        </div>

        <div>
          <h3 className="font-bold">Followers</h3>
          <p>120</p>
        </div>

        <div>
          <h3 className="font-bold">Following</h3>
          <p>80</p>
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-xl font-bold mb-4">
          My Posts
        </h2>

        {posts.map((post) => (
          <div
            key={post._id}
            className="bg-zinc-900 p-4 rounded-lg mb-4"
          >
            <p>{post.content}</p>

            <button
              className="mt-3 bg-red-500 px-3 py-2 rounded"
              onClick={() =>
                deletePost(post._id)
              }
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}