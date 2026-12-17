import { Suspense } from "react";
import SuccessClient from "@/components/SuccessClient";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Payment Successful",
  description: "Your PhoneLocating checkout is complete.",
  path: "/success",
  noIndex: true,
});

export default function SuccessPage() {
  return (
    <Suspense fallback={<div className="px-6 py-20 text-center text-slate-600">Loading license...</div>}>
      <SuccessClient />
    </Suspense>
  );
}
