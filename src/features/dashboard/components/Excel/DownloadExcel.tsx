import { API_ENDPOINTS } from '@/core/config';
import { Button } from '@mui/material'
import React from 'react'

const DownloadExcel = () => {
    const [isLoading, setIsLoading] = React.useState(false)

    const handleDownloadExcel = async () => {
        setIsLoading(true)
        const newWindow = window.open(API_ENDPOINTS.dashboard + '/download-product', '_blank');

        if (newWindow) {
            setTimeout(() => {
                newWindow.close();
            }, 100);

            setIsLoading(false)
        }
        setIsLoading(false)
    };
    return (
        <Button
            variant="contained"
            onClick={handleDownloadExcel}
        >
            {isLoading ? 'Loading...' : 'Download Excel'}
        </Button>
    )
}

export default DownloadExcel