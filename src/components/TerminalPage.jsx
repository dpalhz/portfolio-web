import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import myCV from "../assets/cv/my-cv.pdf";
import { parsePost, postsForLanguage } from "../blogPosts";
import { isDarkTheme, setTheme } from "../theme";
import { buildCommands, CLEAR, complete, resolve } from "../terminal/commands";

// Raw Markdown is enough here: the terminal prints text and links to the
// web version for diagrams, so it skips the pre-rendered SVGs.
const markdownSources = import.meta.glob("../../blog/{en,id}/*.md", {
  eager: true,
  import: "default",
  query: "?raw",
});

const posts = Object.entries(markdownSources)
  .sort(([left], [right]) => left.localeCompare(right))
  .map(([path, markdown]) => parsePost(path, markdown));

const NAMESPACES = ["terminal", "profile", "about", "contact", "workingexp", "projectList"];
const SUGGESTIONS = ["help", "whoami", "experience", "projects", "blog", "contact"];
const MAX_HISTORY = 50;

const hasFinePointer = () => window.matchMedia("(pointer: fine)").matches;

function Prompt() {
  return (
    <span className="shrink-0 select-none" aria-hidden="true">
      <span className="text-github-success">guest@dipa</span>
      <span className="text-slate-500">:</span>
      <span className="text-blue-300">~</span>
      <span className="text-slate-500">$</span>
    </span>
  );
}

function Welcome() {
  const { t } = useTranslation("terminal");
  return (
    <div className="space-y-1">
      <p className="font-semibold text-white">{t("welcome")}</p>
      <p className="text-slate-300">{t("welcomeHint")}</p>
      <p className="hidden text-xs text-slate-500 sm:block">{t("tips")}</p>
    </div>
  );
}

