import mongoose, { Document, Schema } from 'mongoose';

export interface IProduct extends Document {
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  subcategory?: string;
  brand?: string;
  images: string[];
  sizes: string[];
  colors: string[];
  material?: string;
  careInstructions?: string;
  inStock: boolean;
  stockQuantity: number;
  featured: boolean;
  rating: number;
  numReviews: number;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema: Schema<IProduct> = new Schema(
  {
    name: {
      type: String,
      required: [true, 'Please add a product name'],
      trim: true,
      maxlength: [100, 'Name can not be more than 100 characters']
    },
    description: {
      type: String,
      required: [true, 'Please add a description'],
      maxlength: [1000, 'Description can not be more than 1000 characters']
    },
    price: {
      type: Number,
      required: [true, 'Please add a price'],
      min: [0, 'Price must be positive']
    },
    originalPrice: {
      type: Number,
      min: [0, 'Original price must be positive']
    },
    category: {
      type: String,
      required: [true, 'Please add a category'],
      enum: ['dresses', 'tops', 'bottoms', 'shoes', 'accessories', 'outerwear']
    },
    subcategory: {
      type: String,
      trim: true
    },
    brand: {
      type: String,
      trim: true
    },
    images: [{
      type: String,
      required: true
    }],
    sizes: [{
      type: String,
      enum: ['XS', 'S', 'M', 'L', 'XL', 'XXL']
    }],
    colors: [{
      type: String,
      trim: true
    }],
    material: {
      type: String,
      trim: true
    },
    careInstructions: {
      type: String,
      trim: true
    },
    inStock: {
      type: Boolean,
      default: true
    },
    stockQuantity: {
      type: Number,
      required: [true, 'Please add stock quantity'],
      min: [0, 'Stock quantity cannot be negative'],
      default: 0
    },
    featured: {
      type: Boolean,
      default: false
    },
    rating: {
      type: Number,
      min: [1, 'Rating must be at least 1'],
      max: [5, 'Rating must not be more than 5'],
      default: 0
    },
    numReviews: {
      type: Number,
      default: 0
    },
    tags: [{
      type: String,
      trim: true
    }]
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

// Create index for text search
ProductSchema.index({ name: 'text', description: 'text', tags: 'text' });

// Virtual for discount percentage
ProductSchema.virtual('discountPercentage').get(function() {
  if (this.originalPrice && this.originalPrice > this.price) {
    return Math.round(((this.originalPrice - this.price) / this.originalPrice) * 100);
  }
  return 0;
});

export default mongoose.model<IProduct>('Product', ProductSchema);