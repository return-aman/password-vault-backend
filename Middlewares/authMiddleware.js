const jwt=require('jsonwebtoken')

const authMiddleware=(req,res,next)=>{
    const token=req.cookies.token
    if(!token) return res.status(401).json({msg:"No token, authorization denied"})

    const decodedUser=jwt.verify(token,process.env.JWT_SECRET);
    req.user=decodedUser.id
    next();
}

module.exports=authMiddleware;