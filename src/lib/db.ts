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
    return cached.conn
}

if(!cached.promise){
    cached.promise = mongoose.connect(mongodbUrl).then(c=>connection)
}

try{
    const conn = await cached.promise
}catch(error){
console.log(error)
}
}
export default connectDB