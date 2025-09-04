import { jwtDecode } from 'jwt-decode'
import React, { useEffect } from 'react'

const useUserData = () => {
    const [decodedToken, setDecodedToken] = React.useState<any | null>(null);
    const [token, setToken] = React.useState<any | null>(null);
    useEffect(() => {
        const userData = localStorage.getItem('auth')

        if (userData) {
            try {
                setToken(userData)
                const decoded = jwtDecode(userData);
                setDecodedToken(decoded);
            } catch (error) {
                console.error('Invalid token:', error);
            }
        }
    }, []);

    return { decodedToken, token }
}

export default useUserData