import { Grid } from '@mui/material'
import React from 'react'
import useGetDashboardProduct from '../../hooks/useGetDashboardProduct'
import AppConversionRates from '../Chart/AppConversionRates'

const ContainerChartProduct = () => {
    const { data, isLoading } = useGetDashboardProduct()
    return (
        <Grid item xs={12} md={6} lg={4}>
            <AppConversionRates data={data} isLoading={isLoading} />
        </Grid>
    )
}

export default ContainerChartProduct