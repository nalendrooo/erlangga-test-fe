// Definisikan interface untuk kategori

import { Kategori } from "./category";


// Definisikan interface untuk produk
interface Produk {
    id: number;
    nama: string;
    kode: string;
    createdAt: Date; // Tipe string untuk tanggal ISO 8601, jika Anda ingin menggunakan tipe tanggal, Anda bisa mengubah ini
    kategori: Kategori;
    stok: {
        jumlah: number;
    };
    foto: {
        url: string;
        id: number;
    }[]; // Array dari URL atau nama file foto
}

// Definisikan interface untuk respons data
export interface IProdukResponse {
    data: Produk[];
}
export interface IProdukResponse2 {
    data: Produk
}
