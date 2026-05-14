import Product from "../models/product.js";

const createProduct = async (req, res) => {
    try {
        const { title, desc, price } = req.body;
        if (!title || !desc || !price) {
            return res.status(400).json({ message: "Please provide title, description and price" });
        }
        const product = await Product.create({ title, desc, price });
        res.status(201).json({ product });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const getProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.status(200).json({ products });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export { createProduct, getProducts };