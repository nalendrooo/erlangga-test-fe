import { BaseOptionChart } from '@/components/charts';
import { IDashboardProductResponse } from '@/core/model/dashboard';
import { fNumber } from '@/utils/formatNumber';
import { Box, Card, CardHeader } from '@mui/material';
import { merge } from 'lodash';
import React from 'react';
import ReactApexChart from 'react-apexcharts';


const AppConversionRates = ({
    data,
    isLoading
}: {
    data?: IDashboardProductResponse
    isLoading?: boolean
}): JSX.Element => {


    const chartData = !isLoading ? data?.data?.map((item) => item.total) : []
    const chartLabel = !isLoading ? data?.data?.map((item) => item.createdAt) : []

    const total = chartData?.reduce((a: number, b: number) => a + b, 0) || 0

    const CHART_DATA: any = [{ data: chartData }];

    const chartOptions: any = merge(BaseOptionChart(), {
        tooltip: {
            marker: { show: false },
            y: {
                formatter: (seriesName) => fNumber(seriesName),
                title: {
                    formatter: (seriesName) => `#${seriesName}`
                }
            }
        },
        plotOptions: {
            bar: { horizontal: true, barHeight: '28%', borderRadius: 2 }
        },
        xaxis: {
            categories: chartLabel
        }
    });

    return (
        <Card>
            <CardHeader title="Product registered" subheader={`Total: ${total}`} />
            <Box sx={{ mx: 3 }} dir="ltr">
                <ReactApexChart
                    type="bar"
                    series={CHART_DATA}
                    options={chartOptions}
                    height={364}
                />
            </Box>
        </Card>
    );
};

export default AppConversionRates;
