const mongoose=require('mongoose')
require("dotenv").config()

const postSchema= new mongoose.Schema({
    Image:String,
    caption:String,
})

async function connectDB(){

    await mongoose.connect(process.env.MONGO_URI)
    console.log("connected to db")
}

module.exports=connectDB
