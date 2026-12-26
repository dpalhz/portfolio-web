// Command registry, not a component module: fast refresh does not apply here.
/* eslint-disable react-refresh/only-export-components */
import { isValidElement } from "react";
import ReactMarkdown from "react-markdown";
import { formatPostDate } from "../blogPosts";
import { contactLinks } from "../contactLinks";
import { Bullets, ErrorLine, Heading, Muted, Rows, TermLink } from "./TerminalOutput";

export const CLEAR = Symbol("clear");

const PAGES = { home: "/", experience: "/experience/", projects: "/projects/", blog: "/blog/" };
const LANGUAGES = { en: "English", id: "Bahasa Indonesia" };
const ALIASES = { ls: "help", "?": "help", cat: "read", cls: "clear", hire: "contact" };

const asArray = (value) => (Array.isArray(value) ? value : []);
const slugify = (text) => text.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const bulletLines = (text = "") => text.split("\n").map((line) => line.replace(/^-\s*/, "").trim()).filter(Boolean);

function commonPrefix(words) {
  return words.reduce((prefix, word) => {
    let length = 0;
    while (length < prefix.length && prefix[length] === word[length]) length += 1;
    return prefix.slice(0, length);
  });
}

export function resolve(commands, name) {
  const key = ALIASES[name] ?? name;
  return Object.hasOwn(commands, key) ? key : null;
}

// Bash-style completion: one match fills it in, several fill the shared
// prefix and come back as a list to show under the prompt.
export function complete(commands, input) {
  const text = input.trimStart();
  const [name, ...rest] = text.split(/\s+/);

  if (rest.length === 0) {
    const names = Object.keys(commands).filter((key) => !commands[key].hidden && key.startsWith(name.toLowerCase()));
    if (names.length === 0) return { value: input, matches: [] };
    if (names.length === 1) return { value: `${names[0]} `, matches: [] };
    return { value: commonPrefix(names), matches: names };
  }

  const key = resolve(commands, name.toLowerCase());
  const argument = rest.join(" ").toLowerCase();
  const options = (commands[key]?.complete?.() ?? []).filter((option) => option.startsWith(argument));
  if (options.length === 0) return { value: input, matches: [] };
  if (options.length === 1) return { value: `${name} ${options[0]}`, matches: [] };
  return { value: `${name} ${commonPrefix(options)}`, matches: options };
}

