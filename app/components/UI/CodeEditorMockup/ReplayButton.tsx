import { FiRefreshCw } from "react-icons/fi";

interface Props {
  onReplay: () => void;
}

export default function ReplayButton({ onReplay }: Props) {
  return (
    <button
      onClick={onReplay}
      className="
      w-8
      h-8
      rounded-md
      flex
      items-center
      justify-center
      text-on-surface-variant
      hover:text-solar-orange
      hover:bg-surface-container
      transition-all
      "
    >
      <FiRefreshCw size={15} />
    </button>
  );
}
