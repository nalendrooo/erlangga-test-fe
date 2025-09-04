import { Grid } from '@mui/material'
import React from 'react'
import AppWeeklySales from '../Chart/AppWeeklySales'
import AppNewUsers from '../Chart/AppNewUsers'
import AppItemOrders from '../Chart/AppItemOrders'
import useGetDashboard from '../../hooks/useGetDashboard'

const CountingDashboard = () => {
    const { data } = useGetDashboard()
    return (
        <>
            <Grid item xs={12} sm={6} md={3}>
                <AppWeeklySales count={data?.data?.users} />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
                <AppNewUsers count={data?.data?.categories} />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
                <AppItemOrders count={data?.data?.products} />
            </Grid>
        </>
    )
}

export default CountingDashboard