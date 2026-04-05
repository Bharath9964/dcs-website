import heroImg from "@/assets/hero-logistics.jpg";
import { ArrowRight } from "lucide-react";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center">
      <img
        src={heroImg}
        alt="Indian spices and herbal ingredients for export"
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 hero-overlay" />
      <div className="container relative z-10 pt-20">
        <div className="max-w-2xl space-y-5 animate-fade-in-up">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-black leading-[1.1] text-primary-foreground">
            Premium Indian Spices &<br />
            Herbal Ingredients, Worldwide.
          </h1>
          <p className="text-base sm:text-lg text-primary-foreground/80 max-w-lg leading-relaxed">
            We source, process, and export high-quality spices and botanical
            ingredients from India to buyers across the globe — with full
            documentation and reliable timelines.
          </p>
          <div className="flex flex-wrap gap-4 pt-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-secondary text-secondary-foreground font-semibold hover:brightness-110 transition text-sm"
            >
              Request a Quote <ArrowRight size={16} />
            </a>
            <a
              href="#products"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg border-2 border-primary-foreground/30 text-primary-foreground font-semibold hover:bg-primary-foreground/10 transition text-sm"
            >
              Our Products
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