export function buildCommands({ t, posts, cvUrl, actions }) {
  const tn = (ns) => (key, options) => t(key, { ns, ...options });
  const profile = tn("profile");
  const about = tn("about");
  const contact = tn("contact");

  const experiences = asArray(t("experiences", { ns: "workingexp", returnObjects: true }));
  const products = asArray(t("productWork", { ns: "projectList", returnObjects: true }));
  const projects = asArray(t("projectsList", { ns: "projectList", returnObjects: true }));
  const allProjects = [...products, ...projects].map((project) => ({
    ...project,
    key: /^\d+$/.test(project.id) ? slugify(project.title) : project.id,
  }));
  const slugs = [...posts.keys()];
  const postMeta = (post) =>
    [post.date && formatPostDate(post.date, post.language), t("readTime", { count: post.minutes })].filter(Boolean).join(" · ");

  const usage = (text) => <Muted>{t("usage", { usage: text })}</Muted>;
  const notFoundItem = (item, options) => <ErrorLine>{t("notFoundItem", { item, options: options.join(", ") })}</ErrorLine>;

  function findProject(argument) {
    const index = Number(argument);
    if (Number.isInteger(index) && index >= 1) return allProjects[index - 1];
    return allProjects.find((project) => project.key === argument.toLowerCase());
  }

  const commands = {
    help: {
      run: () => (
        <div className="space-y-2">
          <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1">
            {Object.entries(commands)
              .filter(([, command]) => !command.hidden)
              .map(([name, command]) => (
                <div key={name} className="contents">
                  <dt className="whitespace-nowrap">
                    <span className="text-github-success">{name}</span>
                    {command.args && <Muted> {command.args}</Muted>}
                  </dt>
                  <dd className="text-slate-300">{t(`commands.${name}`)}</dd>
                </div>
              ))}
          </dl>
          <p><Muted>{t("helpFooter")}</Muted></p>
        </div>
      ),
    },

    whoami: {
      run: () => (
        <div className="space-y-2">
          <div>
            <p className="text-base font-semibold text-white">Dipa Alhaza</p>
            <p className="text-blue-300">{profile("role")}</p>
          </div>
          <p className="text-slate-300">{profile("description")}</p>
          <Bullets
            items={asArray(t("focus", { ns: "profile", returnObjects: true })).map((area) => (
              <><span className="font-semibold text-white">{area.title}</span> <Muted>{area.description}</Muted></>
            ))}
          />
        </div>
      ),
    },

    about: {
      run: () => (
        <Rows
          rows={[
            [about("about.education.title"), `${about("about.education.degree")} (${about("about.education.year")})`],
            [about("about.certification.title"), t("certificationName")],
          ]}
        />
      ),
    },

    experience: {
      args: "[number]",
      complete: () => experiences.map((_, index) => String(index + 1)),
      run: ([argument]) => {
        if (!argument) {
          return (
            <div className="space-y-2">
              <Rows
                rows={experiences.map((item, index) => [
                  String(index + 1),
                  <>{item.role} · {item.company} <Muted>{item.duration}</Muted></>,
                ])}
              />
              <p><Muted>{t("experienceHint")}</Muted></p>
            </div>
          );
        }
        const item = experiences[Number(argument) - 1];
        if (!item) return notFoundItem(argument, [`1–${experiences.length}`]);
        return (
          <div className="space-y-2">
            <div>
              <Heading>{item.role} · {item.company}</Heading>
              <Muted>{item.duration} · {item.location}</Muted>
            </div>
            <p className="text-slate-300">{item.summary}</p>
            <Bullets items={asArray(item.highlights)} />
            {item.website && <p><TermLink href={item.website}>{item.websiteLabel ?? item.website}</TermLink></p>}
          </div>
        );
      },
    },

    projects: {
      args: "[number|id]",
      complete: () => allProjects.map((project) => project.key),
      run: ([argument]) => {
        if (!argument) {
          const group = (title, items, offset) => (
            <div className="space-y-1">
              <p className="text-xs uppercase tracking-widest text-slate-500">{title}</p>
              <Rows
                rows={items.map((item, index) => [
                  String(offset + index + 1),
                  <>{item.title} <Muted>({allProjects[offset + index].key})</Muted></>,
                ])}
              />
            </div>
          );
          return (
            <div className="space-y-3">
              {group(t("products"), products, 0)}
              {group(t("projectList"), projects, products.length)}
              <p><Muted>{t("projectsHint")}</Muted></p>
            </div>
          );
        }
        const project = findProject(argument);
        if (!project) return notFoundItem(argument, allProjects.map((item) => item.key));
        const links = [
          project.productWebsite && [t("visit"), project.productWebsite],
          project.github && [t("source"), project.github],
          project.liveDemo && [t("demo"), project.liveDemo],
        ].filter(Boolean);
        return (
          <div className="space-y-2">
            <div>
              <Heading>{project.title}</Heading>
              {project.year && <Muted>{project.year}</Muted>}
            </div>
            <p className="text-slate-300">{project.summary}</p>
            <Bullets items={bulletLines(project.fullDescription)} />
            <Rows
              rows={[
                [t("tech"), asArray(project.technologies).join(", ")],
                ...links.map(([label, href]) => [label, <TermLink key={href} href={href}>{href.replace(/^https?:\/\//, "")}</TermLink>]),
              ]}
            />
          </div>
        );
      },
    },

    blog: {
      run: () => (
        <div className="space-y-2">
          <Rows rows={[...posts.values()].map((post) => [post.slug, <>{post.title} <Muted>({postMeta(post)})</Muted></>])} />
          <p><Muted>{t("blogHint")}</Muted></p>
        </div>
      ),
    },

    read: {
      args: "<slug>",
      complete: () => slugs,
      run: ([slug]) => {
        if (!slug) {
          return (
            <div className="space-y-1">
              <p>{usage("read <slug>")}</p>
              <Rows rows={[...posts.values()].map((post) => [post.slug, post.title])} />
            </div>
          );
        }
        const post = posts.get(slug.toLowerCase());
        if (!post) return notFoundItem(slug, slugs);
        return (
          <article className="space-y-3">
            <div>
              <p className="text-base font-semibold text-white">{post.title}</p>
              <p><Muted>{postMeta(post)}</Muted></p>
              <p className="text-slate-300">{post.summary}</p>
            </div>
            <div className="prose prose-sm prose-invert max-w-none font-sans prose-headings:text-blue-300 prose-a:text-blue-300">
              <ReactMarkdown
                components={{
                  pre({ children }) {
                    if (isValidElement(children) && children.props.className === "language-mermaid") {
                      return <p className="italic text-slate-400">[{t("diagram")}]</p>;
                    }
                    return <pre>{children}</pre>;
                  },
                }}
              >
                {post.body}
              </ReactMarkdown>
            </div>
            <p><TermLink href={`/blog/?post=${encodeURIComponent(post.slug)}`}>{t("readOnWeb")}</TermLink></p>
          </article>
        );
      },
    },

    contact: {
      run: () => {
        const email = contact("contact.email");
        return (
          <Rows
            rows={[
              [t("email"), <TermLink key="email" href={`mailto:${email}`}>{email}</TermLink>],
              ["LinkedIn", <TermLink key="linkedin" href={contactLinks.linkedin}>{contactLinks.linkedin.replace(/^https:\/\/(www\.)?/, "")}</TermLink>],
              ["GitHub", <TermLink key="github" href={contactLinks.github}>{contactLinks.github.replace(/^https:\/\//, "")}</TermLink>],
            ]}
          />
        );
      },
    },

    cv: {
      run: () => {
        actions.download(cvUrl);
        return (
          <p>
            {t("cvStarted")} <TermLink href={cvUrl} download>{t("cvLink")}</TermLink>
          </p>
        );
      },
    },

    open: {
      args: `<${Object.keys(PAGES).join("|")}>`,
      complete: () => Object.keys(PAGES),
      run: ([page]) => {
        const target = PAGES[page?.toLowerCase()];
        if (!page) return usage(`open <${Object.keys(PAGES).join("|")}>`);
        if (!target) return notFoundItem(page, Object.keys(PAGES));
        actions.navigate(target);
        return <Muted>{t("opening", { page: target })}</Muted>;
      },
    },

    lang: {
      args: "<en|id>",
      complete: () => Object.keys(LANGUAGES),
      run: ([code]) => {
        if (!code) {
          return (
            <div>
              <p>{t("langCurrent", { language: LANGUAGES[actions.language()] })}</p>
              {usage("lang <en|id>")}
            </div>
          );
        }
        const language = LANGUAGES[code.toLowerCase()];
        if (!language) return notFoundItem(code, Object.keys(LANGUAGES));
        actions.setLanguage(code.toLowerCase());
        return <p>{t("langChanged", { language })}</p>;
      },
    },

    theme: {
      args: "[dark|light]",
      complete: () => ["dark", "light"],
      run: ([choice]) => {
        const normalized = choice?.toLowerCase();
        if (normalized && normalized !== "dark" && normalized !== "light") return notFoundItem(choice, ["dark", "light"]);
        const useDark = normalized ? normalized === "dark" : !actions.isDark();
        actions.setTheme(useDark);
        return <p>{t("themeChanged", { theme: t(useDark ? "dark" : "light") })}</p>;
      },
    },

    clear: {
      run: () => CLEAR,
    },

    sudo: {
      hidden: true,
      run: () => <p>{t("sudo")}</p>,
    },
  };

  return commands;
}
