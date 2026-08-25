import { Mail, MapPin, MessageCircleMore, Phone } from "lucide-react";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { site } from "@/content/site";

export function ContactMethods() {
  return (
    <div className="contact-methods">
      <a href={`mailto:${site.contact.email}`}>
        <span><Mail aria-hidden="true" /></span>
        <small>Email</small>
        <strong>{site.contact.email}</strong>
      </a>
      <a href={`tel:${site.contact.phoneHref}`}>
        <span><Phone aria-hidden="true" /></span>
        <small>Phone</small>
        <strong>{site.contact.phoneDisplay}</strong>
      </a>
      <a href={site.contact.whatsapp} target="_blank" rel="noreferrer">
        <span><MessageCircleMore aria-hidden="true" /></span>
        <small>WhatsApp</small>
        <strong>Start a conversation</strong>
      </a>
      <div>
        <span><MapPin aria-hidden="true" /></span>
        <small>Based in</small>
        <strong>{site.location}</strong>
      </div>
      {site.social.map((profileLink) => {
        return (
          <a key={profileLink.href} href={profileLink.href} target="_blank" rel="noreferrer">
            <span><SocialIcon kind={profileLink.kind} /></span>
            <small>Social profile</small>
            <strong>{profileLink.label}</strong>
          </a>
        );
      })}
    </div>
  );
}
