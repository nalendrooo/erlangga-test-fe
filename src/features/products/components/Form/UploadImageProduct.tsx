import React, { useEffect } from 'react'
import UploadImage from './UploadImage'

interface IFileNameList {
    size: string;
    name: string;
}
interface IUploadImage {
    setFileRawList: React.Dispatch<React.SetStateAction<Blob[]>>
}

const UploadImageProduct = ({
    setFileRawList
}: IUploadImage) => {
    
    const [errorMessage, setErrorMessage] = React.useState<string[]>([]);
    const [fileList, setFileList] = React.useState<IFileNameList[]>([]);

    const supportFile = ['jpg', 'jpeg', 'png'];

    

    const handleFileChange = (files: FileList | null) => {
        
        if (!files?.length) {
            return;
        }

        // if (fileList.length > 0) {
        //     return;
        // }

        const newErrorMessage: string[] = [];

        Array.from(files).forEach((file: File) => {
            const fileExtension = file.name.split('.').pop()?.toLowerCase();

            if (file?.size > 3000000) {
                newErrorMessage.push(`File ${file.name} melebihi batas maksimum 3 MB`);
            } else if (
                !supportFile.some(
                    supported => supported.toLowerCase() === fileExtension
                )
            ) {
                newErrorMessage.push(`File ${file.name} tipe file tidak diizinkan`);
            } else {
                setFileList(prevFileList => [
                    ...prevFileList,
                    {
                        size: file.size.toString(),
                        name: file.name
                    }
                ]);
                setFileRawList(prev => [...prev, file]);
            }
        });

        setErrorMessage(prevErrorMessage => [
            ...prevErrorMessage,
            ...newErrorMessage
        ]);
    };
    const handleDeleteSelectedFile = (index?: string | number) => {
        setFileList(prev => prev.filter((_, i) => i !== index));
        setFileRawList(prev => prev.filter((_, i) => i !== index));
    };
    return (
        <UploadImage
            handleFileChange={handleFileChange}
            isMultiple={true}
            supportFile={supportFile}
            selectedFile={fileList}
            handleDeleteSelectedFile={handleDeleteSelectedFile}
            errorMessage={errorMessage}
            disabled={fileList.length === 3}
        />
    )
}

export default UploadImageProduct