import { actionProductAtom } from '@/core/state/store';
import editFill from '@iconify/icons-eva/edit-fill';
import fileTextFill from '@iconify/icons-eva/file-text-fill';
import moreVerticalFill from '@iconify/icons-eva/more-vertical-fill';
import shoppingBagFill from '@iconify/icons-eva/shopping-bag-fill';
import trash2Outline from '@iconify/icons-eva/trash-2-outline';
import { Icon } from '@iconify/react';
import { IconButton, ListItemIcon, ListItemText, Menu, MenuItem } from '@mui/material';
import { useSetAtom } from 'jotai';
import React, { useRef, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';

const ProductMoreMenu = ({ item }): JSX.Element => {
    const ref = useRef(null);
    const [isOpen, setIsOpen] = useState(false);

    const setActionProduct = useSetAtom(actionProductAtom)

    const handleClick = (type: string) => {
        setActionProduct({
            type: type,
            payload: item
        })

        setIsOpen(false)
    }

    return (
        <>
            <IconButton ref={ref} onClick={() => setIsOpen(true)}>
                <Icon icon={moreVerticalFill} width={20} height={20} />
            </IconButton>

            <Menu
                open={isOpen}
                anchorEl={ref.current}
                onClose={() => setIsOpen(false)}
                PaperProps={{
                    sx: { width: 200, maxWidth: '100%' }
                }}
                anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
                transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            >
                <MenuItem sx={{ color: 'text.secondary' }} component={RouterLink} to={`/products/${item.id}`}>
                    <ListItemIcon>
                        <Icon icon={fileTextFill} width={24} height={24} />
                    </ListItemIcon>
                    <ListItemText primary="Detail" primaryTypographyProps={{ variant: 'body2' }} />
                </MenuItem>

                <MenuItem sx={{ color: 'text.secondary' }} onClick={() => handleClick('delete')}>
                    <ListItemIcon>
                        <Icon icon={trash2Outline} width={24} height={24} />
                    </ListItemIcon>
                    <ListItemText primary="Delete" primaryTypographyProps={{ variant: 'body2' }} />
                </MenuItem>

                <MenuItem sx={{ color: 'text.secondary' }} onClick={() => handleClick('update')}>
                    <ListItemIcon>
                        <Icon icon={editFill} width={24} height={24} />
                    </ListItemIcon>
                    <ListItemText primary="Edit" primaryTypographyProps={{ variant: 'body2' }} />
                </MenuItem>

                <MenuItem sx={{ color: 'text.secondary' }} onClick={() => handleClick('update-stock')}>
                    <ListItemIcon>
                        <Icon icon={shoppingBagFill} width={24} height={24} />
                    </ListItemIcon>
                    <ListItemText primary="Update Stock" primaryTypographyProps={{ variant: 'body2' }} />
                </MenuItem>
            </Menu>
        </>
    );
};

export default ProductMoreMenu;
