const CTA = () => (
  <section id="contact" className="py-24 container mx-auto px-4">
    <div className="relative overflow-hidden rounded-3xl bg-gradient-hero p-12 md:p-16 text-center text-brand-foreground shadow-glow">
      <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-white/10 blur-3xl" />
      <div className="relative">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Ready to craft something amazing?</h2>
        <p className="text-lg md:text-xl text-white/90 max-w-xl mx-auto mb-8">
          Join hundreds of teams building the next generation of web experiences with MainCrafts.
        </p>
        <a href="mailto:hr@maincrafts.com" className="inline-flex items-center bg-white text-brand px-8 py-4 rounded-full font-semibold shadow-soft hover:scale-105 transition-smooth">
          Apply Now →
        </a>
      </div>
    </div>
  </section>
);

export default CTA;
