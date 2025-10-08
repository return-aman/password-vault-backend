const mongoose=require("mongoose")

const vaultItemSchema= new mongoose.Schema({
    userId:{type:mongoose.Schema.Types.ObjectId,ref:"user"},
    title:String,
    username:String,
    password:String,
    url:String,
    notes:String,
})

const vaultItem=mongoose.model('VaultItem',vaultItemSchema)
module.exports=vaultItem;