import { formatDateToIndonesian } from '@/core/libs/helpers/date';
import useGetProducts from '@/features/products/hooks/useGetProducts';
import { Button } from '@mui/material';
import React from 'react';
import { testDownload } from './Config';

const DownloadPdf = () => {
    const [isLoading, setIsLoading] = React.useState(false)
    const dateNow = formatDateToIndonesian(new Date())

    const { data } = useGetProducts()

    const handleDownloadPdf = async () => {
        setIsLoading(true)
        await testDownload({
            date: dateNow,
            products: data?.data
        })
        setIsLoading(false)
    }
    return (
        <>
            <Button
                variant='contained'
                color='error'
                onClick={handleDownloadPdf}>
                {isLoading ? 'Loading...' : 'Download Pdf'}
            </Button>
        </>
    )
}

export default DownloadPdf