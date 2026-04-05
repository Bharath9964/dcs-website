import { MapPin, Mail, Phone } from "lucide-react";
import { useState } from "react";

const ContactSection = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-background">
      <div className="container">
        <div className="max-w-xl mb-12">
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-foreground">
            Get in Touch
          </h2>
          <p className="text-muted-foreground mt-3">
            Looking for a reliable supplier of Indian spices or herbal ingredients?
            Send us your requirements and we'll respond within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-secondary/15 flex items-center justify-center flex-shrink-0">
                <MapPin className="text-secondary" size={18} />
              </div>
              <div>
                <p className="font-semibold text-foreground text-sm">Office</p>
                <p className="text-sm text-muted-foreground mt-1">Chennai, Tamil Nadu, India</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-secondary/15 flex items-center justify-center flex-shrink-0">
                <Mail className="text-secondary" size={18} />
              </div>
              <div>
                <p className="font-semibold text-foreground text-sm">Email</p>
                <p className="text-sm text-muted-foreground mt-1">dinesh@dcsglobalexports.com</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-secondary/15 flex items-center justify-center flex-shrink-0">
                <Phone className="text-secondary" size={18} />
              </div>
              <div>
                <p className="font-semibold text-foreground text-sm">Phone</p>
                <p className="text-sm text-muted-foreground mt-1">+91 88256 15858</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            {submitted ? (
              <div className="flex flex-col items-center justify-center p-12 rounded-xl bg-card shadow-card border border-border/50 text-center">
                <div className="w-16 h-16 rounded-full bg-secondary/15 flex items-center justify-center mb-4">
                  <Mail className="text-secondary" size={28} />
                </div>
                <h3 className="font-bold text-lg text-foreground">Message Sent</h3>
                <p className="text-muted-foreground text-sm mt-2">We'll get back to you within a day.</p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="p-8 rounded-xl bg-card shadow-card border border-border/50 space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <input
                    type="text"
                    placeholder="Name"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-secondary/50"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-secondary/50"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Product you're interested in"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-secondary/50"
                />
                <textarea
                  placeholder="Tell us about your requirements — quantity, destination, packaging preferences..."
                  rows={4}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-secondary/50 resize-none"
                />
                <button
                  type="submit"
                  className="w-full px-6 py-3.5 rounded-lg bg-secondary text-secondary-foreground font-semibold hover:brightness-110 transition text-sm"
                >
                  Send Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
