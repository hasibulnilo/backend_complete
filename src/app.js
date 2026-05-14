import express from "express";
import cors from 'cors';
import morgan from 'morgan';
import userRoutes from "./routes/user.routes.js";
import productRoutes from "./routes/product.routes.js";
import authMiddleware from "./jwt/auth.middleware.js";


const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

app.use('/api/users', userRoutes);

app.use(authMiddleware);
app.use('/api/products', productRoutes);

export default app;