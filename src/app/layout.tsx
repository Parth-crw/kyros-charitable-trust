import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kyros Charitable Trust",
  description: "Empowering communities through transparent, data-driven philanthropy.",
};

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/programs", label: "Programs" },
  { href: "/grants", label: "Grants" },
  { href: "/impact", label: "Impact" },
  { href: "/volunteer/manage", label: "Volunteer" },
  { href: "/about", label: "About" },
  { href: "/donate", label: "Donate" },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-gray-900 antialiased">
        <header className="border-b border-gray-200 bg-white/80 backdrop-blur sticky top-0 z-50">
          <nav className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
            <Link href="/" className="text-xl font-bold text-emerald-700">
              ❤️ Kyros Charitable Trust
            </Link>
            <div className="flex gap-6 text-sm font-medium">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-gray-600 hover:text-emerald-700 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="border-t border-gray-200 bg-gray-50 mt-20">
          <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm text-gray-500">
            <div>
              <h3 className="font-semibold text-gray-700 mb-2">Kyros Charitable Trust</h3>
              <p>A Kyros Ventures subsidiary. 501(c)(3) nonprofit organization dedicated to community impact.</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-700 mb-2">Quick Links</h3>
              <ul className="space-y-1">
                <li><Link href="/programs" className="hover:text-emerald-700">Programs</Link></li>
                <li><Link href="/about" className="hover:text-emerald-700">About Us</Link></li>
                <li><Link href="/donate" className="hover:text-emerald-700">Donate</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-700 mb-2">Contact</h3>
              <p>hello@kyrostrust.org</p>
              <p className="mt-2">Transparency reports available upon request.</p>
            </div>
          </div>
          <div className="max-w-6xl mx-auto px-4 pb-6 text-xs text-gray-400 text-center">
            &copy; {new Date().getFullYear()} Kyros Charitable Trust. All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}
