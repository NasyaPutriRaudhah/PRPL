"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { blogs, editBlog } from "../../data/blogs";

export default function EditBlog({ params }) {
  const { id } = params;
  const blog = blogs.find((b) => b.id === parseInt(id));
  const [title, setTitle] = useState(blog?.title || "");
  const [content, setContent] = useState(blog?.content || "");
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();
    editBlog(id, title, content);
    router.push("/");
  };

  return (
    <main className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Edit Blog</h1>
      <form
        onSubmit={handleSubmit}
        className="bg-white border rounded-lg shadow-sm p-6 space-y-4"
      >
        <input
          type="text"
          placeholder="Judul"
          className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-400"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Konten"
          className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-400"
          rows="5"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />
        <button className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition">
          Update
        </button>
      </form>
    </main>
  );
}
