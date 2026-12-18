const express=require("express")
const multer=require('multer')
const postModel=require('./models/post.models')
const uploadFile=require('./services/storage.services')
const cors=require('cors')
const app=express()
app.use(cors())
const upload=multer({storage:multer.memoryStorage()})
app.post('/create-post',upload.single('image'),async(req,res)=>{
const result=await uploadFile(req.file.buffer)
const post=postModel.create({
    image:result.url,
    caption:req.body.caption
})
return res.status(201).json({
    message:"post created"
})
})
app.get('/posts',async(req,res)=>{
    const posts=await postModel.find()
    return res.status(200).json({
        message:"posts fetched successsfully",
        posts
    })
})
module.exports=app