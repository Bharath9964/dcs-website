import { CheckCircle2 } from "lucide-react";

const reasons = [
  "Direct relationships with producers across India's agricultural regions",
  "Supplier verification and batch traceability on every order",
  "Full export documentation — COA, Phytosanitary, Fumigation, Certificate of Origin",
  "Flexible order sizes from samples to full container loads",
  "Consistent quality checks before every dispatch",
  "Transparent pricing with no hidden charges",
];

const products = [
  "Turmeric",
  "Black Pepper",
  "Ginger Powder",
  "Coriander",
  "Red Chilli",
  "Moringa",
  "Ashwagandha",
];

const WhyChooseUs = () => {
  return (
    <section id="why-us" className="py-20 lg:py-28 bg-primary">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <div className="space-y-4">
              <h2 className="text-3xl lg:text-4xl font-serif font-bold text-primary-foreground">
                Why Work With Us
              </h2>
              <p className="text-primary-foreground/70 leading-relaxed max-w-md">
                We take quality and reliability seriously at every stage — from sourcing
                to shipment.
              </p>
            </div>
            <div className="space-y-3">
              {reasons.map((reason) => (
                <div
                  key={reason}
                  className="flex items-start gap-3 p-4 rounded-lg bg-primary-foreground/5 border border-primary-foreground/10"
                >
                  <CheckCircle2 className="text-secondary flex-shrink-0 mt-0.5" size={18} />
                  <span className="text-sm text-primary-foreground/90">{reason}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-4" id="products">
            <h3 className="text-2xl font-serif font-bold text-primary-foreground">
              Our Product Range
            </h3>
            <p className="text-primary-foreground/70 leading-relaxed text-sm">
              We currently work with a focused range of spices and botanical ingredients.
              Custom sourcing available on request.
            </p>
            <div className="grid grid-cols-2 gap-3 pt-2">
              {products.map((product) => (
                <div
                  key={product}
                  className="px-4 py-3 rounded-lg bg-primary-foreground/5 border border-primary-foreground/10 text-sm font-medium text-primary-foreground/90 text-center"
                >
                  {product}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
