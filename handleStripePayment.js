const asyncHandler=require('express-async-handler')
const axios= require('axios')
const User = require('../models/User')
const { calculateNextBillingDate } = require('../utils/calculateNextBillingDate')
const { ShouldRenewSubscriptionPlan } = require('../utils/ShouldRenewSubscriptionPlan')
const stripe= require("stripe")(process.env.STRIPE_SECRET_KEY)
const Payment= require('../models/Payment')
// handle free subscription

const handleStripePayment=asyncHandler(async(req,res)=>{
    const {amount,subscriptionPlan}=req.body
    const user=req?.user
    console.log(user)
    try{
        // create payment intent
       const paymentIntent= await stripe.paymentIntents.create({
            amount: Number(amount) *100,
            currency:'usd',
            // add some data
            metadata:{
                userId: user?._id?.toString(),
                userEmail:user?.email,
                subscriptionPlan
            }
        })
        // send the response
        res.json({
            clientSecret:paymentIntent?.client_secret,
            paymentId: paymentIntent?.id,
            metadata:paymentIntent?.metadata,
        })
    }
    catch(e){
        console.log(e)
        res.status(5000).json({e:e})
    }
})


const handleFreeSubscription = asyncHandler(async(req,res)=>{
    // get the login user
    const user= req?.user
    console.log('free plan',user)
    // if the account will be renewed or not
    try{
        if (ShouldRenewSubscriptionPlan(user)){
            // update user account
            user.subscriptionPlan='Free'
            user.monthlyRequestCount= 5
            user.apiRequestCount=0
            user.nextBillingDate= calculateNextBillingDate()
            
            // save the user
            await user.save()
            
            const newPayment = await Payment.create({
                user: user?._id,
                subscriptionPlan:'Free',
                amount:0,
                status:'Message',
                reference:Math.random.toString(36).substring(7),
                monthlyRequestCount:0,
                currency:'usd',

            })

            user.payments.push(newPayment._id)
            // send the response
            res.json({
                status:'success',
                message:"subscription plan updated successfully",
                user,
            })
            // create new payment and save it to db

            

    // send response
        }else{
            return res.status(403).json({
                error:'subscription not due'
            })
        }
    }catch(error){
        return res.status(500).json({
              error: error.message || "subscription renewal not due yet"
        })
    }
})

// verify payment
const verifyPayment = asyncHandler(async (req, res) => {
    const { paymentId } = req.params;
    try {
      const paymentIntent = await stripe.paymentIntents.retrieve(paymentId);
      console.log(paymentIntent);
      if (paymentIntent.status === "succeeded") {
        //get the info metada
        const metadata = paymentIntent?.metadata;
        const subscriptionPlan = metadata?.subscriptionPlan;
        const userEmail = metadata?.userEmail;
        const userId = metadata?.userId;
  
        //find the user
        const userFound = await User.findById(userId);
        if (!userFound) {
          return res.status(404).json({
            status: "false",
            message: "User not found",
          });
        }
        //Get the payment details
        const amount = paymentIntent?.amount / 100;
        const currency = paymentIntent?.currency;
        const paymentId = paymentIntent?.id;
  
        //create the payment history
        const newPayment = await Payment.create({
          user: userId,
          email: userEmail,
          subscriptionPlan,
          amount,
          currency,
          status: "success",
          reference: paymentId,
        });
        //Check for the subscription plan
  
        if (subscriptionPlan === "Basic") {
          //update the user
          const updatedUser = await User.findByIdAndUpdate(userId, {
            subscriptionPlan,
            trialPeriod: 0,
            nextBillingDate: calculateNextBillingDate(),
            apiRequestCount: 0,
            monthlyRequestCount: 50,
            subscriptionPlan: "Basic",
            $addToSet: { payments: newPayment?._id },
          });
  
          res.json({
            status: true,
            message: "Payment verified, user updated",
            updatedUser,
          });
        }
        if (subscriptionPlan === "Premium") {
          //update the user
          const updatedUser = await User.findByIdAndUpdate(userId, {
            subscriptionPlan,
            trialPeriod: 0,
            nextBillingDate: calculateNextBillingDate(),
            apiRequestCount: 0,
            monthlyRequestCount: 100,
            subscriptionPlan: "Premium",
            $addToSet: { payments: newPayment?._id },
          });
  
          res.json({
            status: true,
            message: "Payment verified, user updated",
            updatedUser,
          });
        }
      }
    } catch (error) {
      console.log(error);
      res.status(500).json({ error });
    }
  });
  

module.exports= {handleStripePayment,handleFreeSubscription,verifyPayment}