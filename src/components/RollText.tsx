export default function RollText({ text }: { text: string }) {
  return (
    <span className="roll">
      <span data-text={text}>{text}</span>
    </span>
  );
}