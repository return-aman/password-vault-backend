const mongoose=require('mongoose')
const connectToDb=()=>{
    try{
        mongoose.connect(process.env.MONGO_URL).then(()=>{
            console.log("Connected to database")
        })
    }catch(err){
        console.log("Error connecting to database")
    }
}

module.exports=connectToDb;