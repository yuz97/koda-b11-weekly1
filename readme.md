# Janji Jiwa

## Terdiri dari 4 Menu pertama

- Pilih Menu
- Cek Keranjang
- Riwayat Transaksi
- Keluar

## List Menu terdiri dari 6 Kategori

- Coffe
- Non Coffee
- Tea
- Toast
- Holiday Service
- Combo Hemat

### bagian dari pilih Menu

- terdapat daftar menu yang dimana didalamanya dibagi per kategori
- didalam kategori menu terdapat sub menu lagi berdasarkan jenis menu dan harga
- lakukan pilih dan quantity
- ada pop up pertanyaan ketika ingin tambah pesanan / orderan jika klik **Ya**
- jika pilih **Tidak** menu kembali ke tampilan utama

### bagian dari cek keranjang

- terdiri dari nama item yang telah di pesan,quantity dan harga
- ada pop pertanyaan jika ingin cek out dengan ketik **Ya** maka pesanan akan ditambahkan ke bagian **riwayat pesanan**
- jika pilih **Tidak** menu kembali ke tampilan utama

### bagian dari cek riwayat transaksi

- terdiri dari waktu dan tanggal
- terdiri dari nama item yang telah di pesan,quantity dan harga
- jumlah atau total yang akan di bayar

### bagian keluar

- mengakhiri aplikasi dan menutup menu

# Flow Chart

## Menu Utama

```mermaid

flowchart TD
    A@{ shape : circle , label : "start" } --> B[Inisialisasi readline]
    B --> C[Inisialisasi data menu]
    C --> D[Inisialisasi cart dan history]
    D --> E[Tampilkan Menu Utama]

    E --> F[/Input Pilihan Menu/]
    F --> G{Pilihan Menu}

    G -->|1| H[Display Category Menu]
    G -->|2| I[Check Keranjang]
    G -->|3| J[Riwayat Pesanan]
    G -->|4| K[Close Menu]
    G -->|Selain 1-4| L[Tampilkan Pilihan Tidak Valid]

    H --> E
    I --> E
    J --> E
    L --> E

    K --> M[Tampilkan Terima Kasih]
    M --> N@{ shape : dbl-circ , label : "End" }
```

## Kategori Pemesanan

```mermaid

flowchart TD
    A@{ shape : circle , label : "start" } --> B[Tampilkan Kategori Menu]
    B --> C[/Input Kategori/]
    C --> D{Input Kosong?}

    D -->|True| Z([Kembali ke Menu Utama])
    D -->|False| E{Kategori Valid?}

    E -->|False| F[Tampilkan Kategori Tidak Ada]
    F --> G[Tekan Enter]
    G --> B

    E -->|True| H[Tampilkan Daftar Menu]
    H --> I[/Input Nomor Menu/]
    I --> J{Menu Valid?}

    J -->|False| K[Tampilkan Pilihan Tidak Ada]
    J -->|True| L[/Input Quantity/]

    L --> M{Quantity Valid dan Lebih dari 0?}
    M -->|False| N[Tampilkan Jumlah Tidak Sesuai]
    M -->|True| O[Tambahkan Pesanan ke Cart]

    N --> P{Ingin Pilih Menu Lain?}
    O --> P

    P -->|True| H
    P -->|False| Z

```

## Cek Keranjang dan checkout

```mermaid
flowchart TD
    A@{ shape : circle , label : "start" } --> B[Tampilkan Keranjang]
    B --> C{Cart Kosong?}

    C -->|True| D[Tampilkan Keranjang Kosong]
    D --> E[Tekan Enter]
    E --> Z([Kembali ke Menu Utama])

    C -->|False| F[Hitung Total Item dan Total Harga]
    F --> G[Tampilkan Detail Keranjang]
    G --> H[/Checkout? Ya atau Tidak/]

    H --> I{Pilihan}
    I -->|True| J[Salin Data Cart ke ListCart]
    J --> K[Simpan Transaksi ke History]
    K --> L[Catat Tanggal dan Total Harga]
    L --> M[Kosongkan Cart]
    M --> N[Tampilkan Pesanan Berhasil Ditambahkan ke Riwayat]

    I -->|False| M
    N --> O[Tekan Enter]
    O --> Z
```

## Riwayat Transaksi

```mermaid

flowchart TD
    A@{ shape : circle , label : "start" } --> B[Tampilkan Riwayat Pesanan]
    B --> C{History Kosong?}

    C -->|True| D[Tampilkan Belum Ada Riwayat]
    D --> E[Tekan Enter]
    E --> Z([Kembali ke Menu Utama])

    C -->|False| F[Loop Setiap Transaksi]
    F --> G[Tampilkan Nomor dan Tanggal Transaksi]
    G --> H[Tampilkan Detail Item dan Quantity]
    H --> I[Hitung Subtotal Setiap Item]
    I --> J@{ shape : lean-r , label: "Tampilkan Total Bayar"}
    J --> K{Masih Ada Transaksi?}

    K -->|True| F
    K -->|False| L[Tekan Enter]
    L --> Z
```
