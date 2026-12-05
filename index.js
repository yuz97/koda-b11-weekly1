const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Pilihan Menu
const option = {
  1: "Pilih Menu",
  2: "Cek Keranjang",
  3: "Riwayat Transaksi",
  4: "Keluar",
};

//tampilan awal
const displayMenu = () => {
  console.log("=============================");
  console.log("SELAMAT DATANG DI JANJI JIWA");
  console.log("=============================");
  console.log("\n");
  console.log("========= OPSI MENU ==========");

  let menus = Object.keys(option);
  for (let i = 0; i < menus.length; i++) {
    const menu = menus[i];
    console.log(`${menu} ${option[menu]}`);
  }
  console.log("=============================\n");
};

//tutup menu
const closeMenu = () => {
  console.clear();
  console.log("Goodbye !");
  rl.close();
  process.exit(0);
};

// daftar makanan dan minuman
const listMenu = {
  1: { nama: "Americano", harga: 20000 },
  2: { nama: "Signature Kopi Susu", harga: 24000 },
  3: { nama: "Latte", harga: 23000 },
  4: { nama: "Caramel Latte", harga: 28000 },
  5: { nama: "Mocha", harga: 9000 },
  6: { nama: "Hazelnut Latte", harga: 28000 },
  7: { nama: "Vanilla Latte", harga: 28000 },
  8: { nama: "Combo Jiwa Toast", harga: 37000 },
  9: { nama: "Combo Asik Berdua", harga: 74000 },
  10: { nama: "Tiga Toast lebih hemat", harga: 57000 },
  11: { nama: "Milo Macchiato", harga: 30000 },
  12: { nama: "Classic Chocolate", harga: 25000 },
  13: { nama: "Royale Milo", harga: 30000 },
  14: { nama: "Thai Milk Tea", harga: 28000 },
  15: { nama: "Spicy Bulgogi", harga: 37000 },
  16: { nama: "Beef Truffle Mayo", harga: 37000 },
  17: { nama: "Smoke Beef n Cheese", harga: 37000 },
  18: { nama: "Egg n Cheese", harga: 30000 },
  19: { nama: "Plain Toast", harga: 19000 },
  20: { nama: "Crunchy Choco", harga: 37000 },
  21: { nama: "Creamy Egg Truffle", harga: 36000 },
  22: { nama: "Beef Teriyaki - Lite toast", harga: 25000 },
  23: { nama: "Black Pepper Beef - Lite Toast", harga: 25000 },
  24: { nama: "Earl Grey Milk Tea", harga: 28000 },
  25: { nama: "Earl Grey Tea", harga: 28000 },
};

const daftarMenu = () => {
  console.clear();
  console.log("=============================");
  let menus = Object.keys(listMenu);
  for (let i = 0; i < menus.length; i++) {
    const index = menus[i];
    const item = listMenu[index];
    console.log(
      ` ${index} ${item.nama}   Rp${item.harga.toLocaleString("id-ID")} `,
    );
  }
  console.log("=============================\n");

  rl.question("Pilih Menu  ", (value) => {
    const item = listMenu[value.trim()];

    if (item) {
      console.log(item.nama);
      rl.question("Pilih Quantity ", (value) => {
        let quantity = parseInt(value.trim());
        if (isNaN(quantity) || quantity <= 0) {
          console.log("jumlah item tidak sesuai,masukkan minimal 1");
        } else {
          const res = cart.push({
            nama: item.nama,
            harga: item.harga,
            // quantity:quantity,
            quantity,
          });

          console.log("pesanan berhasil ditambahkan ke keranjang");
        }
        tanyaPesanan();
      });
    } else {
      console.log("pilihan anda tidak ada dalam menu");
      tanyaPesanan();
    }
  });
};

//keranjang
const cart = [];

//history
let history = [];

