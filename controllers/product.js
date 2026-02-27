const Product = require('../models/product')

class productController {
    async getAllProducts(req, res) {
        const products = await Product.findAll()
        console.log(products)
        res.status(201).json({ products: products })
    }
    
    // Get product by id
    async getProductById(req, res) {
        const product = await Product.findByPk(req.params.id)
        res.status(200).json({ product })
    }
}

module.exports = new productController()