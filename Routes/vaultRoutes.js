const express= require('express');
const { handleGetVaultItem, handleAddNewVaultItem, handleUpdateVaultItem, handleDeleteVaultItem } = require('../Controllers/vaultController');
const router=express.Router();
const authMiddleware=require('../Middlewares/authMiddleware')
router.get('/',authMiddleware,handleGetVaultItem);
router.post('/',authMiddleware,handleAddNewVaultItem);
router.put('/:id',authMiddleware,handleUpdateVaultItem);
router.delete('/:id',authMiddleware,handleDeleteVaultItem);

module.exports=router;