'use client';

import { useState } from 'react';
import { daftarMenu } from '@/app/data/menu';
import MenuCard from './components/MenuCard';

const KATEGORI = ['Semua', 'Makanan Berat', 'Minuman', 'Cemilan'];

export default function HomePage() {
  const [kategoriAktif, setKategoriAktif] = useState('Semua');
  const [kataKunci, setKataKunci] = useState('');

  const menuTersaring = daftarMenu.filter((item) => {
    const cocokKategori =
      kategoriAktif === 'Semua' || item.kategori === kategoriAktif;
    const cocokPencarian = item.nama
      .toLowerCase()
      .includes(kataKunci.toLowerCase());
    return cocokKategori && cocokPencarian;
  });

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-950 py-10 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 pt-6 sm:pt-0">
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">
            Katalog Menu Nusantara
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Pilih hidangan favorit Anda hari ini
          </p>
        </div>

        {/* Kotak Pencarian */}
        <div className="max-w-md mx-auto mb-6">
          <div className="relative">
            <input
              type="text"
              value={kataKunci}
              onChange={(e) => setKataKunci(e.target.value)}
              placeholder="Cari nama makanan atau minuman..."
              className="w-full px-4 py-3 pl-10 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl shadow-sm text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
            <svg
              className="w-5 h-5 text-gray-400 absolute left-3 top-3.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            {kataKunci && (
              <button
                onClick={() => setKataKunci('')}
                className="absolute right-3 top-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 text-sm font-medium"
              >
                Hapus
              </button>
            )}
          </div>
        </div>

        {/* Tombol Filter Kategori */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {KATEGORI.map((kategori) => (
            <button
              key={kategori}
              onClick={() => setKategoriAktif(kategori)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${kategoriAktif === kategori
                ? 'bg-green-500 text-white shadow-sm'
                : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-800 hover:bg-green-50 dark:hover:bg-gray-800'
                }`}
            >
              {kategori}
            </button>
          ))}
        </div>

        {/* Grid Daftar Menu */}
        {menuTersaring.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {menuTersaring.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              Menu{' '}
              <span className="font-semibold text-gray-800 dark:text-white">
                {kataKunci}
              </span>{' '}
              tidak ditemukan.
            </p>
            <button
              onClick={() => {
                setKataKunci('');
                setKategoriAktif('Semua');
              }}
              className="mt-4 px-4 py-2 bg-green-500 text-white text-sm font-medium rounded-lg hover:bg-green-600 transition-colors"
            >
              Reset Pencarian
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
