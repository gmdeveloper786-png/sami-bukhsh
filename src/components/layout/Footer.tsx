import { ArrowUpRight, Mail, MapPin, MessageCircleMore, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { navigation } from "@/content/navigation";
import { programmes } from "@/content/programmes";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <Link className="footer-brand-link" href="/" aria-label="Sami Bukhsh home">
            <Image
              className="brand__logo brand__logo--footer"
              src="/images/brand/footer.png"
              alt="Sami Bukhsh"
              width={2172}
              height={724}
            />
          </Link>
          <p>{site.positioning}</p>
          <p className="site-footer__note">Coaching, learning, and communication shaped with purpose.</p>
        </div>
        <div>
          <h3>Explore</h3>
          <ul>
            {navigation.slice(1).map((item) => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3>Programmes</h3>
          <ul>
            {programmes.slice(0, 4).map((item) => <li key={item.slug}><Link href="/programmes">{item.title}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3>Contact</h3>
          <ul className="contact-list">
            <li><Mail aria-hidden="true" /><a href={`mailto:${site.contact.email}`}>{site.contact.email}</a></li>
            <li><Phone aria-hidden="true" /><a href={`tel:${site.contact.phoneHref}`}>{site.contact.phoneDisplay}</a></li>
            <li><MapPin aria-hidden="true" /><span>{site.location}</span></li>
          </ul>
          <div className="footer-socials" aria-label="Social profiles">
            <a href={site.contact.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircleMore aria-hidden="true" /></a>
            {site.social.map((profileLink) => {
              return <a key={profileLink.href} href={profileLink.href} target="_blank" rel="noreferrer" aria-label={profileLink.label}><SocialIcon kind={profileLink.kind} /></a>;
            })}
          </div>
          <Link className="footer-enquiry" href="/contact">Make an enquiry <ArrowUpRight aria-hidden="true" /></Link>
        </div>
      </div>
      <div className="container site-footer__bottom">
        <p>© {new Date().getFullYear()} Sami Bukhsh. All rights reserved.</p>
        <p>Built for clarity, credibility, and connection.</p>
      </div>
    </footer>
  );
}
