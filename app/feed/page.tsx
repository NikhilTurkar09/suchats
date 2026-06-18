"use client";

import { useEffect, useState } from "react";
import PostCard from "../../components/PostCard";
import Link from "next/link";
export default function FeedPage() {
  const [posts, setPosts] = useState<any[]>([]);
  const [newPost, setNewPost] = useState("");

  useEffect(() => {
    const user = localStorage.getItem("user");

    if (!user) {
      window.location.href = "/login";
      return;
    }

    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    const res = await fetch("/api/posts");
    const data = await res.json();

    setPosts(data);
  };

  const createPost = async () => {
    if (newPost.trim() === "") return;

    const user = JSON.parse(
      localStorage.getItem("user") || "{}"
    );

    await fetch("/api/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username: user.username,
        content: newPost,
      }),
    });

    setNewPost("");
    fetchPosts();
  };

  const deletePost = async (id: string) => {
    await fetch("/api/posts", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id,
      }),
    });

    fetchPosts();
  };

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <h1 className="text-4xl font-bold mb-6">
        SuChats Feed 🚀
      </h1>

      <div className="mb-6">
        <input
          type="text"
          placeholder="What's on your mind?"
          value={newPost}
          onChange={(e) => setNewPost(e.target.value)}
          className="p-3 rounded border border-zinc-700 w-96 bg-zinc-800 text-white"
        />

        <button
          className="ml-3 bg-green-500 px-4 py-3 rounded"
          onClick={createPost}
        >
          Post
        </button>
      </div>
<div className="flex gap-3 mb-4">
  <Link href="/search">
    <button className="bg-blue-500 px-4 py-2 rounded">
      🔍 Search Users
    </button>
  </Link>

  <Link href="/profile">
    <button className="bg-green-500 px-4 py-2 rounded">
      👤 Profile
    </button>
  </Link>
</div>
      {posts.map((post) => {
  const user = JSON.parse(
    localStorage.getItem("user") || "{}"
  );

  return (
    <PostCard
      key={post._id}
      id={post._id}
      username={post.username}
      content={post.content}
      createdAt={post.createdAt}
      likes={post.likes}
      comments={post.comments}
      currentUser={user.username}
      showDelete={
        user.username === post.username
      }
      onRefresh={fetchPosts}
      onDelete={() => deletePost(post._id)}
    />
  );
})}
    </main>
  );
}