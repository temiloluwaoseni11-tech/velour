import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { Button } from "@/components/ui/button";

const ProductCard = ({ product }: { product: Product }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const wishlisted = isInWishlist(product.id);

  return (
    <div className="group animate-fade-in">
      <div className="relative overflow-hidden bg-secondary/30 rounded-sm mb-4">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            width={400}
            height={500}
            className="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </Link>
        <button
          onClick={() => toggleWishlist(product.id)}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center transition-all hover:bg-background"
        >
          <Heart
            size={16}
            className={wishlisted ? "fill-primary text-primary" : "text-muted-foreground"}
          />
        </button>
        <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <Button
            variant="blush"
            className="w-full rounded-sm"
            size="sm"
            onClick={() => addToCart(product)}
          >
            Add to Bag
          </Button>
        </div>
      </div>
      <Link to={`/product/${product.id}`}>
        <p className="text-xs text-muted-foreground font-body tracking-widest uppercase mb-1">
          {product.category}
        </p>
        <h3 className="font-heading text-lg font-medium text-foreground leading-tight mb-1">
          {product.name}
        </h3>
        <p className="font-body text-sm text-accent font-medium">${product.price}</p>
      </Link>
    </div>
  );
};

export default ProductCard;
