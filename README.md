## Memory Tech Lane

A small blog about my technology learning journey. The home page is a static site generated with Next.js.

## Getting Started

Install the project dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [https://localhost:3000] (https://localhost:3000) in your browser to view the project.

##Adding a Post

Create a `.md` file in the `posts` folder. Add the title, date, and excerpt to the frontmatter. The title should be in the format of `Title: "My Post Title"`.

Make sure to use lowercase and hyphens for the slug. For example, `title: "My Post Title"` should be. and `---` above and below

```Example for markdown

---
title: "My Post Title"
date: "2026-11-11"
excerpt: "This is my post excerpt"
---

Post goes here

```

Run the Jest tests with:

```bash
npm test
```

The tests check that the Markdown posts are listed and that post content can be read.

## Building the Static Site

Create a production build with:

```bash
npm run build
```
