"use client";

import { useState } from "react";

type PostCardProps = {
  id: string;
  username: string;
  content: string;
  createdAt?: string;
  likes?: number;
  comments?: string[];
  currentUser: string;
  showDelete: boolean;
  onDelete: () => void;
  onRefresh: () => void;
};

export default function PostCard({
  id,
  username,
  content,
  createdAt,
  likes = 0,
  comments = [],
  currentUser,
  showDelete,
  onDelete,
  onRefresh,
}: PostCardProps) {
  const [comment, setComment] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [editedContent, setEditedContent] =
    useState(content);

  const getTimeAgo = () => {
    if (!createdAt) return "";

    const diff =
      Date.now() -
      new Date(createdAt).getTime();

    const mins = Math.floor(
      diff / 60000
    );

    if (mins < 1) return "Just now";

    if (mins < 60)
      return `${mins} min ago`;

    const hrs = Math.floor(
      mins / 60
    );

    if (hrs < 24)
      return `${hrs} hour ago`;

    const days = Math.floor(
      hrs / 24
    );

    return `${days} day ago`;
  };

  const likePost = async () => {
    await fetch(`/api/posts/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type":
          "application/json",
      },
      body: JSON.stringify({
        action: "like",
      }),
    });

    onRefresh();
  };

  const addComment = async () => {
    if (comment.trim() === "") return;

    await fetch(`/api/posts/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type":
          "application/json",
      },
      body: JSON.stringify({
        action: "comment",
        comment,
      }),
    });

    setComment("");
    onRefresh();
  };

  const saveEdit = async () => {
    await fetch(`/api/posts/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type":
          "application/json",
      },
      body: JSON.stringify({
        action: "edit",
        content: editedContent,
      }),
    });

    setIsEditing(false);
    onRefresh();
  };
    return (
    <div className="bg-zinc-900 p-4 rounded-lg mb-4">
      <h2 className="font-bold text-lg">
        {username}
      </h2>

      <p className="text-xs text-gray-400 mb-2">
        {getTimeAgo()}
      </p>

      {isEditing ? (
        <textarea
          value={editedContent}
          onChange={(e) =>
            setEditedContent(
              e.target.value
            )
          }
          className="w-full p-2 rounded bg-zinc-800 text-white"
        />
      ) : (
        <p>{content}</p>
      )}

      <div className="flex gap-3 mt-4">
        <button
          className="bg-red-500 px-4 py-2 rounded-lg"
          onClick={likePost}
        >
          ❤️ Like ({likes})
        </button>

        {username === currentUser && (
          <>
            {isEditing ? (
              <button
                className="bg-green-600 px-4 py-2 rounded-lg"
                onClick={saveEdit}
              >
                💾 Save
              </button>
            ) : (
              <button
                className="bg-yellow-600 px-4 py-2 rounded-lg"
                onClick={() =>
                  setIsEditing(true)
                }
              >
                ✏️ Edit
              </button>
            )}
          </>
        )}

        {showDelete && (
          <button
            className="bg-gray-700 px-4 py-2 rounded-lg"
            onClick={onDelete}
          >
            🗑️ Delete
          </button>
        )}
      </div>

      <div className="mt-4">
        <input
          type="text"
          placeholder="Add a comment..."
          value={comment}
          onChange={(e) =>
            setComment(e.target.value)
          }
          className="p-2 rounded bg-zinc-700 text-white w-64"
        />

        <button
          className="ml-2 bg-blue-500 px-3 py-2 rounded"
          onClick={addComment}
        >
          Comment
        </button>
      </div>

      <div className="mt-3">
        {comments.map((c, index) => (
          <p
            key={index}
            className="text-sm text-zinc-300"
          >
            💬 {c}
          </p>
        ))}
      </div>
    </div>
  );
}