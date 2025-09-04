import Scrollbar from '@/components/Scrollbar';
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableRow
} from '@mui/material';
import React from 'react';
import LoadingTable from '@/features/_global/components/Loading/LoadingTable';
import { TABLE_HEAD_CATEGORY } from '../../constants';
import useGetCategory from '../../hooks/useGetCategory';
import CategoryMoreMenu from '../More-menu/MoreMenu';
import TableHeadCategory from './TableHeadCategory';


const TableCategory = () => {

    const { data, isLoading } = useGetCategory();

    return (
        <Scrollbar>
            <TableContainer sx={{ minWidth: 800 }}>
                <Table>
                    <TableHeadCategory
                        headLabel={TABLE_HEAD_CATEGORY}
                    />
                    <TableBody>

                        {isLoading && <LoadingTable />}

                        {data?.data.map((item) => (
                            <TableRow
                                key={item.id}
                                hover
                                tabIndex={-1}
                            >
                                <TableCell align="left">{item.id}</TableCell>
                                <TableCell align="left">{item.nama}</TableCell>
                                <TableCell align="left">{item._count.produk}</TableCell>

                                <TableCell align="right">
                                    <CategoryMoreMenu item={item} />
                                </TableCell>
                            </TableRow>
                        ))}

                    </TableBody>

                </Table>
            </TableContainer>
        </Scrollbar>
    )
}

export default TableCategory
