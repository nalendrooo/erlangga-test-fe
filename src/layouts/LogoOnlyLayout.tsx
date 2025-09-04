import { Link as RouterLink, Outlet, useNavigate } from 'react-router-dom';
import React from 'react';
import { styled } from '@mui/material/styles';
import Logo from '@/components/Logo';
import useUserData from '@/features/_global/hooks/useUserData';

const HeaderStyle = styled('header')(({ theme }) => ({
    top: 0,
    left: 0,
    lineHeight: 0,
    width: '100%',
    position: 'absolute',
    padding: theme.spacing(3, 3, 0),
    [theme.breakpoints.up('sm')]: {
        padding: theme.spacing(5, 5, 0)
    }
}));

const LogoOnlyLayout = (): JSX.Element => {
    const { decodedToken } = useUserData()
    const navigate = useNavigate()

    if (decodedToken) {
        navigate('/dashboard', { replace: true })
    }
    return (
        <>
            <HeaderStyle>
                <RouterLink to="/">
                    <Logo />
                </RouterLink>
            </HeaderStyle>
            <Outlet />
        </>
    );
};

export default LogoOnlyLayout;
