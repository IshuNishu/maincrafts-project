import { Zap, Smartphone, TrendingUp, Shield } from "lucide-react";

const features = [
  { icon: Zap, title: "Lightning Fast", desc: "Optimized performance with sub-second load times that keep users engaged." },
  { icon: Smartphone, title: "Fully Responsive", desc: "Pixel-perfect experiences across desktop, tablet, and mobile devices." },
  { icon: TrendingUp, title: "Built to Scale", desc: "Architecture that grows seamlessly from your first user to your millionth." },
  { icon: Shield, title: "Secure by Design", desc: "Enterprise-grade security baked in from the very first line of code." },
];

const Features = () => (
  <section id="features" className="py-24 container mx-auto px-4">
    <div className="text-center max-w-2xl mx-auto mb-16">
      <span className="text-brand font-semibold uppercase tracking-wider text-sm">Features</span>
      <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">Everything you need to launch</h2>
      <p className="text-muted-foreground text-lg">
        A modern toolkit designed to help you ship beautiful products faster than ever.
      </p>
    </div>

    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {features.map(({ icon: Icon, title, desc }) => (
        <div key={title} className="group bg-gradient-card rounded-2xl p-7 shadow-card border border-border hover:shadow-glow hover:-translate-y-2 transition-smooth">
          <div className="w-12 h-12 rounded-xl bg-gradient-cta flex items-center justify-center mb-5 group-hover:scale-110 transition-smooth">
            <Icon className="w-6 h-6 text-brand-foreground" />
          </div>
          <h3 className="text-xl font-semibold mb-2">{title}</h3>
          <p className="text-muted-foreground leading-relaxed">{desc}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Features;
