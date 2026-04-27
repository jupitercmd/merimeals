const footerLinks = [
  { label: 'How It Works', href: '#how-it-works' },
  { label: "This Week's Menu", href: '#menu' },
  { label: 'About', href: '#about' },
  { label: 'Order Now', href: '#order' },
];

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="/images/new-logo.png" alt="Meri Meals" className="w-9 h-9 rounded-lg object-contain" />
              <span
                className="text-2xl font-bold leading-none text-primary-foreground"
                style={{ fontFamily: 'var(--font-dancing), cursive' }}
              >
                Meri Meals
              </span>
            </div>
            <p className="font-sans text-sm leading-relaxed text-primary-foreground/60 max-w-xs">
              Homemade. Organic. Delivered. Fresh dinners brought to your door, Monday through Thursday.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-widest uppercase text-primary-foreground/40 mb-5">
              Navigation
            </h3>
            <ul className="flex flex-col gap-3">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-sans text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-widest uppercase text-primary-foreground/40 mb-5">
              Get In Touch
            </h3>
            <p className="font-sans text-sm text-primary-foreground/60 mb-3">
              Questions? Ready to order? We&apos;d love to hear from you.
            </p>
            <a
              href="mailto:hello@merimeals.com"
              className="font-sans text-sm text-primary-foreground/80 hover:text-primary-foreground underline underline-offset-4 transition-colors"
            >
              hello@merimeals.com
            </a>
            <div className="mt-6">
              <a
                href="#order"
                className="inline-flex items-center justify-center px-6 py-2.5 bg-primary-foreground text-primary font-sans text-sm font-semibold rounded-full hover:opacity-90 transition-colors"
              >
                Place an Order
              </a>
            </div>
          </div>
        </div>

        {/* Divider + bottom bar */}
        <div className="border-t border-primary-foreground/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs text-primary-foreground/40">
            &copy; {new Date().getFullYear()} Meri Meals. All rights reserved.
          </p>
          <p
            className="text-lg text-primary-foreground/50"
            style={{ fontFamily: 'var(--font-dancing), cursive' }}
          >
            Homemade &bull; Organic &bull; Delivered
          </p>
        </div>
      </div>
    </footer>
  );
}
