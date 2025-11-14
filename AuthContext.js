// create context
import { createContext,useState } from "react"
import { checkUserAuthStatusAPI } from "../apis/user/usersAPI"
import { useQuery } from "@tanstack/react-query"
import { useEffect , useContext} from "react"

// central place to keep authenticated user
// export const 

export const AuthContext= createContext()
export const AuthProvider= ({children})=>{
    const [isAuthenticated,setIsAuthenticated]= useState(false)
    const {isError,isLoading,data,isSuccess}= useQuery({queryFn:checkUserAuthStatusAPI,queryKey:['checkAuth']})
    

    // update authenticated user
    useEffect(()=>{
        if (isSuccess) {
            setIsAuthenticated(data)
        }
    },[data,isSuccess])

    const login= ()=>{
        setIsAuthenticated(true)
    }
    const logout= ()=>{
        setIsAuthenticated(false)
    }

    return (<AuthContext.Provider value={{isAuthenticated,isError,isSuccess,isLoading,login,logout}}> 
        {children}
    </AuthContext.Provider>)
}

// custom hook
export const useAuth= ()=>{ // can destructure isAuthenticated,etc and check if user is logged in
    return useContext(AuthContext)
}
