/* components/PostList.jsx */
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function PostList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");
        if (!res.ok) throw new Error("Failed to fetch posts");
        const data = await res.json();
        setPosts(data.slice(0, 10)); // limit to 10 posts
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  if (loading) return <p className="text-center text-gray-500">Loading posts...</p>;
  if (error) return <p className="text-center text-red-500">Error: {error}</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
      {posts.map((post) => (
        <div
          key={post.id}
          className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-lg hover:scale-105 transition-transform"
        >
          <h2 className="text-xl font-semibold text-emerald-300">
            {post.title}
          </h2>
          <Link
            href={`/posts/${post.id}`}
            className="text-emerald-400 mt-4 block hover:underline"
          >
            View Details →
          </Link>
        </div>
      ))}
    </div>
  );
}
