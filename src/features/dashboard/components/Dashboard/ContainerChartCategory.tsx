import { Grid } from '@mui/material'
import React from 'react'
import AppCurrentVisits from '../Chart/AppCurrentVisits'
import useGetDashboardCategory from '../../hooks/useGetDashboardCategory'

const ContainerChartCategory = () => {
    const { data, isLoading } = useGetDashboardCategory()
    return (
        <Grid item xs={12} md={6} lg={4}>
            <AppCurrentVisits data={data} isLoading={isLoading} />
        </Grid>
    )
}

export default ContainerChartCategory