const express = require("express")
const cron= require("node-cron")
require('dotenv').config()
const cookieParser= require('cookie-parser')
const usersRouter= require("./routes/UsersRouter")
const openAIRouter= require("./routes/openAIRouter")
const stripeRouter= require("./routes/stripeRouter")
const User = require("./models/User")
const { errorHandler } = require("./middlewares/ErrorMiddleware")
const cors = require('cors')

 require("./utils/connectDb")() 

const app= express()
const PORT = process.env.PORT || 5000


// trial plan
cron.schedule('0 0 * * * *',async()=>{
console.log("this task runs every day")
try{
    const today= new Date()
    await User.updateMany({
        trialActive:true,
        trialExpires:{$lt:today}
    },{
        trialActive:false,
        subscriptionPlan:'Free',
        monthlyRequestCount:5,
    })
    
}catch(e){
    console.log(e)
}
    })

// cron for the trial period

// cron for free plan

cron.schedule('0 0 1 * * *',async()=>{
    console.log("this task runs every day")
    try{
        const today= new Date()
        await User.updateMany({
            subscriptionPlan:'Free',
            nextBillingDate:{$lt:today},
        },{
            monthlyRequestCount:0,
        })
        console.log(updatedUser) // ye print ni hora
    }catch(e){
        console.log(e)
    }
    })
    
// cron for basic plan
cron.schedule('0 0 1 * * *',async()=>{
            console.log("this task runs every day")
            try{
                const today= new Date()
                await User.updateMany({
                    subscriptionPlan:'Basic',
                    nextBillingDate:{$lt:today},
                },{
                    monthlyRequestCount:0,
                })
                console.log(updatedUser) // ye print ni hora
            }catch(e){
                console.log(e)
            }
    })

// cron for premium plan
cron.schedule('0 0 1 * * *',async()=>{
                    console.log("this task runs every day")
                    try{
                        const today= new Date()
                        await User.updateMany({
                            subscriptionPlan:'Premium',
                            nextBillingDate:{$lt:today},
                        },{
                            monthlyRequestCount:0,
                        })
                        console.log(updatedUser) // ye print ni hora
                    }catch(e){
                    console.log(e)
                    }
    })

app.use(express.json())
app.use(cookieParser())

const corsOptions= {
    origin:"http://localhost:3000",
    credentials:true,
}

app.use(cors(corsOptions)) 


app.use('/api/v1/users',usersRouter)
app.use('/api/v1/stripe',stripeRouter)
app.use('/api/v1/openai',openAIRouter)
app.use(errorHandler)
app.listen(PORT,console.log(`Server is running on ${PORT}`))
