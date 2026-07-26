import { Metadata } from "next";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { getSharedMetadata } from "@/app/helpers/global/getSharedMetadata";
import CliHero from "@/app/components/website/cli/CliHero";
import CliFeatures from "@/app/components/website/cli/CliFeatures";
import CliTrusted from "@/app/components/website/cli/CliTrusted";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = getTranslations(locale, "Cli") as Record<
    string,
    Record<string, string>
  >;
  const sharedMetaData = getSharedMetadata(
    locale,
    t.hero.title,
    t.hero.description,
  );

  return {
    title: "CLI | Snippet Manager",
    description: t.hero.description,
    ...sharedMetaData,
  };
}

export default async function CliPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return (
    <main className="pt-16">
      <CliHero />
      <CliFeatures />
      <CliTrusted />
    </main>
  );
}
