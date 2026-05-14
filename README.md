# Niloy REST API

A RESTful API built with **Node.js**, **Express**, and **MongoDB** featuring JWT-based authentication and product management.

---

## 🚀 Tech Stack

| Tool | Purpose |
|------|---------|
| Node.js + Express | Server & routing |
| MongoDB + Mongoose | Database & ODM |
| JSON Web Tokens (JWT) | Authentication |
| bcrypt | Password hashing |
| dotenv | Environment variable management |
| morgan | HTTP request logging |
| cors | Cross-Origin Resource Sharing |
| nodemon | Development auto-restart |

---

## 📁 Project Structure

```
niloy/
├── src/
│   ├── config/
│   │   ├── config.js          # Env variable config (loads dotenv)
│   │   └── dbconnect.js       # MongoDB connection
│   ├── constroller/
│   │   ├── user.controller.js  # Register & login logic
│   │   └── product.controller.js # Product CRUD logic
│   ├── jwt/
│   │   ├── generate.token.js  # JWT token generator
│   │   └── auth.middleware.js # JWT auth middleware
│   ├── models/
│   │   ├── user.model.js      # User Mongoose schema
│   │   └── product.js         # Product Mongoose schema
│   ├── routes/
│   │   ├── user.routes.js     # /api/users routes
│   │   └── product.routes.js  # /api/products routes
│   ├── app.js                 # Express app setup
│   └── server.js              # Entry point
├── .env                       # Environment variables
├── package.json
└── README.md
```

---

## ⚙️ Setup & Installation

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd niloy
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory:

```env
PORT=8080
MONGO_URL=mongodb://127.0.0.1:27017/niloy
JWT_SECRET=your_super_secret_key
JWT_EXPIRATION=1d
```

### 4. Start the development server

```bash
npm run dev
```

The server will start at `http://localhost:8080`.

> **Note:** Make sure MongoDB is running locally before starting the server.

---

## 🔐 Authentication

This API uses **Bearer Token** authentication. After logging in, include the token in the `Authorization` header for protected routes:

```
Authorization: Bearer <your_token>
```

---

## 📡 API Endpoints

### 👤 Users (Public)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/users/register` | Register a new user |
| `POST` | `/api/users/login` | Login and get a token |

#### `POST /api/users/register`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "yourpassword"
}
```

**Response `201`:**
```json
{
  "message": "User registered successfully.",
  "user": { ... },
  "token": "<jwt_token>"
}
```

---

#### `POST /api/users/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "yourpassword"
}
```

**Response `200`:**
```json
{
  "message": "User logged in successfully.",
  "user": { ... },
  "token": "<jwt_token>"
}
```

---

### 📦 Products (Protected — requires token)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/products` | Get all products |
| `POST` | `/api/products` | Create a new product |

#### `GET /api/products`

**Headers:**
```
Authorization: Bearer <token>
```

**Response `200`:**
```json
{
  "products": [ ... ]
}
```

---

#### `POST /api/products`

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "title": "Product Name",
  "desc": "Product description",
  "price": 99.99
}
```

**Response `201`:**
```json
{
  "product": { ... }
}
```

---

## 🛡️ Auth Flow

```
POST /api/users/register   →  Public
POST /api/users/login      →  Public
─────── authMiddleware ────────────────
GET  /api/products         →  Protected ✅
POST /api/products         →  Protected ✅
```

---

## 📜 Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start with nodemon (auto-restart on changes) |
| `npm start` | Start with nodemon |

---

## 📝 License

ISC
