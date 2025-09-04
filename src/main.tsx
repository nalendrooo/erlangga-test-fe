import 'simplebar';

import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import ThemeConfig from '@/theme';
import ScrollToTop from '@/components/ScrollToTop';
import Router from '@/routes';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import SnackbarContainer from './layouts/SnackbarContainer';


const App = (): JSX.Element => {

    return (
        <ThemeConfig>
            <SnackbarContainer />
            <ScrollToTop />
            <Router />
        </ThemeConfig>
    );
};

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);

const queryClient = new QueryClient()

root.render(
    <HelmetProvider>
        <QueryClientProvider client={queryClient}>
            <BrowserRouter>
                <App />
            </BrowserRouter>
        </QueryClientProvider>
    </HelmetProvider>
);
