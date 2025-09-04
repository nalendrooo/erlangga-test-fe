import React from 'react';
import { TableRow, TableCell, TableHead, TableSortLabel, Typography } from '@mui/material';
import { HeaderLabel } from '@/models';

interface Props {
    headLabel: HeaderLabel[];
}

const TableHeadCategory = (props: Props): JSX.Element => {
    const { headLabel, } = props;
    return (
        <TableHead>
            <TableRow>
                {headLabel.map((headCell) => (
                    <TableCell
                        key={headCell.id}
                        align={headCell.alignRight ? 'right' : 'left'}
                    >
                        <TableSortLabel hideSortIcon>
                            <Typography fontWeight={600}>{headCell.label}</Typography>
                        </TableSortLabel>
                    </TableCell>
                ))}
            </TableRow>
        </TableHead>
    );
};

export default TableHeadCategory;