export default function TerminalPage() {
  const { t, i18n } = useTranslation(NAMESPACES);
  const language = i18n.resolvedLanguage === "id" ? "id" : "en";
  const [entries, setEntries] = useState(() => [{ id: 0, output: <Welcome /> }]);
  const [value, setValue] = useState("");
  const [matches, setMatches] = useState([]);
  const history = useRef([]);
  const historyIndex = useRef(-1);
  const nextId = useRef(1);
  const inputRef = useRef(null);
  const screenRef = useRef(null);
  const logRef = useRef(null);

  const commands = useMemo(
    () =>
      buildCommands({
        t,
        posts: postsForLanguage(posts, language),
        cvUrl: myCV,
        actions: {
          language: () => language,
          setLanguage: (code) => i18n.changeLanguage(code),
          isDark: isDarkTheme,
          setTheme,
          navigate: (href) => window.setTimeout(() => window.location.assign(href), 400),
          download: (url) => {
            const link = document.createElement("a");
            link.href = url;
            link.download = "";
            link.click();
          },
        },
      }),
    [t, i18n, language],
  );

  useEffect(() => {
    document.title = `${t("title")} | Dipa Alhaza`;
  }, [t]);

  useEffect(() => {
    if (hasFinePointer()) inputRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    // A long answer (like a blog post) should be read from its first line, so
    // stop at the command that produced it; short answers scroll to the prompt.
    const screen = screenRef.current;
    const latest = logRef.current?.lastElementChild;
    if (!screen) return;
    if (latest && latest.offsetHeight > screen.clientHeight - 80) {
      screen.scrollTop = latest.offsetTop - 16;
    } else {
      screen.scrollTop = screen.scrollHeight;
    }
  }, [entries]);

  useEffect(() => {
    const screen = screenRef.current;
    if (screen && matches.length) screen.scrollTop = screen.scrollHeight;
  }, [matches]);

  function push(entry) {
    const id = nextId.current++;
    setEntries((current) => [...current, { id, ...entry }]);
  }

  function run(raw) {
    const input = raw.trim();
    setValue("");
    setMatches([]);
    historyIndex.current = -1;

    if (!input) {
      push({ input: "" });
      return;
    }
    if (history.current.at(-1) !== input) {
      history.current = [...history.current, input].slice(-MAX_HISTORY);
    }

    const [name, ...args] = input.split(/\s+/);
    const key = resolve(commands, name.toLowerCase());
    const output = key
      ? commands[key].run(args)
      : <p className="text-github-magenta">{t("notFound", { command: name })}</p>;

    if (output === CLEAR) {
      setEntries([]);
      return;
    }
    push({ input, output });
  }

  function recall(step) {
    const list = history.current;
    let index = (historyIndex.current === -1 ? list.length : historyIndex.current) + step;
    if (index < 0) index = 0;
    if (index >= list.length) {
      historyIndex.current = -1;
      setValue("");
      return;
    }
    historyIndex.current = index;
    setValue(list[index]);
  }

  function handleKeyDown(event) {
    const key = event.key.toLowerCase();

    if (key === "enter") {
      event.preventDefault();
      run(value);
    } else if (key === "tab" && !event.shiftKey && value.trim()) {
      // An empty prompt lets Tab move focus as usual, so keyboard users can leave.
      event.preventDefault();
      const result = complete(commands, value);
      setValue(result.value);
      setMatches(result.matches);
    } else if ((key === "arrowup" || key === "arrowdown") && history.current.length) {
      event.preventDefault();
      recall(key === "arrowup" ? -1 : 1);
    } else if (event.ctrlKey && key === "l") {
      event.preventDefault();
      setEntries([]);
    } else if (event.ctrlKey && key === "c" && event.currentTarget.selectionStart === event.currentTarget.selectionEnd) {
      event.preventDefault();
      push({ input: `${value}^C` });
      setValue("");
      setMatches([]);
    }
  }

  function runSuggestion(command) {
    run(command);
    if (hasFinePointer()) inputRef.current?.focus({ preventScroll: true });
  }

  function focusInput() {
    if (!window.getSelection()?.toString()) inputRef.current?.focus({ preventScroll: true });
  }

  return (
    <section className="mx-auto max-w-4xl space-y-6" aria-labelledby="terminal-heading">
      <header className="space-y-3">
        <h1 id="terminal-heading" className="page-title">{t("title")}</h1>
        <p className="text-slate-600 dark:text-slate-300">{t("description")}</p>
      </header>

      <div className="overflow-hidden rounded-2xl border border-slate-300 bg-[#0d1117] font-mono text-sm text-[#e6edf3] shadow-github-soft focus-within:ring-2 focus-within:ring-github-accent/60 dark:border-github-border dark:shadow-github-card">
        <div className="flex items-center gap-2 border-b border-github-border bg-github-surface px-4 py-2.5">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" aria-hidden="true" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" aria-hidden="true" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" aria-hidden="true" />
          <span className="ml-2 text-xs text-slate-400">{t("windowTitle")}</span>
        </div>

        <div ref={screenRef} onClick={focusInput} className="relative h-[60vh] min-h-[22rem] overflow-y-auto px-4 py-4 sm:px-5">
          <div ref={logRef} role="log" aria-live="polite" aria-label={t("outputLabel")} className="space-y-4">
            {entries.map((entry) => (
              <div key={entry.id} className="space-y-1.5 break-words">
                {entry.input !== undefined && (
                  <p className="flex flex-wrap gap-x-2">
                    <Prompt />
                    <span>{entry.input}</span>
                  </p>
                )}
                {entry.output && <div className="leading-relaxed">{entry.output}</div>}
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-2">
            <Prompt />
            <label htmlFor="terminal-input" className="sr-only">{t("inputLabel")}</label>
            <input
              id="terminal-input"
              ref={inputRef}
              value={value}
              onChange={(event) => {
                setValue(event.target.value);
                setMatches([]);
              }}
              onKeyDown={handleKeyDown}
              className="min-w-0 flex-1 bg-transparent text-base text-[#e6edf3] caret-github-success outline-none placeholder:text-slate-600 sm:text-sm"
              placeholder="help"
              autoComplete="off"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="send"
            />
          </div>

          {matches.length > 1 && (
            <p className="mt-2 flex flex-wrap gap-x-4 text-slate-400">
              {matches.map((match) => <span key={match}>{match}</span>)}
            </p>
          )}
        </div>

        <div role="group" aria-label={t("suggestions")} className="flex flex-wrap gap-2 border-t border-github-border bg-github-surface px-4 py-3">
          {SUGGESTIONS.map((command) => (
            <button
              key={command}
              type="button"
              onClick={() => runSuggestion(command)}
              className="rounded-md border border-github-border px-2.5 py-1 text-xs text-slate-300 transition-colors hover:border-slate-500 hover:text-white"
            >
              {command}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
