import ContactForm from "@/components/ContactForm";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact",
  description: "Contact PhoneLocating with questions about phone number reports, payments, or support.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-20 lg:px-8">
      <h1 className="text-4xl font-semibold tracking-tight text-slate-950">Contact</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
        Questions about reports, licensing or provider integrations? Send a message.
      </p>
      <ContactForm />
    </section>
  );
}
