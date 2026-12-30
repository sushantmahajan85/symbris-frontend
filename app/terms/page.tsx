import { LegalPage } from '@/components/Page';
import { pageMeta } from '@/lib/meta';

export const metadata = { ...pageMeta('Terms & Conditions', 'Terms & Conditions of Symbris Global.'), robots: { index: false } };

export default function Terms() {
  return <LegalPage title="Terms & Conditions" />;
}
