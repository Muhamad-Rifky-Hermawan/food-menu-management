export interface MenuItem {
    id: string;
    nama: string;
    kategori: 'Makanan Berat' | 'Minuman' | 'Cemilan';
    harga: number;
    deskripsi: string;
    gambar: string;
}

export const daftarMenu: MenuItem[] = [
    {
        id: '1',
        nama: 'Nasi Goreng Spesial',
        kategori: 'Makanan Berat',
        harga: 25000,
        deskripsi: 'Nasi goreng bumbu rempah pilihan dengan topping ayam suwir, telur mata sapi, dan kerupuk.',
        gambar: '/images/Nasgor.jpg',
    },
    {
        id: '2',
        nama: 'Ayam Bakar Madu',
        kategori: 'Makanan Berat',
        harga: 30000,
        deskripsi: 'Ayam bakar empuk dengan olesan madu murni, disajikan bersama sambal terasi dan lalapan segar.',
        gambar: '/images/Ayam.jpg',
    },
    {
        id: '3',
        nama: 'Es Kopi Susu Gula Aren',
        kategori: 'Minuman',
        harga: 18000,
        deskripsi: 'Perpaduan espresso robusta, susu segar, dan manisnya gula aren asli.',
        gambar: '/images/EsKopi.jpg',
    },
    {
        id: '4',
        nama: 'Pisang Goreng Keju Cokelat',
        kategori: 'Cemilan',
        harga: 15000,
        deskripsi: 'Pisang kepok goreng renyah di luar lembut di dalam dengan taburan keju parut dan meses.',
        gambar: '/images/Pisang.jpg',
    },
    {
        id: '5',
        nama: 'Mie Goreng Jawa',
        kategori: 'Makanan Berat',
        harga: 23000,
        deskripsi: 'Mie kuning dimasak dengan bumbu tradisional, suwiran ayam kampung, bakso, dan sayuran segar.',
        gambar: '/images/MieGoreng.jpg',
    },
    {
        id: '6',
        nama: 'Sate Ayam Madura',
        kategori: 'Makanan Berat',
        harga: 28000,
        deskripsi: '10 tusuk sate daging ayam empuk dengan siraman bumbu kacang kental, kecap manis, dan bawang goreng.',
        gambar: '/images/SateAyam.jpg',
    },
    {
        id: '7',
        nama: 'Es Teh Leci Segar',
        kategori: 'Minuman',
        harga: 12000,
        deskripsi: 'Teh melati seduh dingin dipadukan dengan sirup leci dan potongan buah leci asli.',
        gambar: '/images/EsLeci.jpg',
    },
    {
        id: '8',
        nama: 'Jus Alpukat Cokelat',
        kategori: 'Minuman',
        harga: 16000,
        deskripsi: 'Jus buah alpukat mentega kental dan lembut dengan lelehan susu kental manis cokelat.',
        gambar: '/images/JusAlpukat.jpg',
    },
    {
        id: '9',
        nama: 'Tahu Crispy Cabai Garam',
        kategori: 'Cemilan',
        harga: 14000,
        deskripsi: 'Potongan tahu putih goreng tepung super renyah ditumis dengan bawang putih, cabai rawit, dan daun bawang.',
        gambar: '/images/Tahu.jpg',
    },
];
