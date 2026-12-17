'use client';

import { useState } from 'react';
import { MenuItem } from '@/app/data/menu';
import { useCart } from '@/context/CartContext';

interface TombolProps {
    item: MenuItem;
}

export default function TombolTambahKeranjang({ item }: TombolProps) {
    const { tambahKeKeranjang } = useCart();
    const [berhasil, setBerhasil] = useState(false);

    const handleKlik = () => {
        tambahKeKeranjang(item);
        setBerhasil(true);
        setTimeout(() => setBerhasil(false), 1500);
    };

    return (
        <button
            onClick={handleKlik}
            className={`w-full font-bold py-3.5 px-6 rounded-xl text-center transition-all shadow-sm cursor-pointer ${berhasil
                ? 'bg-green-600 text-white'
                : 'bg-blue-500 hover:bg-blue-600 text-white'
                }`}
        >
            {berhasil ? '✓ Berhasil Ditambahkan ke Keranjang' : '+ Tambah ke Keranjang'}
        </button>
    );
}
