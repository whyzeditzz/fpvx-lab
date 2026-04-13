import { Zap, Shield, Gauge, Code2, RefreshCw } from "lucide-react";

const features = [
  { icon: Zap, title: "Lightning Fast", desc: "Optimized for speed with instant downloads and zero lag execution." },
  { icon: Shield, title: "Secure & Safe", desc: "All tools are verified and scanned for maximum security and reliability." },
  { icon: Gauge, title: "High Performance", desc: "Built for performance with minimal resource usage and maximum output." },
  { icon: Code2, title: "Clean Code", desc: "Well-documented scripts with clean, maintainable code structure." },
  { icon: RefreshCw, title: "Regular Updates", desc: "Constantly updated to ensure compatibility and new features." },
];

const FeaturesSection = () => (
  <section id="features" className="py-24">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Why Choose <span className="text-gradient">FPVX-Labs</span>
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Experience the difference with our premium platform designed for power users
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {features.map((f) => (
          <div key={f.title} className="rounded-xl border border-border bg-card p-6 card-hover">
            <div className="mb-4 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
              <f.icon className="h-5 w-5 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
            <p className="text-sm text-muted-foreground">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default FeaturesSection;
