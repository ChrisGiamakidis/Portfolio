import ColoredText from "../UI/ColoredText";

export default function NotFound({ cmd }) {
  return (
    <div>
      <span className="text-[#00F0FF]">command not found: {cmd}</span>{" "}
      <ColoredText variant="gray">(type "help")</ColoredText>
    </div>
  );
}
