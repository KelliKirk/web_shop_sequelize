const Sequelize = require('sequelize');
const sequelize = require('../utils/db');

const Product = sequelize.define('product', {
    id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true
    },
    name: {
        type: Sequelize.STRING,
        allowNull: false
    },
    price: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false
    }
}, {
    tableName: 'products',
    timestamps: false
});

Product.associate = (models) => {
    Product.hasMany(models.OrderItem, {
        foreignKey: 'product_id',
        as: 'orderItems'
    });
};

module.exports = Product;