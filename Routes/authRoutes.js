const express=require('express');
const router=express.Router();
const {handleGetAllUSers, handleUserLogin, handleUserSignUp}=require('../Controllers/userController');
router.post('/signup',handleUserSignUp);
router.post('/login',handleUserLogin);
router.get('',handleGetAllUSers);
module.exports=router;