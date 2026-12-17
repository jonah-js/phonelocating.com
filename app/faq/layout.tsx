import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Phone Number Lookup FAQs",
  description: "Answers about phone number formats, lookup estimates, privacy, pricing, and PhoneLocating reports.",
  path: "/faq",
});

export default function FAQLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}