interface LineNumbersProps {
  lines?: number;
}

export default function LineNumbers({ lines = 18 }: LineNumbersProps) {
  return (
    <div
      className="
      w-14
      shrink-0
      bg-[#11131A]
      border-r
      border-outline-variant
      text-outline
      text-xs
      font-code-md
      text-right
      pr-4
      py-5
      leading-7
      select-none
      "
    >
      {Array.from({ length: lines }, (_, index) => (
        <div key={index}>{String(index + 1).padStart(2, "0")}</div>
      ))}
    </div>
  );
}
