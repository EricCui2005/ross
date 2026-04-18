import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-slate-800 text-slate-400">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/logo.png"
                alt="Ross Construction Firm"
                width={36}
                height={36}
                className="rounded"
              />
              <span className="text-white font-bold text-lg">
                Ross Construction
              </span>
            </div>
            <p className="text-sm leading-relaxed max-w-sm">
              Building with integrity since day one. We bring precision
              craftsmanship and unwavering quality to every project in the
              Pittsburgh area.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {[
                { href: "/", label: "Home" },
                { href: "/services", label: "Services" },
                { href: "/portfolio", label: "Portfolio" },
                { href: "/blog", label: "Blog" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-accent-light transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Contact
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="tel:+14129600153"
                  className="hover:text-accent-light transition-colors"
                >
                  (412) 960-0153
                </a>
              </li>
              <li>
                <a
                  href="mailto:johnhowardrossv@rossconstructionfirm.com"
                  className="hover:text-accent-light transition-colors break-all"
                >
                  johnhowardrossv@rossconstructionfirm.com
                </a>
              </li>
              <li>Pittsburgh, PA</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-700 text-center text-xs text-slate-500">
          &copy; {new Date().getFullYear()} Ross Construction Firm. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
