import { org } from "../data/content";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-row">
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 700 }}>{org.name}</span>
          <div className="footer-links">
            <a href={org.githubUrl} target="_blank" rel="noreferrer">GitHub</a>
            <a href={org.linkedinUrl} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={org.telegramUrl} target="_blank" rel="noreferrer">Telegram</a>
            <a href={`mailto:${org.email}`}>Email</a>
          </div>
        </div>
        <p className="footer-tagline">
          © {new Date().getFullYear()} {org.name} — {org.tagline}
        </p>
      </div>
    </footer>
  );
}
