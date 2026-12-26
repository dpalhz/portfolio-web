const WORDS_PER_MINUTE = 200;

// Shared by the blog page and the terminal. A post may start with front matter
// (`date: YYYY-MM-DD`); after the heading, the first paragraph is the summary
// and the rest is the article body.
export function parsePost(path, markdown) {
  const [, language, filename] = path.match(/\/(en|id)\/([^/]+)\.md$/);
  const [, frontMatter = "", content] = markdown.trim().match(/^(?:---\r?\n([\s\S]*?)\r?\n---\r?\n)?([\s\S]*)$/);
  const [heading, summary, ...sections] = content.trim().split(/\r?\n\r?\n/);
  const body = sections.join("\n\n");

  // Diagrams are code blocks, not prose, so they don't count toward reading time.
  const words = `${summary} ${body.replace(/^```[\s\S]*?^```/gm, "")}`.split(/\s+/).filter(Boolean).length;

  return {
    language,
    slug: filename.replace(/^\d+-/, ""),
    title: heading.replace(/^# /, ""),
    summary,
    body,
    date: frontMatter.match(/^date:\s*(\d{4}-\d{2}-\d{2})\s*$/m)?.[1],
    minutes: Math.max(1, Math.round(words / WORDS_PER_MINUTE)),
  };
}

// Dates are calendar days, so format them in UTC to avoid showing the day
// before for visitors west of Greenwich.
export function formatPostDate(date, language) {
  return new Intl.DateTimeFormat(language === "id" ? "id-ID" : "en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

// English posts are the fallback; a translated post replaces its English one.
// Newest first, so a new post shows up at the top of the blog and terminal.
export function postsForLanguage(posts, language) {
  const available = new Map();
  for (const post of posts) {
    if (post.language === "en" || post.language === language) {
      available.set(post.slug, post);
    }
  }
  return new Map([...available].sort(([, a], [, b]) => (b.date ?? "").localeCompare(a.date ?? "")));
}
