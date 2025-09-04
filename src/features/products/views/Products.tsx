import Page from '@/components/Page';
import {
    Card,
    Container,
    Stack,
    Typography
} from '@mui/material';
import React from 'react';
import ModalCreateProduct from '../components/Modal/ModalCreateProduct';
import ModalDeleteProduct from '../components/Modal/ModalDeleteProduct';
import ModalUpdateStockProduct from '../components/Modal/ModalUpdateStockProduct';
import TableProducts from '../components/Table';
import ProductListToolbar from '../components/Toolbar/ProductListToolbar';

const Products = (): JSX.Element => {

    return (
        <Page title="Products">
            <Container>
                <Stack direction="row" alignItems="center" justifyContent="space-between" mb={5}>
                    <Typography variant="h4" gutterBottom>
                        Products
                    </Typography>
                    <ModalCreateProduct />
                    <ModalDeleteProduct />
                    <ModalUpdateStockProduct />
                </Stack>
                <Card>
                    <ProductListToolbar />
                    <TableProducts />
                </Card>
            </Container>
        </Page>
    );
};

export default Products;
