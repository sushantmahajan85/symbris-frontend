import type { Metadata } from 'next';

/** Page title, description and share image. image is an Unsplash photo id. */
export function pageMeta(name: string, description: string, image?: string): Metadata {
  const title = `${name} — Symbris Global`;
  return { title, description, openGraph: { type: 'website', title, description, images: image ? [unsplash(image, 1200)] : undefined } };
}
export const unsplash = (id: string, width = 1600) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=70`;
