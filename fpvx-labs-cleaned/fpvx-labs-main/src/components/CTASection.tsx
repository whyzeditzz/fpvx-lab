import { Button } from "@/components/ui/button";

const CTASection = () => {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="rounded-2xl border border-border bg-card p-12 text-center glow-border max-w-3xl mx-auto">
          <span className="text-sm font-medium text-primary mb-2 block">Premium Tools</span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Start Exploring Now</h2>
          <p className="text-muted-foreground max-w-lg mx-auto mb-8">
            Browse our collection of premium executors and scripts. All tools are regularly updated and maintained.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-6"
              onClick={() => scrollTo("#executors")}
            >
              Browse Executors
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-border text-foreground hover:bg-secondary font-semibold px-6"
              onClick={() => scrollTo("#scripts")}
            >
              View Scripts
            </Button>
          </div>
          <div className="flex items-center justify-center gap-6 mt-8 text-sm text-muted-foreground">
            <span>✓ Free to download</span>
            <span>✓ Regular updates</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
