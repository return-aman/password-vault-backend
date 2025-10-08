const express=require('express')
const vaultItem= require('../Models/vaultItem')

const handleGetVaultItem=async(req,res)=>{
    const items=await vaultItem.find({userId:req.user})
    res.json(items)
}

const handleAddNewVaultItem= async(req,res)=>{
    const newItem=new vaultItem({...req.body,userId:req.user})
    await newItem.save();
    res.status(201).json({msg:"New items added",item:newItem})
}

const handleUpdateVaultItem=async(req,res)=>{
    await vaultItem.findByIdAndUpdate(req.params.id,req.body);
    res.json({msg:"Item updated"})
}

const handleDeleteVaultItem=async(req,res)=>{
    await vaultItem.findByIdAndDelete(req.params.id);
    res.json({msg:"Item deleted"})
}

module.exports={handleAddNewVaultItem,handleDeleteVaultItem,handleGetVaultItem,handleUpdateVaultItem}