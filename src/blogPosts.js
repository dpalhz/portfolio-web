// Shared by the blog page and the terminal: the first paragraph after the
// heading is the summary, the rest is the article body.
export function parsePost(path, markdown) {
  const [, language, filename] = path.match(/\/(en|id)\/([^/]+)\.md$/);
  const [heading, summary, ...sections] = markdown.trim().split(/\r?\n\r?\n/);
  return {
    language,
    slug: filename.replace(/^\d+-/, ""),
    title: heading.replace(/^# /, ""),
    summary,
    body: sections.join("\n\n"),
  };
}

// English posts are the fallback; a translated post replaces its English one.
export function postsForLanguage(posts, language) {
  const available = new Map();
  for (const post of posts) {
    if (post.language === "en" || post.language === language) {
      available.set(post.slug, post);
    }
  }
  return available;
}
