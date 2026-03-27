# Velour Bloom Boutique - Backend API

A comprehensive e-commerce backend API built with Node.js, Express, TypeScript, and MongoDB for the Velour Bloom Boutique frontend application.

## Features

- 🔐 **Authentication & Authorization** - JWT-based user authentication with role-based access control
- 🛍️ **Product Management** - Full CRUD operations for products with categories, inventory, and search
- 🛒 **Shopping Cart** - Persistent cart functionality with item management
- ❤️ **Wishlist** - User wishlists for saving favorite products
- 📦 **Order Management** - Complete order lifecycle from creation to delivery
- 🔒 **Security** - Helmet, CORS, rate limiting, and input validation
- 📊 **Data Validation** - Comprehensive input validation with express-validator
- 🗄️ **MongoDB Integration** - Mongoose ODM for data modeling and queries

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: express-validator
- **Security**: Helmet, CORS, bcryptjs
- **Development**: tsx, ESLint

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Installation

1. **Clone the repository and navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Setup:**
   - Copy `.env` file and update the values:
   ```bash
   cp .env .env.local
   ```
   - Update the following variables:
     ```
     NODE_ENV=development
     PORT=5000
     MONGODB_URI=mongodb://localhost:27017/velour-bloom-boutique
     JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
     JWT_EXPIRE=7d
     CLIENT_URL=http://localhost:8080
     ```

4. **Start MongoDB:**
   Make sure MongoDB is running on your system.

5. **Run the development server:**
   ```bash
   npm run dev
   ```

The API will be available at `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user profile
- `PUT /api/auth/profile` - Update user profile
- `PUT /api/auth/change-password` - Change password

### Products
- `GET /api/products` - Get all products (with filtering, sorting, pagination)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)
- `DELETE /api/products/:id` - Delete product (Admin only)
- `GET /api/products/featured` - Get featured products
- `GET /api/products/category/:category` - Get products by category
- `GET /api/products/search?q=query` - Search products

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/:itemId` - Update cart item quantity
- `DELETE /api/cart/:itemId` - Remove item from cart
- `DELETE /api/cart` - Clear cart

### Wishlist
- `GET /api/wishlist` - Get user's wishlist
- `POST /api/wishlist` - Add product to wishlist
- `DELETE /api/wishlist/:productId` - Remove product from wishlist
- `DELETE /api/wishlist` - Clear wishlist

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders/myorders` - Get user's orders
- `GET /api/orders/:id` - Get single order
- `GET /api/orders` - Get all orders (Admin only)
- `PUT /api/orders/:id/pay` - Mark order as paid
- `PUT /api/orders/:id/deliver` - Mark order as delivered (Admin only)
- `PUT /api/orders/:id/status` - Update order status (Admin only)

## Data Models

### User
- name, email, password, role, avatar
- Authentication methods included

### Product
- name, description, price, category, images, sizes, colors
- inventory management, ratings, tags

### Cart
- user reference, items array with product, quantity, size, color, price
- automatic total calculation

### Wishlist
- user reference, items array with product references

### Order
- user, orderItems, shippingAddress, payment info
- order status tracking, delivery management

## Development

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm test` - Run tests
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues

### Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.ts
│   ├── controllers/
│   │   ├── authController.ts
│   │   ├── productController.ts
│   │   ├── cartController.ts
│   │   ├── wishlistController.ts
│   │   └── orderController.ts
│   ├── middleware/
│   │   ├── auth.ts
│   │   └── errorHandler.ts
│   ├── models/
│   │   ├── User.ts
│   │   ├── Product.ts
│   │   ├── Cart.ts
│   │   ├── Wishlist.ts
│   │   └── Order.ts
│   ├── routes/
│   │   ├── auth.ts
│   │   ├── products.ts
│   │   ├── cart.ts
│   │   ├── wishlist.ts
│   │   └── orders.ts
│   └── server.ts
├── .env
├── package.json
├── tsconfig.json
└── README.md
```

## Security Features

- **JWT Authentication** with secure token handling
- **Password Hashing** using bcryptjs
- **Rate Limiting** to prevent abuse
- **CORS** configuration for cross-origin requests
- **Helmet** for security headers
- **Input Validation** with express-validator
- **Error Handling** middleware for consistent error responses

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Run linting: `npm run lint`
6. Submit a pull request

## License

This project is licensed under the ISC License.