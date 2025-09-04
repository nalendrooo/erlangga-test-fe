export interface ICategoryResponse {
    data: Kategori[];
}

export interface Kategori {
    id: number;
    nama: string;
    _count: {
        produk: number;
    };
}