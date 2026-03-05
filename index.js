const express = require('express')
const bodyParser = require('body-parser')
const app = express()

app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))

const sequelize = require('./utils/db')
const models = require('./models')

// middleware - set dummy user
app.use((req, res, next) => {
    models.User.findByPk(1)
    .then(user => {
        req.user = user
        next()
    })
    .catch(err => console.log(err))
})

// routes
const productAdminRoutes = require('./routes/admin/products')
const productRoutes = require('./routes/products')
const orderRoutes = require('./routes/order');

app.use('/admin', productAdminRoutes)
app.use('/', productRoutes)
app.use('/orders', orderRoutes);

app.get('/', (req, res) => {
    res.json({ message: 'web shop app' })
})

// sync and start
sequelize.sync()
.then(() => models.User.findOrCreate({
    where: { id: 1 },
    defaults: { name: 'user', email: 'user@local.com' }
}))
.then(([user]) => user.getCart().then(cart => cart || user.createCart()))
.then(() => app.listen(3002, () => console.log('Server running on port 3002')))
.catch(err => console.log(err))