import { notFound } from "next/navigation";
import { DesignSystem } from "../../../../features/design-system/design-system";
import { findSection, reference, sectionTitles } from "../../../../features/design-system/reference";

type Props = { params: Promise<{ section: string; slug?: string[] }> };

async function resolvePage({ params }: Props) {
  const { section: key, slug = [] } = await params;
  const section = findSection(key);
  if (!section || slug.length > 1) notFound();
  const entry = reference[section].find(item => item.slug === slug[0]);
  if (slug.length && !entry) notFound();
  return { section, entry };
}

export async function generateMetadata(props: Props) {
  const { section, entry } = await resolvePage(props);
  return { title: [entry?.name, sectionTitles[section], "Skyloom UI"].filter(Boolean).join(" · "), description: entry?.note };
}

export default async function ReferencePage(props: Props) {
  const { section, entry } = await resolvePage(props);
  return <DesignSystem section={section} entry={entry} />;
}
