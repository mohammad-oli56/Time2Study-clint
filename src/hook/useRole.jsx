import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../contex/AuthContex';
import axios from 'axios';

const useRole = () => {
    const {userprofile}=useContext(AuthContext)
    const [role,setRole]=useState(null)
    const [isloading,setIsloading]=useState(true)
    useEffect(()=>{
        const fetchuserRole= async()=>{
            const {data} = await axios(`${import.meta.env.VITE_SERVER_URL}/user/role/${userprofile?.email}`)
            setRole(data?.role)
            setIsloading(false)
        }
        fetchuserRole() 
    },[userprofile])
    return [role,isloading]
};

export default useRole;