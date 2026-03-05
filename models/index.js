const { Sequelize } = require('sequelize');
const sequelize = require('../utils/db');
const User = require('./user');
const Product = require('./product');
const Cart = require('./cart');
const CartItem = require('./cart-item');
const Order = require('./order');           
const OrderItem = require('./order-items'); 

// User ja Product
User.hasMany(Product);
Product.belongsTo(User, { constraints: true, onDelete: 'CASCADE' });

// User ja Cart
User.hasOne(Cart);
Cart.belongsTo(User);

// Cart ja Product (Many-to-Many)
Cart.belongsToMany(Product, { through: CartItem });
Product.belongsToMany(Cart, { through: CartItem });

// User ja Order (One-to-Many)
User.hasMany(Order, { foreignKey: 'user_id', as: 'orders' });
Order.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// Order ja OrderItem (One-to-Many)
Order.hasMany(OrderItem, { foreignKey: 'order_id', as: 'items' });
OrderItem.belongsTo(Order, { foreignKey: 'order_id', as: 'order' });

// Product ja OrderItem (One-to-Many)
Product.hasMany(OrderItem, { foreignKey: 'product_id', as: 'orderItems' });
OrderItem.belongsTo(Product, { foreignKey: 'product_id', as: 'product' });

module.exports = { 
    User, 
    Product, 
    Cart, 
    CartItem, 
    Order,      
    OrderItem,  
    sequelize 
};