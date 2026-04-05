import { Ship, FileCheck, Package, Scaling, Clock, Globe } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "International Shipping",
    desc: "Coordination of global shipments to destinations around the world, with end-to-end tracking and communication.",
  },
  {
    icon: FileCheck,
    title: "Documentation Support",
    desc: "Complete export documentation handled with precision — COA, Phytosanitary Certificates, Fumigation Certificates, and more.",
  },
  {
    icon: Ship,
    title: "Freight Forwarding",
    desc: "Full assistance with freight forwarding requirements, whether by sea or air, to get your goods delivered efficiently.",
  },
  {
    icon: Scaling,
    title: "Flexible Quantities",
    desc: "Custom shipment sizes to meet your business needs — from sample orders to full container loads.",
  },
  {
    icon: Clock,
    title: "Reliable Timelines",
    desc: "Consistent and dependable delivery schedules so you can plan your inventory with confidence.",
  },
  {
    icon: Package,
    title: "Custom Packaging",
    desc: "Packaging tailored to buyer specifications, with proper labelling and storage handling throughout transit.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 lg:py-28 bg-muted/50">
      <div className="container">
        <div className="max-w-xl mb-12">
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-foreground">
            Export & Logistics
          </h2>
          <p className="text-muted-foreground mt-3">
            From sourcing to shipment, we handle every step of the export process so you can focus on your business.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="group p-6 rounded-xl bg-card shadow-card border border-border/50 hover:shadow-elevated hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center mb-4 group-hover:bg-secondary transition-colors">
                <service.icon className="text-primary-foreground" size={20} />
              </div>
              <h3 className="text-base font-bold text-foreground font-sans mb-2">{service.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
