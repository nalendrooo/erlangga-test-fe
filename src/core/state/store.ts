import { atom } from "jotai";

export const actionCategoryAtom = atom({
    type: 'Edit',
    payload: {
        id: '',
        nama: ''
    }
})

export const openModalCategoryAtom = atom(false)

export const snackbarAtom = atom({
    open: false,
    message: '',
    severity: 'success'
})

export const initialActionProductAtom = {
    id: '',
    nama: '',
    kode: '',
    kategori: {
        id: '',
        nama: ''
    },
    stok: {
        jumlah: 0
    }
}
export const actionProductAtom = atom({
    type: '',
    payload: initialActionProductAtom
})