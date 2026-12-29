'use client';
// Contact and social details from site-config.js.
import { useSite } from '@/lib/store';
import { Definitions } from './Page';

const LINK = 'text-gold-300 hover:underline';

export function OfficeDetails() {
  const contact = useSite()?.contact;
  if (!contact) return null;
  const { address, email, phone } = contact;
  return (
    <Definitions items={[
      ['Office', address || 'Office address to be announced.'],
      ...(email ? [['Email', <a key="email" className={LINK} href={`mailto:${email}`}>{email}</a>] as [string, React.ReactNode]] : []),
      ...(phone ? [['Phone', <a key="phone" className={LINK} href={`tel:${phone}`}>{phone}</a>] as [string, React.ReactNode]] : [])
    ]} />
  );
}

export function SocialLinks() {
  const social = useSite()?.social;
  if (!social) return null;
  const links = [['LinkedIn', social.linkedin], ['Instagram', social.instagram], ['Facebook', social.facebook]].filter(([, url]) => url);
  if (!links.length) return <div>Our LinkedIn, Instagram and Facebook links will be added here.</div>;
  return <div>{links.map(([label, url]) => <a key={label} className="mr-6 inline-flex min-h-[44px] items-center font-semibold text-gold-300 hover:underline" href={url} target="_blank" rel="noopener">{label}</a>)}</div>;
}
