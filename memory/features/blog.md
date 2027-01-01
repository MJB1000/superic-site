---
name: Blog Feature
description: Blog index and post layout logic
type: feature
---
Index (/blog): one reading column of post cards, newest first. Posts in `src/lib/posts.ts` join Sanity's.
Posts (/blog/:slug): `ArticleHeader` with the city scene, then the body through `PortableTextRenderer` (callouts, code blocks, signup card). Sanity hero images show on cards and link previews.
