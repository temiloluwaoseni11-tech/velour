import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import heroImage from "@/assets/hero-main.jpg";

const Home = () => {
  const featured = products.filter((p) => p.featured);

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[70vh] lg:h-[85vh] overflow-hidden">
        <img
          src={heroImage}
          alt="Velour Bloom luxury perfumes"
          width={1920}
          height={1080}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/40 to-transparent" />
        <div className="relative h-full container mx-auto px-4 lg:px-8 flex items-center">
          <div className="max-w-lg animate-fade-in">
            <p className="font-body text-xs tracking-[0.3em] uppercase text-primary-foreground/80 mb-3">
              Luxury Fragrances & Beauty
            </p>
            <h2 className="font-heading text-4xl lg:text-6xl font-semibold text-primary-foreground leading-tight mb-4">
              Embrace Your
              <br />
              <span className="italic">Inner Bloom</span>
            </h2>
            <p className="font-body text-sm text-primary-foreground/80 mb-8 max-w-sm leading-relaxed">
              Discover our curated collection of premium fragrances and beauty essentials crafted for the modern woman.
            </p>
            <div className="flex gap-3">
              <Button variant="luxe" size="lg" asChild>
                <Link to="/shop">Shop Now</Link>
              </Button>
              <Button variant="luxe-outline" size="lg" className="border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground" asChild>
                <Link to="/about">Our Story</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4 lg:px-8 py-16 lg:py-24">
        <div className="text-center mb-12">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-2">Explore</p>
          <h2 className="font-heading text-3xl lg:text-4xl font-medium text-foreground">Our Collections</h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {["Perfume", "Body Oil", "Candle", "Skincare"].map((cat) => (
            <Link
              key={cat}
              to={`/shop?category=${cat}`}
              className="group relative bg-secondary/50 rounded-sm p-8 lg:p-12 text-center hover:bg-secondary transition-colors"
            >
              <h3 className="font-heading text-xl lg:text-2xl font-medium text-foreground group-hover:text-primary transition-colors">
                {cat}
              </h3>
              <p className="font-body text-xs text-muted-foreground mt-1 tracking-wide">Shop now</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4 lg:px-8 pb-16 lg:pb-24">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-2">Curated</p>
            <h2 className="font-heading text-3xl lg:text-4xl font-medium text-foreground">Bestsellers</h2>
          </div>
          <Link
            to="/shop"
            className="hidden lg:flex items-center gap-2 font-body text-sm text-muted-foreground hover:text-primary transition-colors tracking-wide"
          >
            View All <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {featured.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="text-center mt-8 lg:hidden">
          <Button variant="luxe-outline" asChild>
            <Link to="/shop">View All Products</Link>
          </Button>
        </div>
      </section>

      {/* Brand Statement */}
      <section className="bg-secondary/30 py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8 text-center max-w-2xl">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-4">Our Philosophy</p>
          <h2 className="font-heading text-2xl lg:text-4xl font-medium text-foreground italic leading-relaxed mb-6">
            "Every woman deserves to feel like royalty. Our scents are crafted to awaken your most confident, elegant self."
          </h2>
          <p className="font-body text-sm text-muted-foreground">— The Velour Bloom Atelier</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
