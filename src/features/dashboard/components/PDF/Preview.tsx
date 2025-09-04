import React from 'react'
import Pdf from './Pdf'
import { formatDateToIndonesian } from '@/core/libs/helpers/date'
import useGetProducts from '@/features/products/hooks/useGetProducts'

const Preview = () => {
    const dateNow = formatDateToIndonesian(new Date())

    const { data } = useGetProducts()
    return (
        <div style={{
            width: '215mm',
            height: '330mm',
            padding: '70px',
            margin: '0 auto',
            border: '1px solid black'
        }}>
            <Pdf date={dateNow} products={data?.data} />
        </div>
    )
}

export default Preview