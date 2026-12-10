export default function Words({ text, className = "" }: { text: string; className?: string }) {
  return (
    <p data-words className={className}>
      {text.split(" ").map((w, k) => (
        <span key={k}>{w} </span>
      ))}
    </p>
  );
}
