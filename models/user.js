const Sequelize = require('sequelize');
const sequelize = require('../utils/db');

const User = sequelize.define('user', {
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
    email: {
        type: Sequelize.STRING,
        allowNull: false
    }
}, {
    tableName: 'user',
    timestamps: false
});

User.associate = (models) => {
    User.hasMany(models.Order, {
        foreignKey: 'user_id',
        as: 'orders'
    });
};

module.exports = User;