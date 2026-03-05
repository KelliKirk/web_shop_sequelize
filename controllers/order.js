const { Order, OrderItem, Product, User } = require('../models');

// Loo tellimus ostukorvist
const createOrder = async (req, res) => {
  try {
    const userId = req.user.id; 
    const { cartItems } = req.body; // [{ product_id, quantity }, ...]
    
    if (!cartItems || cartItems.length === 0) {
      return res.status(400).json({ error: 'Ostukorv on tühi' });
    }
    
    // Arvuta kogusumma
    let totalPrice = 0;
    const orderItemsData = [];
    
    for (const item of cartItems) {
      const product = await Product.findByPk(item.product_id);
      
      if (!product) {
        return res.status(404).json({ error: `Toodet ${item.product_id} ei leitud` });
      }
      
      const itemPrice = parseFloat(product.price) * item.quantity;
      totalPrice += itemPrice;
      
      orderItemsData.push({
        product_id: product.id,
        quantity: item.quantity,
        price: product.price
      });
    }
    
    // Loo tellimus
    const order = await Order.create({
      user_id: userId,
      total_price: totalPrice,
      status: 'pending'
    });
    
    // Loo tellimuse read
    for (const itemData of orderItemsData) {
      await OrderItem.create({
        order_id: order.id,
        ...itemData
      });
    }
    
    // Lae tellimus koos toodetega
    const fullOrder = await Order.findByPk(order.id, {
      include: [{
        model: OrderItem,
        as: 'items',
        include: [{
          model: Product,
          as: 'product'
        }]
      }]
    });
    
    return res.status(201).json({
      message: 'Tellimus edukalt loodud',
      order: fullOrder
    });
    
  } catch (error) {
    console.error('Create order error:', error);
    return res.status(500).json({ error: error.message });
  }
};

// Hangi kasutaja tellimused
const getUserOrders = async (req, res) => {
  try {
    const userId = req.user.id; // Dummy user
    
    const orders = await Order.findAll({
      where: { user_id: userId },
      include: [{
        model: OrderItem,
        as: 'items',
        include: [{
          model: Product,
          as: 'product'
        }]
      }],
      order: [['created_at', 'DESC']]
    });
    
    return res.status(200).json({ orders });
    
  } catch (error) {
    console.error('Get orders error:', error);
    return res.status(500).json({ error: error.message });
  }
};

// Hangi üks tellimus
const getOrderById = async (req, res) => {
  try {
    const userId = req.user.id; // Dummy user
    const orderId = req.params.id;
    
    const order = await Order.findOne({
      where: { 
        id: orderId,
        user_id: userId 
      },
      include: [{
        model: OrderItem,
        as: 'items',
        include: [{
          model: Product,
          as: 'product'
        }]
      }]
    });
    
    if (!order) {
      return res.status(404).json({ error: 'Tellimust ei leitud' });
    }
    
    return res.status(200).json({ order });
    
  } catch (error) {
    console.error('Get order error:', error);
    return res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createOrder,
  getUserOrders,
  getOrderById
};