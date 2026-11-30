export default function Link({ href, children }) {
  const opensNewTab = /^https?:\/\//i.test(href);

  return (
    <a
      href={href}
      target={opensNewTab ? "_blank" : undefined}
      rel={opensNewTab ? "noopener noreferrer" : undefined}
      className="underline decoration-[#00FF41]/40 underline-offset-2 transition-colors hover:bg-[#00FF41] hover:text-[#050505]"
    >
      {children}
    </a>
  );
}
