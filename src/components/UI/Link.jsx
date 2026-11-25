export default function Link({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="underline decoration-[#00FF41]/40 underline-offset-2 transition-colors hover:bg-[#00FF41] hover:text-[#050505]"
    >
      {children}
    </a>
  );
}
