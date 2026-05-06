import { useState } from "react";
import { ChevronDown, Menu, X, Zap } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-background/70 border-b border-border">
      <nav className="container mx-auto flex items-center justify-between h-16 px-4">
        <a href="#" className="flex items-center gap-2 font-display font-bold text-xl">
          <span className="w-9 h-9 rounded-xl bg-gradient-cta flex items-center justify-center shadow-soft">
            <Zap className="w-5 h-5 text-brand-foreground" />
          </span>
          MainCrafts
        </a>

        <ul className="hidden md:flex items-center gap-8 font-medium">
          <li><a href="#home" className="hover:text-brand transition-smooth">Home</a></li>
          <li><a href="#features" className="hover:text-brand transition-smooth">Features</a></li>
          <li className="relative group">
            <button className="flex items-center gap-1 hover:text-brand transition-smooth">
              Services <ChevronDown className="w-4 h-4 group-hover:rotate-180 transition-smooth" />
            </button>
            <ul className="absolute top-full left-0 mt-2 w-52 bg-card rounded-xl shadow-card border border-border p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-smooth">
              <li><a href="#" className="block px-3 py-2 rounded-lg hover:bg-secondary transition-smooth">Web Design</a></li>
              <li><a href="#" className="block px-3 py-2 rounded-lg hover:bg-secondary transition-smooth">App Development</a></li>
              <li><a href="#" className="block px-3 py-2 rounded-lg hover:bg-secondary transition-smooth">Cloud Solutions</a></li>
              <li><a href="#" className="block px-3 py-2 rounded-lg hover:bg-secondary transition-smooth">Consulting</a></li>
            </ul>
          </li>
          <li><a href="#contact" className="hover:text-brand transition-smooth">Contact</a></li>
        </ul>

        <a href="#contact" className="hidden md:inline-flex bg-gradient-cta text-brand-foreground px-5 py-2.5 rounded-full font-semibold shadow-soft hover:shadow-glow transition-smooth hover:scale-105">
          Get Started
        </a>

        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-border bg-background">
          <ul className="flex flex-col p-4 gap-3 font-medium">
            <li><a href="#home" onClick={() => setOpen(false)}>Home</a></li>
            <li><a href="#features" onClick={() => setOpen(false)}>Features</a></li>
            <li><a href="#services" onClick={() => setOpen(false)}>Services</a></li>
            <li><a href="#contact" onClick={() => setOpen(false)}>Contact</a></li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
