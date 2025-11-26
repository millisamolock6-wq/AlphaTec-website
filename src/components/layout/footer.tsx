import Link from 'next/link';
import { Sparkles, Mail, Phone, MapPin } from 'lucide-react';

const navLinks = [
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/projects', label: 'Projects' },
  { href: '/contact', label: 'Contact' },
  { href: '/forum', label: 'Forum' },
];

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <Sparkles className="h-8 w-8 text-primary" />
              <span className="font-headline text-2xl font-bold">Alpha Spark</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">Igniting Your Digital Presence.</p>
          </div>
          <div className="grid grid-cols-2 gap-8 md:col-span-2 md:grid-cols-3">
            <div>
              <h3 className="font-headline text-sm font-semibold tracking-wider uppercase">Navigation</h3>
              <ul className="mt-4 space-y-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-headline text-sm font-semibold tracking-wider uppercase">Legal</h3>
              <ul className="mt-4 space-y-2">
                <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">Privacy Policy</Link></li>
                <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">Terms of Service</Link></li>
              </ul>
            </div>
             <div>
              <h3 className="font-headline text-sm font-semibold tracking-wider uppercase">Socials</h3>
              <ul className="mt-4 space-y-2">
                <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">LinkedIn</Link></li>
                <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">Twitter</Link></li>
                <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">Facebook</Link></li>
              </ul>
            </div>
          </div>
          <div className="md:col-span-1">
            <h3 className="font-headline text-sm font-semibold tracking-wider uppercase">Contact Us</h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 flex-shrink-0 text-muted-foreground mt-0.5" />
                <span className="text-sm text-muted-foreground">123 Marketing Lane, Digital City, 12345</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 flex-shrink-0 text-muted-foreground" />
                <a href="mailto:contact@alphaspark.dev" className="text-sm text-muted-foreground hover:text-primary">contact@alphaspark.dev</a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 flex-shrink-0 text-muted-foreground" />
                <a href="tel:+1234567890" className="text-sm text-muted-foreground hover:text-primary">(123) 456-7890</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Alpha Spark. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
