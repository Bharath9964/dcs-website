import { MapPin, Target, Eye } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="py-20 lg:py-28 bg-background">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div className="space-y-5">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-foreground">
              About DCS
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              DCS Trading & Logistics Private Limited is an export-focused trading
              company based in Chennai, India. We specialise in the global supply of
              Indian spices and herbal ingredients — connecting trusted producers with
              buyers of high-quality agricultural and botanical commodities.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our product range includes Turmeric, Black Pepper, Ginger Powder,
              Coriander, Red Chilli, and selected herbal powders such as Moringa and
              Ashwagandha. We remain flexible to align with specific buyer requirements.
            </p>
          </div>
          <div className="space-y-5 lg:pt-2">
            <div className="flex items-center gap-4 p-5 rounded-xl bg-card shadow-card border border-border/50">
              <div className="flex-shrink-0 w-11 h-11 rounded-lg bg-secondary/15 flex items-center justify-center">
                <Target className="text-secondary" size={20} />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Our Mission</p>
                <p className="text-sm text-muted-foreground">
                  Deliver high-quality Indian spices and herbal ingredients to buyers worldwide.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-5 rounded-xl bg-card shadow-card border border-border/50">
              <div className="flex-shrink-0 w-11 h-11 rounded-lg bg-secondary/15 flex items-center justify-center">
                <Eye className="text-secondary" size={20} />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Our Vision</p>
                <p className="text-sm text-muted-foreground">
                  Become a globally trusted sourcing partner for natural ingredients from India.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-5 rounded-xl bg-card shadow-card border border-border/50">
              <div className="flex-shrink-0 w-11 h-11 rounded-lg bg-secondary/15 flex items-center justify-center">
                <MapPin className="text-secondary" size={20} />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Based in Chennai</p>
                <p className="text-sm text-muted-foreground">Sourcing from major agricultural regions across India</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
