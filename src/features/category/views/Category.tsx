import Page from '@/components/Page';
import {
    Card,
    Container,
    Stack,
    Typography
} from '@mui/material';
import React from 'react';
import ModalCreateCategory from '../components/Modal/ModalCreateCategory';
import ModalDeleteCategory from '../components/Modal/ModalDeleteCategory';
import TableCategory from '../components/Table';
import ProductListToolbar from '../components/Toolbar/CategoryListToolbar';

const Category = (): JSX.Element => {

    return (
        <Page title="Category">
            <Container>
                <Stack direction="row" alignItems="center" justifyContent="space-between" mb={5}>
                    <Typography variant="h4" gutterBottom>
                        Category
                    </Typography>

                    <ModalCreateCategory />
                    <ModalDeleteCategory />
                </Stack>
                {/* <Alert severity="success">This is a success Alert.</Alert> */}
                <Card>
                    <ProductListToolbar />
                    <TableCategory />
                </Card>

            </Container>
        </Page>
    );
};

export default Category;
