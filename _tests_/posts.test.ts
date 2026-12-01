import { expect, test } from "@jest/globals";
import { getAllPosts, getPostBySlug } from "../app/posts";

test("lists all three Markdown posts", () => {
  const posts = getAllPosts();

  expect(posts).toHaveLength(3);
  expect(posts.map((post) => post.slug)).toEqual(
    expect.arrayContaining(["Post1", "Post2", "Post3"]),
  );
});

test("reads a post's frontmatter and content", () => {
  const post = getPostBySlug("Post1");

  expect(post?.title).toBe("Deploying My First Weather App");
  expect(post?.content).toContain("Next.js");
});
