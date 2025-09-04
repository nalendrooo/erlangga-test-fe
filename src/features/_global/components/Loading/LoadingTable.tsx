import { Box, CircularProgress, TableCell, TableRow } from '@mui/material'
import React from 'react'

const LoadingTable = () => {
    return (
        <TableRow>
            <TableCell>
                <Box padding={2}>
                    <CircularProgress color="success" />
                </Box>
            </TableCell>
        </TableRow>
    )
}

export default LoadingTable
