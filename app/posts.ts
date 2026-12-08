import fs from "fs";
import path from "path";
import matter from "gray-matter";

const postsDirectory = path.join(process.cwd(), "posts");

export type PostSummary = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  image?: string;
};

export type Post = PostSummary & { content: string };

function readPost(fileName: string): Post {
  const slug = fileName.replace(/\.md$/, "");
  const fullPath = path.join(postsDirectory, fileName);
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const matterResult = matter(fileContents);
  const { title, date, excerpt, image } =
    matterResult.data as Partial<PostSummary>;

  if (!title || !date || !excerpt) {
    throw new Error(
      `Post "${fileName}" must include title, date, and excerpt frontmatter.`,
    );
  }

  return {
    slug,
    title,
    date,
    excerpt,
    image,
    content: matterResult.content.trim(),
  };
}

export function getAllPosts(): PostSummary[] {
  const fileNames = fs
    .readdirSync(postsDirectory)
    .filter((fileName) => fileName.endsWith(".md"));
  const allPostsData = fileNames.map((fileName) => {
    const { slug, title, date, excerpt, image } = readPost(fileName);
    return { slug, title, date, excerpt, image };
  });
  return allPostsData.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string): Post | undefined {
  const fileName = `${path.basename(slug)}.md`;
  const fullPath = path.join(postsDirectory, fileName);
  if (!fs.existsSync(fullPath)) return undefined;
  return readPost(fileName);
}
