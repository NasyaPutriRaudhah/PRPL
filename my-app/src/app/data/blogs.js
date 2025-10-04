// app/data/blogs.js
export let blogs = [
  { id: 1, title: "Hello World", content: "Ini blog pertama saya." },
  { id: 2, title: "Next.js Blog", content: "Belajar bikin blog dengan Next.js." },
];

// fungsi untuk add/edit
export function addBlog(title, content) {
  const newBlog = { id: Date.now(), title, content };
  blogs.push(newBlog);
  return newBlog;
}

export function editBlog(id, title, content) {
  const index = blogs.findIndex(b => b.id === parseInt(id));
  if (index !== -1) {
    blogs[index] = { ...blogs[index], title, content };
  }
  return blogs[index];
}
