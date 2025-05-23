import React, { useState } from 'react'
import Profiling from './Profiling'

const VerifiedProfiling = () => {
    const [user, setUser] = useState({});
    
    const handleUserData = (user) => {
        setUser(user);
    }

    return (
        <>
         <Profiling type="verified"/>
        </>
    )
}

export default VerifiedProfiling