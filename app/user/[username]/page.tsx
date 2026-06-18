"use client";

import { useEffect, useState } from "react";

export default function UserProfilePage({
  params,
}: {
  params: Promise<{
    username: string;
  }>;
}) {
  const [userData, setUserData] =
    useState<any>(null);

  const [posts, setPosts] =
    useState<any[]>([]);
    const [following, setFollowing] =
  useState(false);

  useEffect(() => {
    const loadData = async () => {
      const { username } =
        await params;

      const res = await fetch(
        "/api/my-posts",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            username,
          }),
        }
      );

      const data =
        await res.json();

      setPosts(data);

      if (data.length > 0) {
        setUserData({
          username,
        });
      }
    };

    loadData();
  }, [params]);

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <div className="flex items-center gap-6">
        <img
          src="/profile.jpeg"
          alt="profile"
          className="w-24 h-24 rounded-full"
        />

        <div>
  <h1 className="text-3xl font-bold">
    {userData?.username}
  </h1>

  <p className="text-gray-400">
    Public Profile 🚀
  </p>

  <button
    className="mt-3 bg-blue-500 px-4 py-2 rounded"
    onClick={async () => {
      const currentUser = JSON.parse(
        localStorage.getItem("user") || "{}"
      );

      const res = await fetch(
        "/api/follow",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            currentUser:
              currentUser.username,
            targetUser:
              userData.username,
          }),
        }
      );

      const data =
        await res.json();

      setFollowing(
        data.following
      );
    }}
  >
    {following
      ? "Unfollow"
      : "Follow"}
  </button>
</div>
      </div>

      <div className="mt-8 flex gap-8">
        <div>
          <h3 className="font-bold">
            Posts
          </h3>

          <p>{posts.length}</p>
        </div>

        <div>
          <h3 className="font-bold">
            Followers
          </h3>

          <p>120</p>
        </div>

        <div>
          <h3 className="font-bold">
            Following
          </h3>

          <p>80</p>
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-xl font-bold mb-4">
          Posts
        </h2>

        {posts.map((post) => (
          <div
            key={post._id}
            className="bg-zinc-900 p-4 rounded-lg mb-4"
          >
            <p>{post.content}</p>
          </div>
        ))}
      </div>
    </main>
  );
}