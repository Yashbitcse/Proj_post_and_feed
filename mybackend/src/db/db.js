const mongoose=require('mongoose')
async function connectDB(){
await mongoose.connect(process.env.mongourl)
console.log("connected")
}
module.exports=connectDB