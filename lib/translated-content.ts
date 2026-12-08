import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
export function getTranslation(kind: "blog" | "newsletter", slug: string) {
  const file = ["md", "mdx"]
    .map((extension) => path.join(process.cwd(), "content/zh", kind, `${slug}.${extension}`))
    .find((candidate) => fs.existsSync(candidate));
  if (!file) return null;
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  return {
    title: String(data.title),
    description: String(data.description),
    date: data.date,
    updated: data.updated,
    image: typeof data.image === "string" ? data.image : undefined,
    content,
    format: file.endsWith(".mdx") ? "mdx" as const : "md" as const,
  };
}
