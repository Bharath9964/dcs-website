import dcsLogo from "@/assets/dcs-logo.png";

const Footer = () => {
  return (
    <footer className="bg-primary py-12">
      <div className="container">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img src={dcsLogo} alt="DCS" className="h-9 w-9 rounded-md" loading="lazy" />
              <div>
                <p className="font-serif font-bold text-primary-foreground">DCS</p>
                <p className="text-xs text-primary-foreground/60">Trading & Logistics</p>
              </div>
            </div>
            <p className="text-sm text-primary-foreground/60 leading-relaxed">
              Your trusted partner for premium Indian spices and herbal ingredients, exported worldwide.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-primary-foreground text-sm mb-4">Quick Links</h4>
            <div className="space-y-2">
              {[
                { label: "Home", href: "#home" },
                { label: "About", href: "#about" },
                { label: "Services", href: "#services" },
                { label: "Products", href: "#products" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="block text-sm text-primary-foreground/60 hover:text-secondary transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-primary-foreground text-sm mb-4">Products</h4>
            <div className="space-y-2">
              {["Turmeric", "Black Pepper", "Ginger Powder", "Moringa", "Ashwagandha"].map((s) => (
                <span key={s} className="block text-sm text-primary-foreground/60">{s}</span>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-primary-foreground text-sm mb-4">Contact</h4>
            <div className="space-y-3 text-sm text-primary-foreground/60 leading-relaxed">
              <p>Chennai, Tamil Nadu, India</p>
              <p>dinesh@dcsglobalexports.com</p>
              <p>+91 88256 15858</p>
            </div>
          </div>
        </div>
        <div className="border-t border-primary-foreground/10 pt-6 text-center">
          <p className="text-xs text-primary-foreground/50">
            © {new Date().getFullYear()} DCS Trading & Logistics Private Limited. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
