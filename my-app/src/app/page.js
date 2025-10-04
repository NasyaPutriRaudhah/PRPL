import Link from "next/link";
import { blogs } from "./data/blogs";

export default function Home() {
  return (
    <main className="max-w-2xl mx-auto p-6">
      <h1 className="text-4xl font-extrabold mb-6 text-gray-800">
        ✍️ Personal Blog
      </h1>

      <Link
        href="/add"
        className="inline-block mb-6 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
      >
        + Tambah Blog
      </Link>

      <div className="space-y-4">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="border rounded-lg p-4 shadow-sm hover:shadow-md transition bg-white"
          >
            <h2 className="text-2xl font-semibold text-gray-900">
              {blog.title}
            </h2>
            <p className="text-gray-600 mt-2">{blog.content}</p>
            <Link
              href={`/edit/${blog.id}`}
              className="inline-block mt-3 text-sm text-green-600 hover:underline"
            >
              ✏️ Edit
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}
