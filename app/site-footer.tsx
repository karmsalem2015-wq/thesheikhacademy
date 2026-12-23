import { ArrowUp, ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import type { SiteSharedData } from "./site-data";
import { MEDIA, mediaSrcSet, mediaUrl } from "./media";
import SocialLinks from "./social-links";
import "./site-footer.css";

export default function SiteFooter({ contact, programs }: SiteSharedData) {
  return (
    <footer id="footer" className="site-footer">
      <div className="shell">
        <div className="footer-grid">
          <div className="footer-identity">
            <a href="/#home" className="footer-logo">
              <img
                src={mediaUrl(MEDIA.logo.file, 240)}
                srcSet={mediaSrcSet(MEDIA.logo.file, MEDIA.logo.widths)}
                sizes="144px"
                alt="The Sheikh Academy home"
                width={MEDIA.logo.width}
                height={MEDIA.logo.height}
                loading="lazy"
                decoding="async"
              />
            </a>
            <p>One-to-one Quran, Arabic and Islamic studies lessons for children and adults worldwide.</p>
            <SocialLinks className="footer-social" social={contact} />
          </div>
          <div className="footer-group" role="navigation" aria-label="Academy">
            <h2>Academy</h2>
            <a href="/about/">About us</a>
            <a href="/contact/">Contact us</a>
            <a href="/#how">How it works</a>
            <a href="/pricing/">Pricing</a>
            <a href="/blogs/">Blog</a>
          </div>
          <div className="footer-group" role="navigation" aria-label="Learning">
            <h2>Learn with us</h2>
            {programs.map(({ id, title }) => (
              <a key={id} href={`/courses/${id}/`}>{title}</a>
            ))}
            <a href="/#classes">Sample lessons</a>
          </div>
          <div className="footer-group footer-help">
            <h2>Get in touch</h2>
            <a href={"mailto:" + contact.email}>
              <Mail size={17} aria-hidden="true" />{contact.email}
            </a>
            <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={17} aria-hidden="true" />Chat on WhatsApp
            </a>
            <a className="control gold" href="/#trial">
              Book a Free Trial <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="footer-base">
          <span>© {new Date().getFullYear()} The Sheikh Academy</span>
          <a href="/#faq">FAQs</a>
          <a className="footer-top" href="#top">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
