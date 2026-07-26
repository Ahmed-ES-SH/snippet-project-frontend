import Link from "next/link";

export default function LoginLink({ signInLabel }: { signInLabel: string }) {
  return (
    <Link
      href="/login"
      className="font-label-md text-label-md text-on-surface-variant/60 hover:text-solar-orange transition-colors uppercase"
    >
      {signInLabel}
    </Link>
  );
}
