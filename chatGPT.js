// registration

import axios from 'axios'

export const contentGenerationAPI= async(userPrompt)=>{
    const response=await axios.post(
        'http://localhost:5000/api/v1/openai/generate',{
            userPrompt,
           
        },{
            withCredentials:true,
        }
    )
    return response.data
}