const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        description: { type: String },
        category: {
        type: String,
        enum: ["Skincare", "Hair & Body", "Sets & Collections"],
        required: true,
        },
        price: { type: Number, required: true },
        image: { type: String },
        stock: { type: Number, required: true, default: 0 },
        stockStatus: {
        type: String,
        enum: ["In Stock", "Out of Stock"],
        default: "In Stock",
        },
        targets: { type: [String], default: [] }, // Skin concerns targeted
        keyIngredients: { type: [String], default: [] }, // Key ingredients
        format: { type: String }, // Product format (Serum, Toner, etc.)
    },
    { timestamps: true }
);

module.exports = mongoose.model("Product", ProductSchema);
