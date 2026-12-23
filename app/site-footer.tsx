import { ArrowUpRight, Mail, MessageCircle, Users, Tags, Newspaper, BookOpenText, Feather, MoonStar, Video, BookOpen } from "lucide-react";
import type { SiteSharedData } from "./site-data";
import { MEDIA, mediaSrcSet, mediaUrl } from "./media";
import SocialLinks from "./social-links";
import "./site-footer.css";

export default function SiteFooter({ contact, programs }: SiteSharedData) {
  return (
    <footer id="footer" className="site-footer" data-stage="">
      <div className="shell">
        <div className="footer-grid">
          <div className="footer-identity" data-reveal="up">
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
            <p className="footer-desc"><span className="footer-desc-desktop">One-to-one Quran, Arabic and Islamic studies lessons for children and adults worldwide.</span><span className="footer-desc-mobile">Quran, Arabic &amp; Islamic studies<br/>1-to-1 online lessons for all ages.</span></p>
            <SocialLinks className="footer-social" social={contact} />
          </div>
          <div className="footer-group" role="navigation" aria-label="Academy" data-reveal="up" data-delay="1">
            <h2>Academy</h2>
            <a href="/about/"><Users aria-hidden="true" />About us</a>
            <a href="/contact/"><Mail aria-hidden="true" />Contact us</a>
            <a href="/pricing/"><Tags aria-hidden="true" />Pricing</a>
            <a href="/blogs/"><Newspaper aria-hidden="true" />Blog</a>
          </div>
          <div className="footer-group" role="navigation" aria-label="Learning" data-reveal="up" data-delay="2">
            <h2>Learn with us</h2>
            {programs.map(({ id, title }) => {
              const Icon = id === "quran" ? BookOpenText : id === "arabic" ? Feather : id === "islam" ? MoonStar : BookOpen;
              return <a key={id} href={`/courses/${id}/`}><Icon aria-hidden="true" />{title}</a>;
            })}
            <a href="/#classes"><Video aria-hidden="true" />Sample lessons</a>
          </div>
          <div className="footer-group footer-help" data-reveal="up" data-delay="3">
            <h2>Get in touch</h2>
            <a href={"mailto:" + contact.email}>
              <Mail size={17} aria-hidden="true" />{contact.email}
            </a>
            <a className="footer-whatsapp-text" href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={17} aria-hidden="true" />Chat on WhatsApp
            </a>
            <div className="footer-actions">
              <SocialLinks className="footer-social footer-social-mobile" social={contact} />
              <a className="control gold" href="/book/">
                Book a Free Trial <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
        <div className="footer-base" data-reveal="fade" data-delay="4">
          <div className="footer-legal"><a href="/#faq">FAQs</a><a href="/privacy/">Privacy</a><a href="/terms/">Terms</a><a href="/refund/">Refunds</a></div>
          <span>© {new Date().getFullYear()} The Sheikh Academy</span>
        </div>
      </div>
    </footer>
  );
}