//cek keranjang
const checkKeranjang = () => {
  console.clear();
  console.log("=============================");
  console.log("          KERANJANG          ");
  console.log("=============================");

  if (cart.length === 0) {
    console.log("keranjang anda masih kosong");
    console.log("=============================");

    rl.question("Tekan Enter utk kembali ke Menu menu ", () => {
      console.clear();
      displayMenu();
    });
    return;
  }

  let totalHarga = 0;
  let totalItem = 0;

  for (let i = 0; i < cart.length; i++) {
    const item = cart[i];
    const subTotal = item.harga * item.quantity;
    totalItem = totalItem + item.quantity;
    totalHarga = totalHarga + subTotal;

    console.log(
      `${i + 1}.${item.nama} ${item.quantity} x  ${item.harga.toLocaleString("id-ID")}`,
    );
  }
  console.log("=============================");
  console.log(`Total item : ${totalItem} Pcs`);
  console.log(`Harga : ${totalHarga.toLocaleString("id-ID")} `);
  console.log("=============================");

  //jika ingin checkout tampilkan riwayat pesanan
  rl.question("Apakah anda ingin checkout pesanan ? (Ya/Tidak)", (opsi) => {
    const pilihan = opsi.trim().toLocaleLowerCase();

    if (pilihan == "ya" || pilihan == "y") {
      history.push({
        tanggal: new Date().toLocaleString("id-ID"), //ubah tanggal ke date format indonesia
        items: [...cart], //ambil semua isi dalam cart
        // totalHarga:totalHarga
        totalHarga,
      });

      //buat cart jadi kosong lagi
      cart.length = 0;
      console.log("Pesanan anda berhasil ditambahkan ke riwayat transaksi");
    } else {
      handleMenu();
    }

    rl.question("Tekan Enter utk kembali ke Menu utama ", () => {
      console.clear();
      handleMenu();
    });
  });
};

// cek riwayat transaksi
const riwayatPesanan = () => {
  console.clear();

  console.log("==========================");
  console.log("=======RIWAYAT PESANAN=====");
  console.log("===========================");

  if (history.length == 0) {
    console.log("anda belum memiliki riwayat transaksi");
    console.log("=====================================\n");
    rl.question("tekan Enter utk kembali ke Menu utama ", () => {
      console.clear();
      handleMenu();
    });
    return;
  }

  for (let i = 0; i < history.length; i++) {
    const historyTransaction = history[i];
    console.log(`Transaksi pesanan #${i + 1} ${historyTransaction.tanggal}`);

    for (let j = 0; j < historyTransaction.items.length; j++) {
      const item = historyTransaction.items[j]; //looping item dari history[]
      const subTotal = item.harga * item.quantity;

      console.log(
        `${item.nama} - ${item.quantity}x  : ${subTotal.toLocaleString("id-ID")}`,
      );
    }

    console.log("==========================================");
    console.log(
      `Total Bayar : Rp.${historyTransaction.totalHarga.toLocaleString("id-ID")}`,
    );

    console.log("==========================================");
  }
  rl.question("tekan Enter utk kembali ke Menu utama ", () => {
    console.clear();
    handleMenu();
  });
};

//tanya pesanan
const tanyaPesanan = () => {
  rl.question("apakah anda ingin pilih menu lain ? (Ya/Tidak) ", (value) => {
    const pilihan = value.trim().toLocaleLowerCase();

    if (pilihan == "ya" || pilihan == "y") {
      console.clear();
      daftarMenu();
    } else if (pilihan == "tidak" || pilihan == "t") {
      console.clear();
      displayMenu();
    } else {
      console.log("Pilihan tidak ditemukan");
      console.clear();
    }
  });
};

const handleMenu = () => {
  displayMenu();

  rl.on("line", (line) => {
    const input = line.trim();
    switch (input) {
      case "1":
        daftarMenu();
        break;
      case "2":
        checkKeranjang();
        break;
      case "3":
        riwayatPesanan();
        break;
      case "4":
        closeMenu();
        break;
      default:
        console.log("Pilihan anda tidak valid,kembali ke menu utama");
        rl.close();
        handleMenu();
    }
  });
};

handleMenu();
