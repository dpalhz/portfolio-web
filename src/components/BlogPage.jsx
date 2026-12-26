import { isValidElement, useEffect } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import ReactMarkdown from "react-markdown";
import PropTypes from "prop-types";
import { formatPostDate, parsePost, postsForLanguage } from "../blogPosts";

const markdownSources = import.meta.glob("../../blog/{en,id}/*.md", {
  eager: true,
  import: "default",
  query: "?blog",
});

const posts = Object.entries(markdownSources)
  .sort(([left], [right]) => left.localeCompare(right))
  .map(([path, { markdown, diagrams }]) => ({ ...parsePost(path, markdown), diagrams }));

function PostMeta({ post, language, className = "" }) {
  const { t } = useTranslation("blog");
  return (
    <p className={`text-sm text-slate-500 dark:text-slate-400 ${className}`}>
      {post.date && <time dateTime={post.date}>{formatPostDate(post.date, language)}</time>}
      {post.date && <span aria-hidden="true"> · </span>}
      {t("readTime", { count: post.minutes })}
    </p>
  );
}

PostMeta.propTypes = {
  post: PropTypes.shape({ date: PropTypes.string, minutes: PropTypes.number.isRequired }).isRequired,
  language: PropTypes.string.isRequired,
  className: PropTypes.string,
};

export default function BlogPage() {
  const { t, i18n } = useTranslation("blog");
  const language = i18n.resolvedLanguage === "id" ? "id" : "en";
  const availablePosts = postsForLanguage(posts, language);

  const slug = new URLSearchParams(window.location.search).get("post");
  const article = availablePosts.get(slug);

  useEffect(() => {
    document.title = `${article?.title ?? t("title")} | Dipa Alhaza`;

    // Each post has its own URL in the sitemap, so it needs its own canonical
    // link and description; the HTML file only knows about the blog index.
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.append(canonical);
    }
    const path = article ? `/blog/?post=${encodeURIComponent(article.slug)}` : "/blog/";
    canonical.href = `${import.meta.env.VITE_SITE_URL}${path}`;
    if (article) document.querySelector('meta[name="description"]')?.setAttribute("content", article.summary);
  }, [article, t]);

  if (article) {
    return (
      <article className="mx-auto max-w-3xl space-y-8" lang={article.language}>
        <a href="/blog/" className="text-link">
          <FiArrowLeft aria-hidden="true" /> {t("back")}
        </a>
        <header className="space-y-4">
          <h1 className="page-title">{article.title}</h1>
          <PostMeta post={article} language={article.language} />
          <p className="text-lg text-slate-600 dark:text-slate-300">{article.summary}</p>
        </header>
        <div className="prose prose-slate max-w-none border-t border-slate-200 pt-6 dark:border-github-border dark:prose-invert">
          <ReactMarkdown components={{
            pre({ children }) {
              if (!isValidElement(children) || children.props.className !== "language-mermaid") {
                return <pre>{children}</pre>;
              }
              const diagram = article.diagrams[String(children.props.children).trim()];
              if (!diagram) return <pre>{children}</pre>;
              const minWidth = Math.min(diagram.width ?? 0, diagram.width > 800 ? 680 : 440);

              return (
                <figure className="not-prose my-6 rounded-2xl border border-slate-700 bg-[#101827] p-4 sm:p-6">
                  <div className="overflow-x-auto" tabIndex={0} role="group" aria-label={t("scrollDiagram")}>
                    <img
                      src={diagram.src}
                      alt={diagram.alt ?? t("architecture")}
                      width={diagram.width}
                      height={diagram.height}
                      style={{ minWidth }}
                      className="mx-auto block h-auto max-w-full"
                    />
                  </div>
                </figure>
              );
            },
          }}>
            {article.body}
          </ReactMarkdown>
        </div>
      </article>
    );
  }

  return (
    <section className="mx-auto max-w-3xl space-y-8" aria-labelledby="blog-heading">
      <header className="space-y-3">
        <h1 id="blog-heading" className="page-title">{t("title")}</h1>
        <p className="text-slate-600 dark:text-slate-300">{t("description")}</p>
      </header>

      {slug && <p role="status" className="text-sm text-slate-600 dark:text-slate-400">{t("missing")}</p>}

      <div className="space-y-4">
        {Array.from(availablePosts.values(), (post) => (
          <article className="surface p-5 sm:p-6" key={post.slug} lang={post.language}>
            <h2 className="text-xl font-semibold tracking-tight">
              <a className="hover:underline" href={`/blog/?post=${encodeURIComponent(post.slug)}`}>
                {post.title}
              </a>
            </h2>
            <PostMeta post={post} language={post.language} className="mt-1" />
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{post.summary}</p>
            <a href={`/blog/?post=${encodeURIComponent(post.slug)}`} className="text-link mt-4">
              {t("read")} <span className="sr-only">{post.title}</span> <FiArrowRight aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
