const colorVariants = {
  cyan: "text-[#00F0FF]",
  gray: "text-[#6b7a6f]",
};

export default function ColoredText({ children, variant = "cyan" }) {
  return <span className={colorVariants[variant]}>{children}</span>;
}
