// The blog's contents. Each post's text lives in blog/posts/<slug>.md.
// See blog/README.md for step-by-step instructions.
//
// Fields (used by both lists below):
//   slug    - file name of the post without ".md" (also used in the URL)
//   title   - shown on the list and at the top of the post
//   date    - "YYYY-MM-DD"
//   summary - optional one-line description shown on the list
//   draft   - optional; true hides it from the blog page, but it can still be
//             viewed at blog.html?post=<slug>

// Series: each entry is the series' intro post. Its parts are listed
// underneath it on the blog page, oldest first.
window.BLOG_SERIES = [
  {
    slug: 'llm-from-scratch',
    title: 'Building an LLM from Scratch',
    date: '2026-12-07',
    summary: 'Learning how language models work by implementing one myself. Going through the course materials of CS336 at Stanford',
  },
];

// Posts. Set `series: '<intro slug>'` to list the post under that series.
window.BLOG_POSTS = [
];
