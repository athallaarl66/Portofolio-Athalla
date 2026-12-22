import { Linkedin, Instagram, Github, Mail } from "lucide-react";
import Link from "next/link";

const navLinks = [
  { name: "Home",     href: "/#hero" },
  { name: "About",    href: "/#about" },
  { name: "Skills",   href: "/#skills" },
  { name: "Services", href: "/#services" },
  { name: "Projects", href: "/projects" },
  { name: "FAQ",      href: "/#faq" },
  { name: "Contact",  href: "/#contact" },
];

const socialLinks = [
  { name: "LinkedIn",  href: "https://www.linkedin.com/in/athalla-arli-baa7b72b7/", icon: Linkedin },
  { name: "GitHub",    href: "https://github.com/athallaarl66", icon: Github },
  { name: "Instagram", href: "https://www.instagram.com/athallaarl/", icon: Instagram },
  { name: "Email",     href: "mailto:athallaarli@gmail.com", icon: Mail },
];

const Footer = () => {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--deep)] px-6 md:px-10 lg:px-12 py-8">
      <div className="max-w-[1200px] mx-auto flex flex-col xl:flex-row items-center justify-between gap-5">
        {/* Left — name */}
        <div className="flex items-center gap-2.5">
          <span className="text-sm font-black tracking-tight">
            Athalla Arli
          </span>
          <span className="w-px h-4 bg-white/10" />
          <span className="text-xs font-mono text-muted">
            © {new Date().getFullYear()}
          </span>
        </div>

        {/* Center — nav */}
        <nav className="flex flex-wrap justify-center gap-x-5 gap-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="inline-flex min-h-11 min-w-11 items-center justify-center text-sm text-muted transition-colors duration-200 hover:text-[var(--foreground)]"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Right — socials */}
        <div className="flex items-center gap-3">
          {socialLinks.map(({ name, href, icon: Icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              className="inline-flex h-11 w-11 items-center justify-center text-muted transition-colors duration-200 hover:text-[var(--foreground)]"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
