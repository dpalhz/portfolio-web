import PropTypes from "prop-types";

export function Muted({ children }) {
  return <span className="text-slate-400">{children}</span>;
}

export function Heading({ children }) {
  return <p className="font-semibold text-blue-300">{children}</p>;
}

export function ErrorLine({ children }) {
  return <p className="text-github-magenta">{children}</p>;
}

export function TermLink({ href, children, download }) {
  const external = /^https?:/.test(href);
  return (
    <a
      href={href}
      download={download}
      className="text-blue-300 underline underline-offset-4 hover:text-blue-200"
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

export function Bullets({ items }) {
  return (
    <ul className="space-y-1">
      {items.map((item, index) => (
        <li key={index} className="flex gap-2">
          <span aria-hidden="true" className="text-github-success">▸</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function Rows({ rows }) {
  return (
    <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1">
      {rows.map(([label, value], index) => (
        <div key={index} className="contents">
          <dt className="whitespace-nowrap text-github-success">{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

const children = PropTypes.node;

Muted.propTypes = { children };
Heading.propTypes = { children };
ErrorLine.propTypes = { children };
TermLink.propTypes = { href: PropTypes.string.isRequired, children, download: PropTypes.bool };
Bullets.propTypes = { items: PropTypes.arrayOf(PropTypes.node).isRequired };
Rows.propTypes = { rows: PropTypes.arrayOf(PropTypes.arrayOf(PropTypes.node)).isRequired };
