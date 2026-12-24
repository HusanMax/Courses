const Product = require("../modules/Product")

exports.getProducts = async(req,res) => {
    try {
        const products = await Product.find().populate("seller")
        res.status(200).json(products)
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}


exports.createProduct = async(req,res) => {
    try {
        const product = await Product.findByIdAndUpdate(req.params.id, req.body)
        res.status(201).json({message: "Mahsulot yaratildi!"})
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}
exports.updateProduct = async(req,res) => {
    try {
        const product = await Product.create(req.body)
        res.status(201).json({message: "Mahsulot yaratildi!"})
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}
exports.delateProduct = async(req,res) => {
    try {
        const product = await Product.create(req.body)
        res.status(201).json({message: "Mahsulot yaratildi!"})
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}