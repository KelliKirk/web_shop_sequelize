const { Sequelize } = require('sequelize');
const sequelize = require('../utils/db');

const Cart = sequelize.define(
  'Cart',
  {
    id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
    },
  },
  {
    tableName: 'carts',
  },
);

module.exports = Cart;