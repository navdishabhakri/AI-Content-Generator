const asyncHandler= require("express-async-handler")
const User = require("../models/User")
const checkApiRequestLimit=asyncHandler(async(req,res,next)=>{
    if(!req.user){
        return res.status(401).json({
            message: "not authorized"
        })
    }
    const user= await User.findById(req?.user?.id)
    if (!user){return res.status(404).json({
        message: "user not found"
    })}

    let requestLimit= 0
    if(user?.trialActive){
        requestLimit=user?.monthlyRequestCount
    }
    console.log(requestLimit);
    
    if(user?.apiRequestCount>=requestLimit){
        throw new Error("API request limit reached")
    }
    next()
})

module.exports = checkApiRequestLimit
