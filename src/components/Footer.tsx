import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-secondary/50 border-t border-border mt-20">
    <div className="container mx-auto px-4 lg:px-8 py-12 lg:py-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <h3 className="font-heading text-2xl font-semibold text-foreground mb-4">
            Velour <span className="text-primary">Bloom</span>
          </h3>
          <p className="text-muted-foreground font-body text-sm leading-relaxed max-w-xs">
            Luxury fragrances and beauty essentials crafted for the modern woman who embraces elegance in every moment.
          </p>
        </div>
        <div>
          <h4 className="font-heading text-lg font-medium text-foreground mb-4">Quick Links</h4>
          <div className="space-y-2">
            {[
              { to: "/shop", label: "Shop All" },
              { to: "/about", label: "Our Story" },
              { to: "/cart", label: "Shopping Bag" },
            ].map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="block text-muted-foreground hover:text-primary text-sm font-body transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-heading text-lg font-medium text-foreground mb-4">Stay Connected</h4>
          <p className="text-muted-foreground text-sm font-body mb-4">
            Subscribe for exclusive offers and new arrivals.
          </p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 bg-background border border-border rounded-sm px-3 py-2 text-sm font-body placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <button className="bg-primary text-primary-foreground px-4 py-2 text-sm font-body tracking-wide rounded-sm hover:bg-primary/85 transition-colors">
              Join
            </button>
          </div>
        </div>
      </div>
      <div className="border-t border-border mt-10 pt-6 text-center">
        <p className="text-muted-foreground text-xs font-body tracking-wide">
          © 2026 Velour Bloom. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
