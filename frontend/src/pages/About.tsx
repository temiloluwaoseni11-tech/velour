const About = () => (
  <div className="container mx-auto px-4 lg:px-8 py-16 lg:py-24">
    <div className="max-w-2xl mx-auto text-center animate-fade-in">
      <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-4">Our Story</p>
      <h1 className="font-heading text-3xl lg:text-5xl font-semibold text-foreground mb-8">
        Born from a Love of <span className="italic">Elegance</span>
      </h1>
      <div className="space-y-6 font-body text-muted-foreground leading-relaxed text-sm lg:text-base">
        <p>
          Velour Bloom was founded with a simple belief: every woman deserves to feel extraordinary. Our journey began in a small Parisian atelier, where we crafted our first fragrance from the finest Bulgarian roses and warm amber notes.
        </p>
        <p>
          Today, we continue to source the most exquisite ingredients from around the world, blending tradition with modern luxury. Each product is thoughtfully designed to evoke confidence, femininity, and timeless beauty.
        </p>
        <p>
          From our signature perfumes to our nourishing body oils and hand-poured candles, every piece in our collection is a love letter to the woman who wears it.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-8 mt-16">
        {[
          { number: "50+", label: "Luxury Products" },
          { number: "12K", label: "Happy Customers" },
          { number: "100%", label: "Cruelty Free" },
        ].map((stat) => (
          <div key={stat.label}>
            <p className="font-heading text-3xl lg:text-4xl font-semibold text-accent">{stat.number}</p>
            <p className="font-body text-xs text-muted-foreground tracking-wide mt-1">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default About;
