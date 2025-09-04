import { NavItemConfig } from '@/models';
import fileTextFill from '@iconify/icons-eva/file-text-fill';
import shoppingBagFill from '@iconify/icons-eva/shopping-bag-fill';
import { Icon } from '@iconify/react';
import React from 'react';
import pieChart2Fill from '@iconify/icons-eva/pie-chart-2-fill';

const getIcon = (name) => <Icon icon={name} width={22} height={22} />;

const sidebarConfig: NavItemConfig[] = [
    {
        title: 'dashboard',
        path: '/dashboard',
        icon: getIcon(pieChart2Fill)
    },
    {
        title: 'products',
        path: '/products',
        icon: getIcon(shoppingBagFill)
    },
    {
        title: 'category',
        path: '/category',
        icon: getIcon(fileTextFill)
    },

];

export default sidebarConfig;
