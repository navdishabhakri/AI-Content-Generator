const express= require('express')

const isAuthenticated= require("../middlewares/isAuthenticated")
const { openAIController } = require('../controllers/OpenAIController')
const checkApiRequestLimit = require('../middlewares/checkApiRequestLimit')
const openAIRouter = express.Router()

openAIRouter.post('/generate',isAuthenticated,checkApiRequestLimit, openAIController)


module.exports=openAIRouter
