import { Icon } from '@iconify/react';
import React, { useRef, useState } from 'react';
import editFill from '@iconify/icons-eva/edit-fill';
import { Link as RouterLink } from 'react-router-dom';
import trash2Outline from '@iconify/icons-eva/trash-2-outline';
import moreVerticalFill from '@iconify/icons-eva/more-vertical-fill';
import { Menu, MenuItem, IconButton, ListItemIcon, ListItemText } from '@mui/material';
import { useAtom, useSetAtom } from 'jotai';
import { actionCategoryAtom, openModalCategoryAtom } from '@/core/state/store';

const CategoryMoreMenu = ({ item }): JSX.Element => {
    const ref = useRef(null);
    const [isOpen, setIsOpen] = useState(false);
    const setAction = useSetAtom(actionCategoryAtom)

    const [openModal, setOpenModal] = useAtom(openModalCategoryAtom)

    const onEditClick = () => {
        setOpenModal(true)
        setAction({
            type: 'update',
            payload: {
                id: item.id,
                nama: item.nama
            }
        })
        setIsOpen(false)
    }

    const onDeleteClick = () => {
        setAction({
            type: 'delete',
            payload: {
                id: item.id,
                nama: item.nama
            }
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
                <MenuItem sx={{ color: 'text.secondary' }} onClick={onDeleteClick}>
                    <ListItemIcon>
                        <Icon icon={trash2Outline} width={24} height={24} />
                    </ListItemIcon>
                    <ListItemText primary="Delete" primaryTypographyProps={{ variant: 'body2' }} />
                </MenuItem>

                <MenuItem sx={{ color: 'text.secondary' }} onClick={onEditClick}>
                    <ListItemIcon>
                        <Icon icon={editFill} width={24} height={24} />
                    </ListItemIcon>
                    <ListItemText primary="Edit" primaryTypographyProps={{ variant: 'body2' }} />
                </MenuItem>
            </Menu>
        </>
    );
};

export default CategoryMoreMenu;
