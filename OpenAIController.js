const asyncHandler=require('express-async-handler')
const axios= require('axios')
const User = require('../models/User')

const openAIController=asyncHandler(async(req,res)=>{
    console.log(req.user)
    const{prompt} = req.body
    try{
        const response= await axios.post('https://api.openai.com/v1/completions',{
            model:'gpt-3.5-turbo-instruct',
            prompt,
            max_tokens: 5
        },{
            headers:{
                Authorization: `Bearer ${process.env.OPENAI}`,
                'Content-Type':'application/json'
            }
        })
        
    // create the history
    
    const content= response?.data?.choices[0].text?.trim()
    const newContent= await ContentHistory.create({
        user: req?.user?._id,
        content,
    })
    // push the content into the user
    const userFound= await User.findById(req?.user?._id)
    userFound.contentHistory.push(newContent?._id)
    
    // update api request count
    userFound.apiRequestCount+=1
    await userFound.save()

    res.status(200).json(content)

    console.log(response)
    }catch(error){
        throw new Error(error)
    }

})

module.exports= {
    openAIController,
}