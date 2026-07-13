const Product = require("../models/Product");

// GET /api/products
const getAllProducts = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        const filter = {};
        if (req.query.gender) filter.gender = req.query.gender;
        if (req.query.category) filter.category = req.query.category;

        const [products, total] = await Promise.all([
            Product.find(filter).skip(skip).limit(limit),
            Product.countDocuments(filter)
        ]);

        res.json({ products, total });
    } catch (error) {
        console.error("Failed to fetch products:", error);
        res.status(500).json({ message: "Server error" });
    }
};


// GET /api/products/:id
const getProductById = async (req, res) => {
    const p = await Product.findById(req.params.id);
    if (!p) return res.status(404).json({ message: "Not Found" });
    res.json(p);
};

// POST, PUT, DELETE with authMiddleware
const createProduct = async (req, res) => {
    const newP = new Product(req.body);
    await newP.save();
    res.status(201).json(newP);
};

const updateProduct = async (req, res) => {
    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
    });
    res.json(updated);
};

const deleteProduct = async (req, res) => {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
};

module.exports = {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
};
