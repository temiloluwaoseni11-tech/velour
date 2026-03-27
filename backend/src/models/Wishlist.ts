import mongoose, { Document, Schema } from 'mongoose';

export interface IWishlistItem {
  product: mongoose.Types.ObjectId;
  addedAt: Date;
}

export interface IWishlist extends Document {
  user: mongoose.Types.ObjectId;
  items: IWishlistItem[];
  createdAt: Date;
  updatedAt: Date;
}

const WishlistItemSchema = new Schema({
  product: {
    type: Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  addedAt: {
    type: Date,
    default: Date.now
  }
}, { _id: false });

const WishlistSchema: Schema<IWishlist> = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true
    },
    items: [WishlistItemSchema]
  },
  {
    timestamps: true
  }
);

// Ensure no duplicate products in wishlist
WishlistSchema.pre('save', function(next) {
  const productIds = this.items.map(item => item.product.toString());
  const uniqueProductIds = [...new Set(productIds)];

  if (productIds.length !== uniqueProductIds.length) {
    this.items = this.items.filter((item, index) => {
      return productIds.indexOf(item.product.toString()) === index;
    });
  }

  next();
});

export default mongoose.model<IWishlist>('Wishlist', WishlistSchema);