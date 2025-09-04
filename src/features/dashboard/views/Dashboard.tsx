import Page from '@/components/Page';
import { Box, Container, Grid, Stack, Typography } from '@mui/material';
import React from 'react';
import ContainerChartCategory from '../components/Dashboard/ContainerChartCategory';
import ContainerChartProduct from '../components/Dashboard/ContainerChartProduct';
import CountingDashboard from '../components/Dashboard/CountingDashboard';
import DownloadPdf from '../components/PDF/DownloadPdf';
import DownloadExcel from '../components/Excel/DownloadExcel';

const DashboardApp = (): JSX.Element => {

    return (
        <Page title="Dashboard">
            <Container maxWidth="xl">
                <Stack direction="row" alignItems="center" justifyContent="space-between" mb={5}>
                    <Typography variant="h4" gutterBottom>
                        Dashboard Overview
                    </Typography>
                    <Box display="flex" gap={2}>
                        <DownloadPdf />
                        <DownloadExcel />

                    </Box>
                </Stack>
                <Grid container spacing={3} gap={10}>
                    <Box justifyContent={'center'} display={'flex'} width={'100%'}>
                        <CountingDashboard />
                    </Box>
                    <Box justifyContent={'space-evenly'} display={'flex'} width={'100%'}>
                        <ContainerChartCategory />

                        <ContainerChartProduct />

                    </Box>
                </Grid>
            </Container>
        </Page>
    );
};

export default DashboardApp;
