const express = require('express');
const router = express.Router();
const orderController = require('../controllers/order');

// Loo tellimus
router.post('/', orderController.createOrder);

// Hangi kasutaja tellimused
router.get('/', orderController.getUserOrders);

// Hangi üks tellimus
router.get('/:id', orderController.getOrderById);

module.exports = router;