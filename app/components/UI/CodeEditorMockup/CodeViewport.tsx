import { RefObject } from "react";

interface CodeViewportProps {
  typedRef: RefObject<HTMLSpanElement | null>;
}

export default function CodeViewport({ typedRef }: CodeViewportProps) {
  return (
    <div
      className="
      flex-1
      overflow-hidden
      px-6
      py-5
      bg-surface-lowest
      "
    >
      <pre
        className="
        font-code-md
        text-[13px]
        leading-7
        text-primary
        whitespace-pre
        overflow-x-auto
        h-full
        "
      >
        <span
          ref={typedRef}
          className="
          [&_.typed-cursor]:text-solar-orange
          [&_.typed-cursor]:font-bold
          [&_.typed-cursor]:animate-pulse
          "
        />
      </pre>
    </div>
  );
}
