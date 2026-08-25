import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { ContactMethods } from "@/components/ContactMethods";
import { PageHero } from "@/components/ui/PageHero";
import { pageMetadata } from "@/content/site";

export const metadata: Metadata = pageMetadata("Contact", "Contact Sami Bukhsh about life coaching, training, public speaking, English communication, or curriculum and content development.", "/contact");

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" index="06" title="Start with the outcome you want to create." description="For coaching, training, speaking, language, or content enquiries, share a little context and the most useful next step can follow." />
      <section className="section contact-section">
        <div className="container contact-section__grid">
          <aside>
            <p className="eyebrow">Direct contact</p>
            <h2>Prefer a conversation?</h2>
            <p>Use the verified contact details below, or send a structured enquiry using the form.</p>
            <ContactMethods />
            <div className="contact-note">
              <strong>A note on programme enquiries</strong>
              <p>Please include your audience, preferred format, location, and approximate timing. Current availability is confirmed directly.</p>
            </div>
          </aside>
          <div className="contact-form-panel">
            <div><p className="eyebrow">Enquiry form</p><h2>Tell me what you are working on.</h2></div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
