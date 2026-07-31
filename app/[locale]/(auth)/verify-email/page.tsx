import { Metadata } from "next";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { getSharedMetadata } from "@/app/helpers/global/getSharedMetadata";
import { ParamsLocaleType } from "@/app/hooks/global/useLocale";
import VerifyEmailHandler from "@/app/components/auth/verify-email/VerifyEmailHandler";

export async function generateMetadata({
  params,
}: {
  params: ParamsLocaleType;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = getTranslations(locale, "VerifyEmail") as Record<string, string>;
  const sharedMetaData = getSharedMetadata(locale, t.title, t.description);

  return {
    title: t.title,
    description: t.description,
    ...sharedMetaData,
  };
}

interface VerifyEmailPageProps {
  params: ParamsLocaleType;
  searchParams: Promise<{ token?: string; email?: string }>;
}

export default async function VerifyEmailPage({
  searchParams,
}: VerifyEmailPageProps) {
  const { token = "", email } = await searchParams;

  return (
    <main className="grow flex items-center justify-center overflow-hidden">
      <VerifyEmailHandler token={token} email={email} />
    </main>
  );
}
