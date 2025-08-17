
/* app/posts/[id]/page.jsx */
export default async function PostPage({ params }) {
  const { id } = params;

  let post;
  try {
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
    if (!res.ok) throw new Error("Failed to fetch post");
    post = await res.json();
  } catch (err) {
    return <p className="text-red-500 text-center mt-10">Error loading post.</p>;
  }

  return (
    <main className="container mx-auto px-6 py-12">
      <div className="bg-gray-900 p-8 rounded-2xl shadow-xl">
        <h1 className="text-3xl font-bold text-emerald-400 mb-4">{post.title}</h1>
        <p className="text-gray-300 leading-relaxed">{post.body}</p>
      </div>
    </main>
  );
}
