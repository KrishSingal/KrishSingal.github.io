# Writing a blog post

Every post is a Markdown file, `blog/posts/<slug>.md`, plus an entry in `blog/posts.js`. Don't put the title at the top of the Markdown file; it comes from the entry. LaTeX works with `$...$` and `$$...$$`. See `blog/posts/example.md` (viewable at `blog.html?post=example`) for everything you can write.

## Adding a part to a series

1. Create `blog/posts/<slug>.md`, e.g. `llm-from-scratch-2.md`.
2. Add an entry to `BLOG_POSTS` in `blog/posts.js` with `series` set to the series' slug:

   ```js
   {
     slug: 'llm-from-scratch-2',
     series: 'llm-from-scratch',
     title: 'Attention',
     date: '2026-12-14',
     summary: 'Optional one-line description.',
   },
   ```

Parts are listed oldest first, and get a link to the series under the title and previous/next links at the bottom automatically.

## Starting a new series

1. Write the intro post as `blog/posts/<series-slug>.md`.
2. Add an entry to `BLOG_SERIES` in `blog/posts.js` (same fields as a post, without `series`).

## Drafts

Add `draft: true` to any entry to keep it off the blog page while you work on it. You can still view it at `blog.html?post=<slug>`.

## Images

Put images in `blog/images/` and reference them as `![alt text](blog/images/file.png)`.

## Previewing locally

The post text is loaded with `fetch`, which browsers block for pages opened straight from disk (`file://`). To preview, run this from the repository root and open http://localhost:8000/blog.html:

```sh
python3 -m http.server
```
