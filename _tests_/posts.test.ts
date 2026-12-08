import { expect, test } from "@jest/globals";
import { getAllPosts, getPostBySlug } from "../app/posts";

test("lists all four Markdown posts", () => {
  const posts = getAllPosts();

  expect(posts).toHaveLength(4);
  expect(posts.map((post) => post.slug)).toEqual(
    expect.arrayContaining(["Post1", "Post2", "Post3", "Post4"]),
  );
});

test("reads a post's frontmatter and content", () => {
  const post = getPostBySlug("Post1");

  expect(post?.title).toBe("Deploying My First Weather App");
  expect(post?.content).toContain("Next.js");
});

test("reads a posts lead image", () => {
  const post = getPostBySlug("Post4");
  expect(post?.image).toBe("/api-image.png");
});
