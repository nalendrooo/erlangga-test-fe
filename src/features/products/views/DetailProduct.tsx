import Page from '@/components/Page';
// import { BlogPostCard } from '@/components/_dashboard/blog';
import { Box, Container, Grid, Stack, Table, TableBody, TableCell, TableRow, Typography } from '@mui/material';
import React from 'react';
import useGetDetailProducts from '../hooks/useGetDetailProduct';
import BlogPostCard from '../components/Detail/BlogPostCard';
import ModalUpdateImage from '../components/Modal/ModalUpdateImage';

const SORT_OPTIONS = [
    { value: 'latest', label: 'Latest' },
    { value: 'popular', label: 'Popular' },
    { value: 'oldest', label: 'Oldest' }
];

// ----------------------------------------------------------------------

const DetailProduct = (): JSX.Element => {

    const { data, isLoading } = useGetDetailProducts()

    // const foto = 
    const [modalUpdate, setModalUpdate] = React.useState({
        open: false,
        id: 0
    })

    return (
        <Page title="Dashboard: Blog | Minimal-UI">
            <Container>
                <Stack direction="row" alignItems="center" justifyContent="space-between" mb={5}>
                    <Typography variant="h4" gutterBottom>
                        Detail / {data?.data.kode}
                    </Typography>
                    <Typography variant="h4" gutterBottom>
                        {data?.data.nama}
                    </Typography>
                    {/* <Button
                        variant="contained"
                        component={RouterLink}
                        to="#"
                        startIcon={<Icon icon={plusFill} />}
                    >
                        New Post
                    </Button> */}
                </Stack>
                {/* 
                <Stack mb={5} direction="row" alignItems="center" justifyContent="space-between">
                    <BlogPostsSearch posts={POSTS} />
                    <BlogPostsSort options={SORT_OPTIONS} />
                </Stack> */}

                <Grid container spacing={3}>
                    {!isLoading && data?.data.foto.map((item, index) => (
                        <BlogPostCard key={index} index={index} item={item} setModalUpdate={setModalUpdate} />
                    ))}
                </Grid>

                <Box width={'50%'} mt={5}>
                    <Table>
                        <TableBody>
                            <TableRow>
                                <TableCell>
                                    <Typography fontWeight={600}>Nama</Typography>
                                </TableCell>
                                <TableCell>:</TableCell>
                                <TableCell>
                                    <Typography>{data?.data.nama}</Typography>
                                </TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell>
                                    <Typography fontWeight={600}>Kode</Typography>
                                </TableCell>
                                <TableCell>:</TableCell>
                                <TableCell>
                                    <Typography>{data?.data.kode}</Typography>
                                </TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell>
                                    <Typography fontWeight={600}>Kategori</Typography>
                                </TableCell>
                                <TableCell>:</TableCell>
                                <TableCell>
                                    <Typography>{data?.data.kategori.nama}</Typography>
                                </TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell>
                                    <Typography fontWeight={600}>Stok</Typography>
                                </TableCell>
                                <TableCell>:</TableCell>
                                <TableCell>
                                    <Typography>{data?.data.stok?.jumlah}</Typography>
                                </TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </Box>


            </Container>

            <ModalUpdateImage modalUpdate={modalUpdate} setModalUpdate={setModalUpdate}/>
        </Page>
    );
};

export default DetailProduct;
