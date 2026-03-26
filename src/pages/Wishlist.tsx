import { Link } from "react-router-dom";
import { Heart, X } from "lucide-react";
import { products } from "@/data/products";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";

const Wishlist = () => {
  const { wishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const wishlistProducts = products.filter((p) => wishlist.includes(p.id));

  if (wishlistProducts.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center animate-fade-in">
        <Heart size={48} className="mx-auto text-muted-foreground mb-4" />
        <h2 className="font-heading text-3xl font-medium text-foreground mb-4">Your Wishlist is Empty</h2>
        <p className="font-body text-muted-foreground mb-8">Save your favorite items for later.</p>
        <Button variant="luxe" asChild>
          <Link to="/shop">Explore Products</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 lg:px-8 py-10 lg:py-16">
      <h1 className="font-heading text-3xl lg:text-4xl font-medium text-foreground mb-10">Wishlist</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {wishlistProducts.map((product) => (
          <div key={product.id} className="group animate-fade-in">
            <div className="relative overflow-hidden bg-secondary/30 rounded-sm mb-4">
              <Link to={`/product/${product.id}`}>
                <img src={product.image} alt={product.name} loading="lazy" width={400} height={500} className="w-full aspect-[4/5] object-cover" />
              </Link>
              <button onClick={() => toggleWishlist(product.id)} className="absolute top-3 right-3 w-9 h-9 rounded-full bg-background/80 flex items-center justify-center">
                <X size={16} className="text-muted-foreground" />
              </button>
            </div>
            <h3 className="font-heading text-lg font-medium text-foreground mb-1">{product.name}</h3>
            <p className="font-body text-sm text-accent font-medium mb-3">${product.price}</p>
            <Button variant="blush" size="sm" className="w-full rounded-sm" onClick={() => addToCart(product)}>
              Add to Bag
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
