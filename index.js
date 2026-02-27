const express = require('express')
const bodyParser = require('body-parser')

const app = express()

app.use(bodyParser.json())
app.use(bodyParser.urlencoded ({extended: true}))

const sequelize = require('./utils/db')
const models = require('./models/index')

sequelize.authenticate()
.then(() => {
    console.log('Connection has been established successfully')
} )
.catch( (error) => {
    console.error('Unable to connect to database', error)
} ) 

sequelize.models = models

app.use((req, res, next) => {
    models.User.findByPk(1)
    .then(user => {
        req.user = user
        next()
    } )
    .catch(err => console.log(err))
} )

const productAdminRoutes = require('./routes/admin/products')
app.use('/admin', productAdminRoutes)

const productRoutes = require('./routes/products')
app.use(productRoutes)

sequelize
.sync()
// Create dummy user
.then( () => {
    return models.User.findByPk(1)
} )
.then(user => {
  if(!user){
    return models.User.create({name: 'user', email: 'user@local.com',} )
  } 
  return user
} )
.then((user) => {
    console.log(user)
    app.listen(3002)
} )
.catch( (error => {
    console.log(error)
} ))

app.get('/', (req, res) => {
    res.json({message: 'web shop app'} )
} )

