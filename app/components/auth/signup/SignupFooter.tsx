import Link from "next/link";

interface SignupFooterProps {
  loginLabel: string;
  statusLabel: string;
}

export default function SignupFooter({
  loginLabel,
  statusLabel,
}: SignupFooterProps) {
  return (
    <div className="mt-xl pt-lg border-t border-outline-variant flex flex-col sm:flex-row sm:justify-between sm:items-center gap-sm text-center sm:text-left">
      <Link
        className="font-body-md text-body-md text-on-surface-variant hover:text-solar-orange transition-colors"
        href="/login"
        aria-disabled="true"
      >
        {loginLabel}
      </Link>
    </div>
  );
}
