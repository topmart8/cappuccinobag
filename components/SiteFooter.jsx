import Link from "next/link";
import { cappuccinoSocialProfiles, footerNavigation } from "../lib/site-navigation";

export default function SiteFooter() {
  return (
    <footer className="site-footer site-footer-unified">
      <div className="footer-brand">
        <strong>Cappuccino Bag</strong>
        <p>Custom padel, racket sports, outdoor and functional bag manufacturing for global brands.</p>
        <p className="footer-legal">Guangzhou Cappuccino Leather Handbag Co., Ltd.</p>
        <a href="mailto:info@cappuccinobag.net">info@cappuccinobag.net</a>
        {cappuccinoSocialProfiles.length > 0 && <div style={{ marginTop: "1rem" }}>
          <strong style={{ display: "block", marginBottom: "0.5rem" }}>Follow Cappuccino</strong>
          <nav aria-label="Cappuccino official social media" style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
            {cappuccinoSocialProfiles.map((profile) => <a href={profile.url} key={profile.key} target="_blank" rel="noopener noreferrer" aria-label={`Cappuccino on ${profile.label}`} style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", minHeight: "44px" }}><span aria-hidden="true" style={{ border: "1px solid currentColor", borderRadius: "4px", padding: "0.1em 0.25em" }}>{profile.icon}</span>{profile.label}</a>)}
          </nav>
        </div>}
      </div>
      <div className="footer-groups">
        {footerNavigation.map((group) => (
          <section key={group.title}>
            <h2>{group.title}</h2>
            <nav aria-label={`${group.title} footer navigation`}>
              {group.links.map((item) => <Link href={item.href} key={item.href} prefetch={false}>{item.label}</Link>)}
            </nav>
          </section>
        ))}
      </div>
    </footer>
  );
}
