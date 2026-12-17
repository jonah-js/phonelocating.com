import type { Metadata } from "next";

export const SITE_URL = "https://www.phonelocating.com";
export const SITE_NAME = "PhoneLocating";

type PageMetadataOptions = {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
};

export function createPageMetadata({
  title,
  description,
  path,
  noIndex = false,
}: PageMetadataOptions): Metadata {
  return {
    title,
    description,
    alternates: { canonical: new URL(path, SITE_URL).toString() },
    openGraph: {
      title,
      description,
      type: "website",
      url: new URL(path, SITE_URL).toString(),
      siteName: SITE_NAME,
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}