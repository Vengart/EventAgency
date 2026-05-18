require('dotenv').config()
const express = require('express')
const sequelize = require('./db')
// const models = require('./models/models')
const cors = require('cors')
const fileUpload = require('express-fileupload')
const router = require('./routes/index')
const errorHandler = require('./middleware/ErrorHandlingMiddleware')
const models = require('./models/models')
const path = require('path')

const PORT = process.env.PORT || 7000

const app = express()
app.use(cors())
app.use(express.json())
app.use(express.static(path.resolve(__dirname, 'static')))
app.use(fileUpload({}))

app.get('/', (req,res) => {
    res.status(200).json({message: "cool"})
});

app.use('/api', router)

app.use(errorHandler)

const start = async () => {
    try {
        await sequelize.authenticate()
        await sequelize.sync()
        app.listen(PORT, () => console.log(`Server started on port ${PORT}`))
    } catch (e) {
        console.log(e)
    }
}


start()





// import 'dotenv/config'; 
// import express from 'express'
// import sequelize from './db.js';
// // import mongoose from 'mongoose'
// // import dotenv from 'dotenv'
// import cors from 'cors'
// // import authRoute from './routes/auth.js'
// // import postRoute from './routes/posts.js'
// // import commentRoute from './routes/comments.js'
// // import fileUpload from 'express-fileupload'
// import {router} from './routes/index.js'
// // import ErrorHandlingMiddleware  from '../middleware/ErrorHandlingMiddleware.js'
// const errorHandler = require('./middleware/ErrorHandlingMiddleware')

// const PORT = process.env.PORT||6000
// const app = express()

// app.use('/api', router)
// app.use(express.json())

// const start = async () => {
//     try {
//         await sequelize.authenticate()
//         await sequelize.sync()
//         app.listen(PORT, () => console.log(`Server started on port ${PORT}`))
//     } catch (e) {
//         console.log(e)
//     }
// }

// start()