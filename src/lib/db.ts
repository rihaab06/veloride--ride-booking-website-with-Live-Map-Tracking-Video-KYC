import mongoose, { connection } from "mongoose"
const mongodbUrl = process.env.MONGODB_URL
if(!mongodbUrl){
    throw new Error("DB url not found")
}
let cached = global.mongooseConn
if(!cached){
    cached = global.mongooseConn = {conn:null,promise:null}
}

const connectDB = async()=>{
if(cached.conn){
    // console.log("cached connection returned")
    return cached.conn
}
if(cached.promise){
    // console.log("Promised connection")
}

if(!cached.promise){
    //  console.log("new connection")
    cached.promise = mongoose.connect(mongodbUrl).then(c=>connection)
}

try{
    const conn = await cached.promise
    // console.log("cached connection returned")
}catch(error){
console.log(error)
}
}
export default connectDB