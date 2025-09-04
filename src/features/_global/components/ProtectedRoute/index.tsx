import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useUserData from '../../hooks/useUserData';

const ProtectedRoute = ({ children }) => {
    const navigate = useNavigate();

    const { decodedToken } = useUserData()

    let isAuthenticated = true

    const [isCheck, setIsCheck] = React.useState(false)

    setTimeout(() => {
        isAuthenticated = decodedToken;
        setIsCheck(true)
    }, 2000);

    useEffect(() => {
        if (!isCheck) return
        if (!isAuthenticated) {
            navigate('/login', { replace: true });
            setIsCheck(false)
            console.log(isAuthenticated, isCheck)
        }

    }, [isAuthenticated, navigate, isCheck]);


    return isAuthenticated ? children : null;
};

export default ProtectedRoute;
