import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { daftarMenu } from '@/app/data/menu';
import AddCart from '@/app/components/AddCart';

interface DetailPageProps {
    params: Promise<{
        id: string;
    }>;
}

export async function generateStaticParams() {
    return daftarMenu.map((item) => ({
        id: item.id,
    }));
}

async function DetailKonten({ params }: DetailPageProps) {
    const { id } = await params;
    const menu = daftarMenu.find((item) => item.id === id);

    if (!menu) {
        notFound();
    }

    const formatRupiah = (angka: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(angka);
    };

    return (
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="relative h-72 sm:h-96 w-full bg-gray-200">
                <img
                    src={menu.gambar}
                    alt={menu.nama}
                    className="w-full h-full object-cover"
                />
                <span className="absolute top-4 left-4 bg-green-500 text-white text-sm font-semibold px-3 py-1 rounded-full shadow-sm">
                    {menu.kategori}
                </span>
            </div>

            <div className="p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 mb-4">
                    <h1 className="text-2xl sm:text-3xl font-extrabold dark:text-white text-gray-900">
                        {menu.nama}
                    </h1>
                    <span className="text-2xl font-bold text-green-600">
                        {formatRupiah(menu.harga)}
                    </span>
                </div>

                <div className="border-t border-gray-100 pt-4 mt-4">
                    <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">
                        Deskripsi Hidangan
                    </h2>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-base">
                        {menu.deskripsi}
                    </p>
                </div>

                {/* Tombol Tambah ke Keranjang */}
                <div className="mt-8 pt-6 border-t border-gray-100">
                    <AddCart item={menu} />
                </div>
            </div>
        </div>
    );
}

export default function DetailMenuPage({ params }: DetailPageProps) {
    return (
        <main className="min-h-screen dark:bg-gray-950 bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <Link
                    href="/"
                    className="inline-flex items-center text-sm dark:text-white font-medium text-gray-600 hover:text-green-600 mb-6 transition-colors"
                >
                    &larr; Kembali ke Katalog Menu
                </Link>

                <Suspense
                    fallback={
                        <div className="bg-white rounded-2xl p-8 text-center text-gray-500 border border-gray-100">
                            Memuat detail menu...
                        </div>
                    }
                >
                    <DetailKonten params={params} />
                </Suspense>
            </div>
        </main>
    );
}
