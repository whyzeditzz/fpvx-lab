import { Zap } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border py-12">
    <div className="container mx-auto px-4">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <Zap className="h-5 w-5 text-primary" />
          <span className="text-lg font-bold">
            FPVX<span className="text-muted-foreground">-Labs</span>
          </span>
        </div>
        <div className="flex items-center gap-6 text-sm text-muted-foreground">
          <a href="#executors" className="hover:text-foreground transition-colors">Executors</a>
          <a href="#scripts" className="hover:text-foreground transition-colors">Scripts</a>
          <a href="#features" className="hover:text-foreground transition-colors">Features</a>
        </div>
        <p className="text-sm text-muted-foreground">
          © 2025 FPVX-Labs. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
