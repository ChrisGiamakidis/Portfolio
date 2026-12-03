export default function Link({ href, children }) {
  const isExternal = href.startsWith("http");

  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noreferrer" : undefined}
      className="underline decoration-[#00FF41]/40 underline-offset-2 transition-colors hover:bg-[#00FF41] hover:text-[#050505]"
    >
      {children}
    </a>
  );
}
