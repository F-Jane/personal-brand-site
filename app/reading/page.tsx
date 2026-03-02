import fs from "fs";
import path from "path";
import matter from "gray-matter";
import Link from "next/link";

export default function ReadingPage() {
  const files = fs.readdirSync("content/reading");

  const posts = files.map((filename) => {
    const slug = filename.replace(".md", "");
    const fileContent = fs.readFileSync(
      path.join("content/reading", filename),
      "utf-8"
    );
    const { data } = matter(fileContent);

    return {
      slug,
      title: data.title,
      date: data.date,
    };
  });

  return (
    <div className="max-w-3xl mx-auto py-20 px-6">
      <h1 className="text-4xl font-bold mb-10">阅读</h1>

      <ul className="space-y-6">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link
              href={`/reading/${post.slug}`}
              className="text-2xl hover:underline"
            >
              {post.title}
            </Link>
            <p className="text-gray-500">{post.date}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}