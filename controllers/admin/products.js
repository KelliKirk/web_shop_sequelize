const Product = require('../../models/product')

class adminController {
    async addProduct(req, res) {
        const product = await Product.create({
            title: req.body.title,
            price: req.body.price,
            imageUrl: req.body.imageUrl,
            description: req.body.description,
            userId: req.user.id
        })
        res.status(201).json({ message: 'Product is added', productId: product.id })
    }

    async getAllProducts(req, res) {
        const products = await Product.findAll()
        res.status(200).json({ products })
    }
     // Get product by id
    async getProductById(req, res) {
        const product = await Product.findByPk(req.params.id)
        res.status(200).json({ product })
    }
      // Update product
    async updateProduct(req, res) {
        if (req.method === 'GET') {
            if (req.query.edit === 'true') {
                const product = await Product.findByPk(req.params.id)
                return res.status(200).json({ product })
            }
            return res.status(403).json({ message: 'Edit not allowed' })
        } else if (req.method === 'POST') {
            const product = await Product.findByPk(req.params.id)
            await product.update({
                title: req.body.title,
                price: req.body.price,
                imageUrl: req.body.imageUrl,
                description: req.body.description
            })
            return res.status(200).json({ message: 'Product updated' })
        }
    }
     // Delete product
    async deleteProduct(req, res) {
        const product = await Product.findByPk(req.params.id)
        await product.destroy()
        res.status(200).json({ message: 'Product deleted' })
    }
}

module.exports = new adminController()