import type { Metadata } from 'next';
import SafetyApps, { AppDemoForm, AppHeader, AppStory } from '@/components/UI/SafetyApps';

export const metadata: Metadata = { title: 'Our Safety Apps | IFESM' };

export default function AppsPage() {
  return (
    <main>
      <AppHeader title="Our Safety Apps" subtitle="Digital tools for workplace safety, training, HR, and enquiries." />
      <SafetyApps directory />
      <AppStory
        description="Explore apps for CCTV safety monitoring, training and certificates, HR and payroll, and WhatsApp enquiries."
        problems={[
          'Safety incidents and near misses can be hard to follow up.',
          'Training, certificate, and employee records can be scattered.',
          'WhatsApp enquiries arrive even when staff are unavailable.',
        ]}
        steps={[
          'Choose the app that fits the task you want to handle.',
          'Read its overview and see how it works.',
          'Choose the app in the form below and request a free demo.',
        ]}
      />
      <AppDemoForm />
    </main>
  );
}
