'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { MenuItem } from '@/app/data/menu';

export interface CartItem extends MenuItem {
    jumlah: number;
}

interface CartContextType {
    keranjang: CartItem[];
    tambahKeKeranjang: (item: MenuItem) => void;
    kurangiJumlah: (id: string) => void;
    hapusDariKeranjang: (id: string) => void;
    kosongkanKeranjang: () => void;
    totalItem: number;
    totalHarga: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
    const [keranjang, setKeranjang] = useState<CartItem[]>([]);
    const [sudahDimuat, setSudahDimuat] = useState(false);

    // 1. Ambil data dari localStorage saat halaman pertama kali dibuka di browser
    useEffect(() => {
        const dataTersimpan = localStorage.getItem('keranjang_nusantara');
        if (dataTersimpan) {
            try {
                setKeranjang(JSON.parse(dataTersimpan));
            } catch (error) {
                console.error('Gagal membaca data keranjang:', error);
            }
        }
        setSudahDimuat(true);
    }, []);

    // 2. Simpan perubahan keranjang ke localStorage setiap kali isi keranjang berubah
    useEffect(() => {
        if (sudahDimuat) {
            localStorage.setItem('keranjang_nusantara', JSON.stringify(keranjang));
        }
    }, [keranjang, sudahDimuat]);

    const tambahKeKeranjang = (item: MenuItem) => {
        setKeranjang((prev) => {
            const sudahAda = prev.find((i) => i.id === item.id);
            if (sudahAda) {
                return prev.map((i) =>
                    i.id === item.id ? { ...i, jumlah: i.jumlah + 1 } : i
                );
            }
            return [...prev, { ...item, jumlah: 1 }];
        });
    };

    const kurangiJumlah = (id: string) => {
        setKeranjang((prev) =>
            prev
                .map((i) => (i.id === id ? { ...i, jumlah: i.jumlah - 1 } : i))
                .filter((i) => i.jumlah > 0)
        );
    };

    const hapusDariKeranjang = (id: string) => {
        setKeranjang((prev) => prev.filter((i) => i.id !== id));
    };

    const kosongkanKeranjang = () => {
        setKeranjang([]);
    };

    const totalItem = keranjang.reduce((total, item) => total + item.jumlah, 0);
    const totalHarga = keranjang.reduce(
        (total, item) => total + item.harga * item.jumlah,
        0
    );

    return (
        <CartContext.Provider
            value={{
                keranjang,
                tambahKeKeranjang,
                kurangiJumlah,
                hapusDariKeranjang,
                kosongkanKeranjang,
                totalItem,
                totalHarga,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart harus digunakan di dalam CartProvider');
    }
    return context;
}
