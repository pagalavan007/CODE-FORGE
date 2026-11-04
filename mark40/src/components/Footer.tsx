import { Zap } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border py-12 px-6">
    <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        <Zap className="h-4 w-4 text-primary" />
        <span className="text-sm font-bold text-foreground">Code<span className="text-primary">Forge</span></span>
      </div>
      <p className="text-xs text-muted-foreground">© 2026 CodeForge. Industry-grade skill training.</p>
    </div>
  </footer>
);

export default Footer;
