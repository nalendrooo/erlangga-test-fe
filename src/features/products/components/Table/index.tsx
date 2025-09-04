import Label from '@/components/Label';
import Scrollbar from '@/components/Scrollbar';
import { formatDateToIndonesian } from '@/core/libs/helpers/date';
import LoadingTable from '@/features/_global/components/Loading/LoadingTable';
import {
    List,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableRow
} from '@mui/material';
import React from 'react';
import { TABLE_HEAD_PRODUCT } from '../../constants';
import useGetProducts from '../../hooks/useGetProducts';
import ProductMoreMenu from '../More-menu/MoreMenu';
import TableHeadProducts from './TableHeadProducts';


const TableProducts = () => {

    const { data, isLoading } = useGetProducts();
    return (
        <Scrollbar>
            <TableContainer sx={{ minWidth: 800 }}>
                <Table>
                    <TableHeadProducts
                        headLabel={TABLE_HEAD_PRODUCT}
                    />
                    <TableBody>

                        {isLoading && <LoadingTable />}

                        {data?.data.map((item) => (
                            <TableRow
                                key={item.id}
                                hover
                                tabIndex={-1}
                            >
                                <TableCell align="left">{item.kode}</TableCell>
                                <TableCell align="left">{item.nama}</TableCell>
                                <TableCell align="left">{item.kategori.nama}</TableCell>
                                <TableCell align="left">{formatDateToIndonesian(new Date(item.createdAt))}</TableCell>
                                <TableCell align="left">
                                    <Label
                                        variant="ghost"
                                        color={item.stok?.jumlah < 10 ? 'error' : 'success'}
                                    >
                                        <List>{item.stok?.jumlah}</List>
                                    </Label>
                                </TableCell>

                                <TableCell align="right">
                                    <ProductMoreMenu item={item} />
                                </TableCell>
                            </TableRow>
                        ))}

                        {/* {emptyRows > 0 && (
                            <TableRow style={{ height: 53 * emptyRows }}>
                                <TableCell colSpan={6} />
                            </TableRow>
                        )} */}
                    </TableBody>
                    {/* {isUserNotFound && (
                        <TableBody>
                            <TableRow>
                                <TableCell align="center" colSpan={6} sx={{ py: 3 }}>
                                    <SearchNotFound searchQuery={filterName} />
                                </TableCell>
                            </TableRow>
                        </TableBody>
                    )} */}
                </Table>
            </TableContainer>
        </Scrollbar>
    )
}

export default TableProducts
