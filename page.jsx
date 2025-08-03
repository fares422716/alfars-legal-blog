import fs from "fs";
import path from "path";

export default async function HomePage() {
  const filePath = path.join(process.cwd(), "data", "posts.json");
  const fileContent = fs.readFileSync(filePath, "utf-8");
  const posts = JSON.parse(fileContent);

  return (
    <main dir="rtl" className="max-w-3xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold text-right">المدونة القانونية</h1>
      {posts.length === 0 && <p className="text-gray-500 text-right">لا توجد مقالات بعد.</p>}
      {posts.map((post, index) => (
        <div key={index} className="p-4 border rounded shadow">
          <h2 className="text-xl font-semibold mb-2">{post.title}</h2>
          <p className="text-gray-700 whitespace-pre-wrap">{post.content}</p>
          <p className="text-sm text-gray-500 mt-2">نشر بتاريخ: {new Date(post.created).toLocaleString("ar-EG")}</p>
        </div>
      ))}
    </main>
  );
}
