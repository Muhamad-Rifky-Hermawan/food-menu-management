'use client';

import { useState } from 'react';
import { useCart } from '@/context/CartContext';

export default function CartDrawer() {
    const [bukaPanel, setBukaPanel] = useState(false);
    const [checkoutSukses, setCheckoutSukses] = useState(false);

    const {
        keranjang,
        tambahKeKeranjang,
        kurangiJumlah,
        hapusDariKeranjang,
        kosongkanKeranjang,
        totalItem,
        totalHarga,
    } = useCart();

    const formatRupiah = (angka: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(angka);
    };

    const handleCheckout = () => {
        setCheckoutSukses(true);
        kosongkanKeranjang();
        setTimeout(() => {
            setCheckoutSukses(false);
            setBukaPanel(false);
        }, 2500);
    };

    return (
        <>
            {/* Tombol Keranjang Mengambang (Pojok Kanan Bawah) */}
            <button
                onClick={() => setBukaPanel(true)}
                className="fixed bottom-6 right-6 z-40 bg-green-500 hover:bg-green-600 text-white px-5 py-3.5 rounded-full shadow-lg flex items-center gap-3 font-semibold transition-transform hover:scale-105 cursor-pointer"
            >
                <span>🛒 Keranjang</span>
                {totalItem > 0 && (
                    <span className="bg-white dark:bg-gray-900 text-green-600 text-xs font-bold px-2.5 py-0.5 rounded-full">
                        {totalItem}
                    </span>
                )}
            </button>

            {/* Latar Gelap saat Panel Terbuka */}
            {bukaPanel && (
                <div
                    onClick={() => setBukaPanel(false)}
                    className="fixed inset-0 bg-black/40 z-40 transition-opacity"
                />
            )}

            {/* Panel Samping Keranjang */}
            <div
                className={`fixed top-0 right-0 h-full w-full max-w-md dark:bg-gray-900 bg-white z-50 shadow-2xl transform transition-transform duration-300 flex flex-col ${bukaPanel ? 'translate-x-0' : 'translate-x-full'
                    }`}
            >
                {/* Header Panel */}
                <div className="p-5 border-b border-gray-100 flex justify-between items-center">
                    <h2 className="text-lg font-bold dark:text-white text-gray-800">
                        Keranjang Pesanan ({totalItem})
                    </h2>
                    <button
                        onClick={() => setBukaPanel(false)}
                        className="text-gray-400 hover:text-gray-600 font-bold text-xl px-2 cursor-pointer"
                    >
                        &times;
                    </button>
                </div>

                {/* Isi Daftar Pesanan */}
                <div className="flex-1 overflow-y-auto p-5 space-y-4">
                    {checkoutSukses ? (
                        <div className="text-center py-16">
                            <div className="text-4xl mb-3">✅</div>
                            <h3 className="text-lg font-bold text-gray-800">
                                Pesanan Berhasil Dibuat!
                            </h3>
                            <p className="text-sm text-gray-500 mt-1">
                                Terima kasih telah memesan di Katalog Menu Nusantara.
                            </p>
                        </div>
                    ) : keranjang.length === 0 ? (
                        <div className="text-center py-16 text-gray-400">
                            <p className="text-base">Keranjang Anda masih kosong.</p>
                            <p className="text-sm mt-1">
                                Silakan pilih menu favorit Anda terlebih dahulu.
                            </p>
                        </div>
                    ) : (
                        keranjang.map((item) => (
                            <div
                                key={item.id}
                                className="flex gap-3 dark:bg-gray-950 bg-gray-50 p-3 rounded-xl border border-gray-100"
                            >
                                <img
                                    src={item.gambar}
                                    alt={item.nama}
                                    className="w-16 h-16 rounded-lg object-cover bg-gray-200"
                                />
                                <div className="flex-1">
                                    <h4 className="font-semibold dark:text-white text-gray-800 text-sm">
                                        {item.nama}
                                    </h4>
                                    <p className="text-green-600 font-bold text-sm mt-0.5">
                                        {formatRupiah(item.harga)}
                                    </p>

                                    {/* Tombol Kurang / Tambah Jumlah */}
                                    <div className="flex items-center justify-between mt-2">
                                        <div className="flex items-center gap-2 dark:bg-gray-900 bg-white border border-gray-200 rounded-lg px-2 py-0.5">
                                            <button
                                                onClick={() => kurangiJumlah(item.id)}
                                                className="dark:text-gray-400 text-gray-600 hover:text-green-600 font-bold px-1 cursor-pointer"
                                            >
                                                -
                                            </button>
                                            <span className="text-xs font-semibold w-5 text-center">
                                                {item.jumlah}
                                            </span>
                                            <button
                                                onClick={() => tambahKeKeranjang(item)}
                                                className="text-gray-600 dark:text-gray-400 hover:text-green-600 font-bold px-1 cursor-pointer"
                                            >
                                                +
                                            </button>
                                        </div>

                                        <button
                                            onClick={() => hapusDariKeranjang(item.id)}
                                            className="text-xs text-red-500 hover:underline cursor-pointer"
                                        >
                                            Hapus
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer Total & Tombol Checkout */}
                {keranjang.length > 0 && (
                    <div className="p-5 border-t border-gray-100 bg-gray-50 dark:bg-gray-950">
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-gray-600 dark:text-gray-400 font-medium">Total Pembayaran</span>
                            <span className="text-xl font-extrabold text-green-600">
                                {formatRupiah(totalHarga)}
                            </span>
                        </div>
                        <button
                            onClick={handleCheckout}
                            className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-xl transition-colors shadow-sm cursor-pointer"
                        >
                            Konfirmasi Pesanan
                        </button>
                    </div>
                )}
            </div>
        </>
    );
}
