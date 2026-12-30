import { LegalPage } from '@/components/Page';
import { pageMeta } from '@/lib/meta';

export const metadata = { ...pageMeta('Privacy Policy', 'Privacy Policy of Symbris Global.'), robots: { index: false } };

export default function Privacy() {
  return <LegalPage title="Privacy Policy" />;
}
