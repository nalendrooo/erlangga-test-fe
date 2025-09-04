import { Box, Button, Card, CardContent, Chip, Typography } from '@mui/material';
import React from 'react';

import uploadOutline from '@iconify/icons-eva/cloud-upload-outline';
import { Icon } from '@iconify/react';

interface IUploadImage {
    supportFile: string[];
    handleFileChange: (files: FileList | null) => void;
    selectedFile?: {
        size: string;
        name: string;
    }[];
    isMultiple?: boolean;
    handleDeleteSelectedFile: (index?: string | number) => void;
    errorMessage?: string | string[];
    isLoading?: boolean;
    // onClickFileHandler: () => void;
    fileDate?: string;
    disabled?: boolean;
}


const UploadImage = ({
    handleFileChange,
    disabled,
    isMultiple = false,
    selectedFile = [],
    supportFile,
    handleDeleteSelectedFile,
    errorMessage,
    isLoading
}: IUploadImage) => {
    const inputRef = React.useRef<HTMLInputElement>(null);


    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();

        if (e.dataTransfer) {
            handleFileChange(e.dataTransfer.files);
        }
    };

    const handleClickBox = () => {
        if (inputRef.current) {
            inputRef.current.click();
        }
    };

    const getBorderColor = (errorMessage?: string | string[]): string => {
        if (typeof errorMessage === 'string' && errorMessage) {
            return 'red';
        }
        if (Array.isArray(errorMessage) && errorMessage.length > 0) {
            return 'red';
        }
        return 'gray';
    };

    return (
        <Box

        >
            <Card sx={{ minWidth: 275, border: `1px solid ${getBorderColor(errorMessage)}`, borderRadius: '10px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}  >
                <CardContent >
                    <Box display={'flex'} flexDirection={'column'} gap={2} justifyContent={'center'} alignItems={'center'}>
                        <Box
                            onClick={handleClickBox}
                            onDragOver={handleDragOver}
                            onDrop={handleDrop}
                        >

                            <Button
                                disabled={disabled}
                                variant="contained"
                                color="primary"
                                startIcon={<Icon icon={uploadOutline} />}
                            >
                                Upload Image
                            </Button>
                        </Box>

                        {selectedFile?.length > 0 && (
                            <Box display={'flex'} gap={2} flexWrap={'wrap'} justifyContent={'center'}>
                                {selectedFile?.map((file, index) => (
                                    <Chip key={index} label={file.name} onDelete={() => handleDeleteSelectedFile(index)} />
                                ))}
                            </Box>
                        )}
                    </Box>
                </CardContent>
            </Card>

            <input
                ref={inputRef}
                onChange={e => handleFileChange(e.target.files)}
                multiple={isMultiple}
                accept='image/*'
                type="file"
                style={{ display: 'none' }}
            />

            <Box mt={1} mb={2} marginInline={2}>
                {typeof errorMessage === 'string' && errorMessage && (
                    <Typography color="error" sx={{ fontSize: '13px' }}>
                        {errorMessage}
                    </Typography>
                )}

                {Array.isArray(errorMessage) &&
                    errorMessage.length > 0 &&
                    errorMessage.map((item, index) => (
                        <Typography key={index} color="error" sx={{ fontSize: '13px' }}>
                            {item}
                        </Typography>
                    ))}
            </Box>
        </Box>
    )
}

export default UploadImage