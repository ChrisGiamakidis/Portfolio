export default function Section({ title, children }) {
  return (
    <div className="mb-2">
      <div className="mb-2 flex items-center gap-2 font-bold">
        <span className="text-[#00F0FF]">## {title}</span>
        <span className="h-px flex-1 bg-gradient-to-r from-[#00F0FF]/40 to-transparent" />
      </div>
      {children}
    </div>
  );
}
