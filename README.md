# 🛒 ShopEase - Full Stack E-Commerce Application

A complete full-stack e-commerce web application built with React, Node.js, Express, and MongoDB.

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6, Context API, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT (JSON Web Tokens) + bcryptjs |
| Styling | Custom CSS (no framework) |

## ✨ Features

### User Features
- 🏠 Product catalog with search & category filter
- 🔍 Product detail page with reviews & ratings
- 🛒 Shopping cart (add, remove, update qty)
- 🔐 User registration & login
- 📦 Multi-step checkout (Shipping → Payment → Review)
- 📋 Order history & real-time order tracking
- ⭐ Product reviews & ratings

### Admin Features
- 📊 Dashboard with revenue stats & order overview
- 📦 Full product CRUD (Create, Read, Update, Delete)
- 🛍️ Order management with status updates
- 👥 User management

## 📁 Project Structure

```
E-commerce/
├── backend/
│   ├── config/db.js          # MongoDB connection
│   ├── middleware/auth.js     # JWT + role middleware
│   ├── models/
│   │   ├── User.js           # User model (admin/user roles)
│   │   ├── Product.js        # Product model with reviews
│   │   └── Order.js          # Order model with tracking
│   ├── routes/
│   │   ├── auth.js           # Register, Login, Profile
│   │   ├── products.js       # Product CRUD + Reviews
│   │   └── orders.js         # Order management
│   ├── seed.js               # Sample data seeder
│   ├── server.js             # Express app entry
│   └── .env                  # Environment variables
└── frontend/
    └── src/
        ├── context/
        │   ├── AuthContext.js # Global auth state
        │   └── CartContext.js # Global cart state
        ├── components/
        │   ├── Navbar.js
        │   ├── Common.js      # Spinner, Alert, Stars, Footer
        │   └── ProtectedRoute.js
        ├── pages/
        │   ├── Home.js
        │   ├── ProductDetail.js
        │   ├── Login.js / Register.js
        │   ├── Cart.js
        │   ├── Checkout.js    # Shipping + Payment steps
        │   ├── PlaceOrder.js
        │   ├── OrderDetail.js # Order tracking
        │   ├── MyOrders.js
        │   └── admin/
        │       ├── Dashboard.js
        │       ├── Products.js
        │       ├── Orders.js
        │       └── Users.js
        ├── api.js             # Axios API calls
        └── App.js             # Routes
```

## ⚙️ Setup & Installation

### Prerequisites
- Node.js v16+
- MongoDB (local or MongoDB Atlas)

### 1. Clone & Install
```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Configure Environment
Edit `backend/.env`:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_super_secret_key
```

### 3. Seed Sample Data
```bash
cd backend
node seed.js
```

### 4. Run the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 🔑 Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@example.com | admin123 |
| User | john@example.com | user123 |

## 🌐 API Endpoints

### Auth
| Method | Endpoint | Access |
|--------|----------|--------|
| POST | /api/auth/register | Public |
| POST | /api/auth/login | Public |
| GET | /api/auth/profile | User |
| GET | /api/auth/users | Admin |

### Products
| Method | Endpoint | Access |
|--------|----------|--------|
| GET | /api/products | Public |
| GET | /api/products/:id | Public |
| POST | /api/products | Admin |
| PUT | /api/products/:id | Admin |
| DELETE | /api/products/:id | Admin |
| POST | /api/products/:id/reviews | User |

### Orders
| Method | Endpoint | Access |
|--------|----------|--------|
| POST | /api/orders | User |
| GET | /api/orders/myorders | User |
| GET | /api/orders | Admin |
| GET | /api/orders/:id | User/Admin |
| PUT | /api/orders/:id/pay | User |
| PUT | /api/orders/:id/status | Admin |
