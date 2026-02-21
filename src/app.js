const express=require('express')
const postModel=require('./models/post.model')
const multer=require('multer') // required to get data from form 
const uploadFile=require('./services/storage.service')
const cors=require('cors')


const app=express()
app.use(express.json()) //it only used for raw data or text
app.use(cors()) // it will allow us to access our api from different domain or port
const upload=multer({storage:multer.memoryStorage()}) // middleware we are sending files right now it can read files


app.post('/create-post',upload.single("image"), async(req,res)=>{ //image is the key 
    const data=req.body;
    console.log(data)
    console.log(req.file) // it will give us the file data
    const result=await uploadFile(req.file.buffer,req.file.originalname) // it will give us the url of the image

    const post= await postModel.create({
        image:result.url,
        caption:req.body.caption,
    })
       console.log("After Save:", post);
    return res.status(201).json({
        message:"Post Created Succesfully",
        post
    })


})

app.get('/posts',async(req,res)=>{
    const post=await postModel.find()
    return res.status(200).json({
        message:"All Posts",
        post
    })

})

module.exports=app
