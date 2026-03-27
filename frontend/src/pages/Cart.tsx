import { Link } from "react-router-dom";
import { Minus, Plus, X, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Cart = () => {
  const { items, updateQuantity, removeFromCart, clearCart, totalPrice } = useCart();
  const [checkingOut, setCheckingOut] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const { toast } = useToast();

  const handleCheckout = () => {
    setCheckingOut(true);
    setTimeout(() => {
      setOrderPlaced(true);
      clearCart();
      setCheckingOut(false);
      toast({ title: "Order placed! 🌸", description: "Thank you for shopping with Velour Bloom." });
    }, 2000);
  };

  if (orderPlaced) {
    return (
      <div className="container mx-auto px-4 py-20 text-center animate-fade-in">
        <h2 className="font-heading text-3xl font-medium text-foreground mb-4">Thank You! 🌸</h2>
        <p className="font-body text-muted-foreground mb-8">Your order has been placed successfully.</p>
        <Button variant="luxe" asChild>
          <Link to="/shop">Continue Shopping</Link>
        </Button>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center animate-fade-in">
        <h2 className="font-heading text-3xl font-medium text-foreground mb-4">Your Bag is Empty</h2>
        <p className="font-body text-muted-foreground mb-8">Discover our luxurious collection.</p>
        <Button variant="luxe" asChild>
          <Link to="/shop">Shop Now</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 lg:px-8 py-10 lg:py-16">
      <h1 className="font-heading text-3xl lg:text-4xl font-medium text-foreground mb-10">Shopping Bag</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Items */}
        <div className="lg:col-span-2 space-y-6">
          {items.map(({ product, quantity }) => (
            <div key={product.id} className="flex gap-4 pb-6 border-b border-border animate-fade-in">
              <Link to={`/product/${product.id}`}>
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  width={100}
                  height={125}
                  className="w-24 h-28 object-cover rounded-sm bg-secondary/30"
                />
              </Link>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-heading text-lg font-medium text-foreground">{product.name}</h3>
                    <p className="font-body text-xs text-muted-foreground">{product.category}</p>
                  </div>
                  <button onClick={() => removeFromCart(product.id)} className="text-muted-foreground hover:text-foreground">
                    <X size={16} />
                  </button>
                </div>
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center gap-3 border border-border rounded-sm">
                    <button className="p-2 hover:bg-secondary/50 transition-colors" onClick={() => updateQuantity(product.id, quantity - 1)}>
                      <Minus size={14} />
                    </button>
                    <span className="font-body text-sm w-6 text-center">{quantity}</span>
                    <button className="p-2 hover:bg-secondary/50 transition-colors" onClick={() => updateQuantity(product.id, quantity + 1)}>
                      <Plus size={14} />
                    </button>
                  </div>
                  <p className="font-heading text-lg text-accent font-medium">${product.price * quantity}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="bg-secondary/30 rounded-sm p-6 lg:p-8 h-fit">
          <h3 className="font-heading text-xl font-medium text-foreground mb-6">Order Summary</h3>
          <div className="space-y-3 mb-6">
            <div className="flex justify-between font-body text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="text-foreground">${totalPrice}</span>
            </div>
            <div className="flex justify-between font-body text-sm">
              <span className="text-muted-foreground">Shipping</span>
              <span className="text-foreground">Free</span>
            </div>
            <div className="border-t border-border pt-3 flex justify-between">
              <span className="font-heading text-lg font-medium text-foreground">Total</span>
              <span className="font-heading text-lg font-medium text-accent">${totalPrice}</span>
            </div>
          </div>
          <Button
            variant="blush"
            size="lg"
            className="w-full"
            onClick={handleCheckout}
            disabled={checkingOut}
          >
            {checkingOut ? "Processing..." : "Place Order"}
            {!checkingOut && <ArrowRight size={16} />}
          </Button>
          <p className="font-body text-xs text-muted-foreground text-center mt-3">
            Free shipping on all orders
          </p>
        </div>
      </div>
    </div>
  );
};

export default Cart;
