import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { AppDemoForm, AppHeader, AppStory } from '@/components/UI/SafetyApps';
import { partnership, safetyApps } from '@/components/UI/SafetyApps/content';

type PageProps = { params: { slug: string } };
export const dynamicParams = false;

export function generateStaticParams() {
  return safetyApps.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const app = safetyApps.find(({ slug }) => slug === params.slug);
  return app ? { title: `${app.name} | IFESM`, description: app.description } : {};
}

export default function AppPage({ params }: PageProps) {
  const app = safetyApps.find(({ slug }) => slug === params.slug);
  if (!app) notFound();
  const aura = app.slug === 'aura';

  return (
    <main>
      <AppHeader title={app.name} subtitle={aura ? partnership : app.description} />
      <div className="apps-back"><Link href="/apps">← All apps</Link></div>
      <AppStory {...app} app={app} />
      <AppDemoForm app={app.slug} />
    </main>
  );
}
