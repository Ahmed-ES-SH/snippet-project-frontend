import ReplayButton from "./ReplayButton";

interface EditorHeaderProps {
  fileName: string;
  language: string;
  onReplay: () => void;
}

export default function EditorHeader({
  fileName,
  language,
  onReplay,
}: EditorHeaderProps) {
  return (
    <div
      className="
      h-14
      px-5
      flex
      items-center
      justify-between
      bg-surface-container-low
      border-b
      border-outline-variant
      "
    >
      <div className="flex items-center">
        <div className="flex gap-2">
          <span className="w-3 h-3 rounded-full bg-error/50" />
          <span className="w-3 h-3 rounded-full bg-warning/50" />
          <span className="w-3 h-3 rounded-full bg-success/50" />
        </div>

        <span className="ml-5 font-code-md text-sm text-on-surface-variant">
          {fileName}
        </span>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-xs uppercase tracking-wider text-solar-orange font-semibold">
          {language}
        </span>

        <ReplayButton onReplay={onReplay} />
      </div>
    </div>
  );
}
