import { Zap } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border bg-secondary/30">
    <div className="container mx-auto px-4 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
      <div className="flex items-center gap-2 font-display font-bold text-lg">
        <span className="w-8 h-8 rounded-lg bg-gradient-cta flex items-center justify-center">
          <Zap className="w-4 h-4 text-brand-foreground" />
        </span>
        MainCrafts
      </div>
      <p className="text-muted-foreground text-sm">© 2025 MainCrafts Technology. All rights reserved.</p>
      <ul className="flex gap-6 text-sm font-medium">
        <li><a href="#" className="hover:text-brand transition-smooth">Privacy Policy</a></li>
        <li><a href="#" className="hover:text-brand transition-smooth">Terms</a></li>
        <li><a href="mailto:hr@maincrafts.com" className="hover:text-brand transition-smooth">Contact</a></li>
      </ul>
    </div>
  </footer>
);

export default Footer;
