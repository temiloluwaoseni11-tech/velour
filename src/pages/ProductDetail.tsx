import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Heart, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import ProductCard from "@/components/ProductCard";

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="font-heading text-2xl text-foreground mb-4">Product not found</h2>
        <Button variant="luxe-outline" asChild>
          <Link to="/shop">Back to Shop</Link>
        </Button>
      </div>
    );
  }

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="container mx-auto px-4 lg:px-8 py-8 lg:py-16">
      <Link to="/shop" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground font-body text-sm mb-8 transition-colors">
        <ArrowLeft size={16} /> Back to Shop
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
        {/* Image */}
        <div className="bg-secondary/30 rounded-sm overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            width={800}
            height={1000}
            className="w-full aspect-[4/5] object-cover"
          />
        </div>

        {/* Details */}
        <div className="flex flex-col justify-center animate-fade-in">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-2">
            {product.category}
          </p>
          <h1 className="font-heading text-3xl lg:text-5xl font-semibold text-foreground mb-4">
            {product.name}
          </h1>
          <p className="font-heading text-2xl text-accent font-medium mb-6">
            ${product.price}
          </p>
          <p className="font-body text-muted-foreground leading-relaxed mb-8">
            {product.description}
          </p>

          <div className="flex items-center gap-2 mb-6">
            <span className={`w-2 h-2 rounded-full ${product.stock > 0 ? "bg-green-500" : "bg-destructive"}`} />
            <span className="font-body text-xs text-muted-foreground">
              {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
            </span>
          </div>

          <div className="flex gap-3">
            <Button
              variant="blush"
              size="lg"
              className="flex-1"
              onClick={() => addToCart(product)}
              disabled={product.stock === 0}
            >
              <ShoppingBag size={18} />
              Add to Bag
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => toggleWishlist(product.id)}
              className={isInWishlist(product.id) ? "text-primary border-primary" : ""}
            >
              <Heart size={18} className={isInWishlist(product.id) ? "fill-primary" : ""} />
            </Button>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="font-heading text-2xl font-medium text-foreground mb-8">You May Also Love</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetail;
