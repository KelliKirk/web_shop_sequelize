const { Sequelize } = require('sequelize');
const sequelize = require('../utils/db')

const CartItem = sequelize.define(
  'CartItem',
  {
    id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
    },
    quantity: {
      type: Sequelize.INTEGER,
      allowNull: false,
    }
  },
  {
    tableName: 'cartItems',
  },
);

module.exports = CartItem;