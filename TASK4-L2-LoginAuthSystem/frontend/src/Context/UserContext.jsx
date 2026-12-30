import React, { createContext, useEffect, useState } from 'react'
import { useContext } from 'react'
import { authDataContext } from "./authDataContext";
import axios from 'axios'
export const userDataContext = createContext()
function UserContext({children}) {
     let {serverUrl} = useContext(authDataContext)
     let [userData,setUserData] = useState(null)
     

     const getCurrentUser = async () => {

        try {
            let result = await axios.get(serverUrl + "/api/user/currentuser",{withCredentials:true})
            setUserData(result.data)
        } catch (error) {
            setUserData(null)
            const status = error.response?.status
            const isStaleUser = status === 404 &&
                error.response?.data?.message === "User not found"

            if (status !== 401 && !isStaleUser) {
                console.error(error)
            }
            
        }
        
     }
        useEffect(()=>{
            getCurrentUser()
        },[])

    let value={
        userData,
        setUserData,getCurrentUser
    }
  return (
    <div>
      <userDataContext.Provider value={value}>
        {children}
      </userDataContext.Provider>
    </div>
  )
}

export default UserContext
