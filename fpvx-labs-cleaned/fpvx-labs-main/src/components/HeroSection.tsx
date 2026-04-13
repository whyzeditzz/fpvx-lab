import { ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  { value: "4+", label: "Executors" },
  { value: "12+", label: "Scripts" },
  { value: "99.9%", label: "Uptime" },
  { value: "24/7", label: "Updates" },
];

const HeroSection = () => {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-16 bg-radial-glow bg-grid overflow-hidden">
      <div className="container mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-1.5 text-sm text-muted-foreground mb-8 animate-fade-in">
          <span className="text-primary">⚡</span>
          Premium Tools for the Community
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight mb-6 animate-fade-in">
          The Ultimate Platform for
          <br />
          <span className="text-gradient">Executors & Scripts</span>
        </h1>

        <p className="max-w-2xl mx-auto text-lg text-muted-foreground mb-10 animate-fade-in">
          Discover, download, and deploy premium tools with ease. Fast, responsive, and built for performance.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-in">
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold gap-2 px-6"
            onClick={() => scrollTo("#executors")}
          >
            <Download className="h-4 w-4" />
            Browse Executors
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-border text-foreground hover:bg-secondary font-semibold px-6"
            onClick={() => scrollTo("#scripts")}
          >
            Explore Scripts
          </Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto animate-fade-in">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-gradient">{stat.value}</div>
              <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
