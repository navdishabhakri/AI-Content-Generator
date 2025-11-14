const asyncHandler= require("express-async-handler")
const jwt= require("jsonwebtoken")
const User = require("../models/User")

const isAuthenticated= asyncHandler(async(req,res,next)=>{
   if(req.cookies.token){

    // verify the token
    const decoded= jwt.verify(req.cookies.token,process.env.JWT_SECRET)
    console.log(decoded)
    req.user=await User.findById(decoded?.id).select('-password')
    console.log('navu')
    console.log(req.user)
    return next()
   }else{
    return res.status(401).json({
        message:"not authorized"
    })
   }

})
module.exports = isAuthenticated