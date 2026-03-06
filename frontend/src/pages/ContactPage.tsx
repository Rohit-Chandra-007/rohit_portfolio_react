import { ContactForm } from "../components/ContactForm";
import { PageTransition } from "../components/PageTransition";
import { SectionHeading } from "../components/SectionHeading";
import { SEO } from "../components/SEO";

export function ContactPage() {
  return (
    <PageTransition>
      <SEO title="Contact" description="Portfolio contact form posting to the Laravel backend." canonicalPath="/contact" />
      <section className="py-16">
        <SectionHeading eyebrow="Contact" title="Let’s build something useful." body="I’m available for backend-heavy product work, platform architecture, and admin tooling." />
        <div className="mt-8 max-w-3xl">
          <ContactForm />
        </div>
      </section>
    </PageTransition>
  );
}
