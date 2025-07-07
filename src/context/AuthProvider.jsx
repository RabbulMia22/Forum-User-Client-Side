import React from 'react'
import { AuthContext } from './AuthContext'

function AuthProvider({ children }) {
    
    const userInformation = {

    }
  return (
    <AuthContext.Provider value={userInformation}>
        {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider