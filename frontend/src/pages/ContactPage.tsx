import { ContactForm } from "../components/ContactForm";
import { PageTransition } from "../components/PageTransition";
import { SectionHeading } from "../components/SectionHeading";
import { SEO } from "../components/SEO";

export function ContactPage() {
  return (
    <PageTransition>
      <SEO title="Contact" description="Contact Rohit about backend systems, APIs, integrations, or engineering roles." canonicalPath="/contact" />
      <section className="py-16">
        <SectionHeading eyebrow="Contact" title="Let’s build reliable backend systems." body="I’m available for API development, workflow automation, payment integrations, and backend product engineering." />
        <div className="mt-8 max-w-3xl">
          <ContactForm />
        </div>
      </section>
    </PageTransition>
  );
}
