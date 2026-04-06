const express = require("express");
require("dotenv").config();
const {connectDB} = require('./config/mongodb');
const {conncetRedis} = require('./config/redis');
const app = express();
app.set('trust proxy', 1);
app.use(express.json());

conncetRedis(); 
connectDB(); 

app.use('/',require('./routes/url'))

app.listen(3000, () => {
    console.log("Server started on port 3000");
}); 