import { useState } from 'react'
import Profiling from './Profiling'

const VerifiedProfiling = () => {
    const [user, setUser] = useState({});
    
    const handleUserData = (user) => {
        setUser(user);
    }

    return (
        <>
         <Profiling type="verified" removeCreateButton={true}/>
        </>
    )
}

export default VerifiedProfiling