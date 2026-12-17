'use client';

import Link from 'next/link';
import { MenuItem } from '@/app/data/menu';
import { useCart } from '@/context/CartContext';

interface MenuCardProps {
    item: MenuItem;
}

export default function MenuCard({ item }: MenuCardProps) {
    const { tambahKeKeranjang } = useCart();

    const formatRupiah = (angka: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(angka);
    };

    return (
        <div className="group bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden hover:shadow-md transition-all flex flex-col">
            {/* Bagian Gambar & Info */}
            <Link href={`/menu/${item.id}`} className="flex-grow flex flex-col">
                <div className="relative h-48 w-full bg-gray-200 dark:bg-gray-800 overflow-hidden">
                    <img
                        src={item.gambar}
                        alt={item.nama}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-3 left-3 bg-green-500 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                        {item.kategori}
                    </span>
                </div>

                <div className="p-5 pb-3 flex flex-col flex-grow">
                    <div className="flex justify-between items-start gap-2 mb-2">
                        <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 group-hover:text-green-500 transition-colors">
                            {item.nama}
                        </h3>
                        <span className="text-green-600 dark:text-green-400 font-bold whitespace-nowrap">
                            {formatRupiah(item.harga)}
                        </span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2 flex-grow">
                        {item.deskripsi}
                    </p>
                </div>
            </Link>

            {/* Tombol Detail & Keranjang */}
            <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-2">
                <Link
                    href={`/menu/${item.id}`}
                    className="text-xs font-semibold text-gray-500 dark:text-gray-400 hover:text-green-500"
                >
                    Detail &rarr;
                </Link>
                <button
                    onClick={() => tambahKeKeranjang(item)}
                    className="bg-green-50 dark:bg-green-500/15 hover:bg-green-500 dark:hover:bg-green-500 text-green-600 dark:text-green-400 hover:text-white dark:hover:text-white text-xs font-bold px-3.5 py-2 rounded-lg transition-colors cursor-pointer"
                >
                    + Keranjang
                </button>
            </div>
        </div>
    );
}
