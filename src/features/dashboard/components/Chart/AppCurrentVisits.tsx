import { BaseOptionChart } from '@/components/charts';
import { ICategoryResponse } from '@/core/model/category';
import { fNumber } from '@/utils/formatNumber';
import { Card, CardHeader } from '@mui/material';
import { styled, useTheme } from '@mui/material/styles';
import { merge } from 'lodash';
import React from 'react';
import ReactApexChart from 'react-apexcharts';

const CHART_HEIGHT = 372;
const LEGEND_HEIGHT = 72;

const ChartWrapperStyle = styled('div')(({ theme }) => ({
    height: CHART_HEIGHT,
    marginTop: theme.spacing(5),
    '& .apexcharts-canvas svg': { height: CHART_HEIGHT },
    '& .apexcharts-canvas svg,.apexcharts-canvas foreignObject': {
        overflow: 'visible'
    },
    '& .apexcharts-legend': {
        height: LEGEND_HEIGHT,
        alignContent: 'center',
        position: 'relative !important',
        borderTop: `solid 1px ${theme.palette.divider}`,
        top: `calc(${CHART_HEIGHT - LEGEND_HEIGHT}px) !important`
    }
}));


const AppCurrentVisits = ({
    data,
    isLoading
}: {
    data?: ICategoryResponse
    isLoading?: boolean
}): JSX.Element => {
    const theme = useTheme();

    const chartData = !isLoading ? data?.data?.map((item) => item._count.produk) : [];
    const chartLabel = !isLoading ? data?.data?.map((item) => item.nama) : [];

    const chartOptions: any = merge(BaseOptionChart(), {
        colors: [
            theme.palette.primary.main,
            theme.palette.info.main,
            theme.palette.warning.main,
            theme.palette.error.main
        ],
        labels: chartLabel,
        stroke: { colors: [theme.palette.background.paper] },
        legend: { floating: true, horizontalAlign: 'center' },
        dataLabels: { enabled: true, dropShadow: { enabled: false } },
        tooltip: {
            fillSeriesColor: false,
            y: {
                formatter: (seriesName) => fNumber(seriesName),
                title: {
                    formatter: (seriesName) => `#${seriesName}`
                }
            }
        },
        plotOptions: {
            pie: { donut: { labels: { show: false } } }
        }
    });

    return (
        <Card>
            <CardHeader title="Category on Product" />
            <ChartWrapperStyle dir="ltr">
                <ReactApexChart
                    type="pie"
                    series={chartData}
                    options={chartOptions}
                    height={280}
                />
            </ChartWrapperStyle>
        </Card>
    );
};

export default AppCurrentVisits;
