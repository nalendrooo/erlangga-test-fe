import DashboardLayout from '@/layouts/dashboard';
import NotFound from '@/pages/Page404';
import React, { ReactElement } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Login from './features/auth/views/Login';
import Register from './features/auth/views/Register';
import Category from './features/category/views/Category';
import Preview from './features/dashboard/components/PDF/Preview';
import DashboardApp from './features/dashboard/views/Dashboard';
import DetailProduct from './features/products/views/DetailProduct';
import Products from './features/products/views/Products';
import LogoOnlyLayout from './layouts/LogoOnlyLayout';

export const Router = (): ReactElement => {

    return (
        <Routes>
            <Route path="/" element={<DashboardLayout />}>
                <Route path="" element={<Navigate to="/dashboard" replace />} />
                <Route path="*" element={<Navigate to="/404" />} />
                <Route path="dashboard" element={<DashboardApp />} />
                <Route path="products" element={<Products />} />
                <Route path="category" element={<Category />} />
                <Route path="products/:id" element={<DetailProduct />} />
                <Route path="404" element={<NotFound />} />
                <Route path="pdf" element={<Preview />} />
            </Route>
            <Route path="/" element={<LogoOnlyLayout />}>
                <Route path="register" element={<Register />} />
                <Route path="login" element={<Login />} />
            </Route>
        </Routes>
    );
};


export default Router;
