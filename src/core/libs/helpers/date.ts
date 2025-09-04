export const formatDateToIndonesian = (date: Date): string => {
    const options: Intl.DateTimeFormatOptions = {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    };

    // Use 'id-ID' locale for Indonesian language
    return date.toLocaleDateString('id-ID', options);
};