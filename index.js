const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const tanya = (pertanyaan) =>
  new Promise((resolve, reject) => {
    if (!true) {
      rl.once("close", reject("input tidak valid"));
    }
    rl.question(pertanyaan, resolve);
  });

// Pilihan Menu
const option = {
  1: "Pilih Menu",
  2: "Cek Keranjang",
  3: "Riwayat Transaksi",
  4: "Keluar",
};

const listMenu = {
  coffe: [
    { nama: "Americano", harga: 20000 },
    { nama: "Pear Shaken Americano", harga: 28000 },
    { nama: "Signature Kopi Susu", harga: 24000 },
    { nama: "Latte", harga: 23000 },
    { nama: "Caramel Latte", harga: 28000 },
    { nama: "Hazelnut Latte", harga: 28000 },
    { nama: "Vanilla Latte", harga: 28000 },
    { nama: "Caramel Macchiato", harga: 30000 },
    { nama: "Mocha", harga: 29000 },
    { nama: "Iced Double Shaken Espresso", harga: 29000 },
  ],
  nonCoffe: [
    { nama: "Classic Chocolate", harga: 25000 },
    { nama: "Hazelnut Choco", harga: 28000 },
    { nama: "Milo Macchiato", harga: 30000 },
    { nama: "Macha Latte", harga: 33000 },
    { nama: "Royale Milo", harga: 30000 },
  ],
  teaBased: [
    { nama: "Earl Grey Milk Tea", harga: 28000 },
    { nama: "Thai Milk tea", harga: 28000 },
    { nama: "Earl Grea Tea", harga: 20000 },
    { nama: "Lemon Tea with Coco Jelly", harga: 26000 },
    { nama: "Peach Tea with Coco Jelly", harga: 26000 },
    { nama: "Lychee Tea with Coco Jelly", harga: 26000 },
  ],
  toast: [
    { nama: "Spicy Bulgogi", harga: 37000 },
    { nama: "Beef Truffle Mayo", harga: 37000 },
    { nama: "Smoke Beef n Cheese", harga: 37000 },
    { nama: "Ultimate Cheesy Beef", harga: 37000 },
    { nama: "Egg n Cheese", harga: 30000 },
    { nama: "Plain Toast", harga: 19000 },
    { nama: "Crispy Chicken Mentai", harga: 36000 },
    { nama: "Crispy Spicy Chicken", harga: 36000 },
    { nama: "Cheezy Crispy  Chicken Mentai", harga: 36000 },
    { nama: "Crunchy Choco", harga: 37000 },
    { nama: "Black Pepper Beef - Lite Toast", harga: 25000 },
    { nama: "Beef Teriyaki - Lite Toast", harga: 25000 },
    { nama: "Creamy Egg Truffle", harga: 36000 },
  ],
  holidaySeries: [
    { nama: "Butter Americano", harga: 28000 },
    { nama: "Mont Blanc", harga: 28000 },
    { nama: "Manggo Americano", harga: 28000 },
    { nama: "Hampers 1 Liter", harga: 65000 },
    { nama: "Hampers 2 Liter", harga: 120000 },
  ],
  comboHemat: [
    { nama: "Combo Jiwa Toast", harga: 37000 },
    { nama: "Combo Asik Berdua", harga: 74000 },
    { nama: "Tiga Toast Lebih Hemat", harga: 57000 },
    { nama: "Jajan Berlima  mulai dari 90k", harga: 90000 },
  ],
};

//keranjang
const cart = [];

//history
const history = [];

//tutup menu
const closeMenu = () => {
  console.clear();
  console.log("Terima kasih sudah berkunjung!");
  rl.close();
  process.exit(0);
};

const tanyaPesanan = async () => {
  while (true) {
    const value = await tanya(
      "apakah anda ingin pilih menu lain ? (Ya/Tidak) ",
    );
    const pilihan = value.trim().toLowerCase();

    switch (pilihan) {
      case "ya":
      case "y":
        return true;
      case "tidak":
      case "t":
        return false;
      default:
        console.log("Pilihan tidak ditemukan");
    }
  }
};

// daftar menu per kategori
const daftarMenu = async (kategori) => {
  console.clear();
  console.log("|========================================================|");
  console.log(
    `|                         ${kategori.toUpperCase().padEnd(30)} |`,
  );
  console.log("|========================================================|");

  const semuaMenu = listMenu[kategori];

  semuaMenu.forEach((item, index) => {
    console.log(
      `| ${index + 1}. ${item.nama.padEnd(32)}  Rp${item.harga.toLocaleString("id-ID").padEnd(16)}| `,
    );
  });
  console.log("|========================================================|");

  const pilihMenu = await tanya("Pilih Menu  ");
  const item = semuaMenu[parseInt(pilihMenu.trim()) - 1];

  if (item) {
    console.log(item.nama);
    const pilihQty = await tanya("Pilih Quantity ");
    const quantity = parseInt(pilihQty.trim());

    if (isNaN(quantity) || quantity <= 0) {
      console.log("jumlah item tidak sesuai,masukkan minimal 1");
    } else {
      cart.push({
        nama: item.nama,
        harga: item.harga,
        quantity,
      });
      console.log("pesanan berhasil ditambahkan ke keranjang");
    }
  } else {
    console.log("pilihan anda tidak ada dalam menu");
  }

  return await tanyaPesanan();
};

const displayCategoryMenu = async () => {
  const categoryMenu = {
    1: "Coffee",
    2: "Non coffee",
    3: "Tea based",
    4: "Toast",
    5: "Holiday series",
    6: "Combo Hemat",
  };

  const categoryKey = {
    1: "coffe",
    2: "nonCoffe",
    3: "teaBased",
    4: "toast",
    5: "holidaySeries",
    6: "comboHemat",
  };

  while (true) {
    console.clear();
    console.log("|=================================|");
    console.log("|          KATEGORI MENU          |");
    console.log("|=================================|");
    for (const [key, val] of Object.entries(categoryMenu)) {
      console.log(`|${key}. ${val.padEnd(30)}|`);
    }
    console.log("|=================================|");
    console.log("Tekan Enter utk kembali");

    const input = (await tanya("Pilih kategori ")).trim();

    if (input === "") {
      return; // kembali ke menu utama
    }

    if (categoryKey[input]) {
      const lanjut = await daftarMenu(categoryKey[input]);
      if (!lanjut) return;
    } else {
      console.log("Kategori tidak ada");
      await tanya("Tekan Enter utk kembali ");
    }
  }
};

//cek keranjang
const checkKeranjang = async () => {
  console.clear();
  console.log("|=================================================|");
  console.log("|" + "          KERANJANG".padEnd(49) + "|");
  console.log("|=================================================|");

  if (cart.length === 0) {
    console.log("|" + " Keranjang anda masih kosong".padEnd(49) + "|");
    console.log("|=================================================|");
    await tanya("Tekan Enter utk kembali ke Menu utama \n");
    return;
  }

  let totalHarga = 0;
  let totalItem = 0;

  for (let i = 0; i < cart.length; i++) {
    const item = cart[i];
    const subTotal = item.harga * item.quantity;
    totalItem += item.quantity;
    totalHarga += subTotal;

    console.log(
      "|" +
        ` ${i + 1}. ${item.nama}`.padEnd(25) +
        `${item.quantity} x ${item.harga.toLocaleString("id-ID")}`.padEnd(25) +
        "|",
    );
  }

  console.log("|=================================================|");
  console.log("|" + ` Total item : ${totalItem} Pcs`.padEnd(49) + "|");
  console.log(
    "|" +
      ` Harga      : ${totalHarga.toLocaleString("id-ID")}`.padEnd(49) +
      "|",
  );
  console.log("|=================================================|");

  const opsi = await tanya("Apakah anda ingin checkout pesanan ? (Ya/Tidak) ");
  const pilihan = opsi.trim().toLowerCase();

  // cara 1
  //jika checkout tambahkan tanggal transaksi
  // if (pilihan === "ya" || pilihan === "y") {
  //    history.push({
  //     tanggal: new Date().toLocaleString("id-ID"),
  //     items: [...cart],
  //     totalHarga,
  //   });

  // cara 2
  let listCart = [];
  for (let j = 0; j < cart.length; j++) {
    listCart.push({
      nama: cart[j].nama,
      harga: cart[j].harga,
      quantity: cart[j].quantity,
    });
  }

  // cara 3
  // listCart = cart.map((item) => ({
  //   nama: item.nama,
  //   harga: item.harga,
  //   quantity: item.quantity,
  // }));

  if (pilihan === "ya" || pilihan === "y") {
    history.push({
      tanggal: new Date().toLocaleString("id-ID"),
      items: listCart,
      totalHarga,
    });
  }

  //buat cart jadi kosong lagi
  cart.length = 0;
  console.log("Pesanan anda berhasil ditambahkan ke riwayat transaksi");

  await tanya("Tekan Enter utk kembali ke Menu utama ");
};

// cek riwayat transaksi
const riwayatPesanan = async () => {
  console.clear();

  console.log("|=======================================|");
  console.log("|" + "            RIWAYAT PESANAN".padEnd(39) + "|");
  console.log("|=======================================|");

  if (history.length === 0) {
    console.log(
      "|" + " Anda belum memiliki riwayat transaksi".padEnd(39) + "|",
    );
    console.log("|=======================================|\n");
    await tanya("Tekan Enter utk kembali ");
    return;
  }

  for (let i = 0; i < history.length; i++) {
    const historyTransaction = history[i];

    console.log(
      "|" +
        ` Transaksi #${i + 1} ${historyTransaction.tanggal}`.padEnd(39) +
        "|",
    );
    console.log("|---------------------------------------|");
    console.log(
      "|" + " ITEM".padEnd(18) + "QTY".padEnd(8) + "HARGA".padEnd(13) + "|",
    );

    for (let j = 0; j < historyTransaction.items.length; j++) {
      const item = historyTransaction.items[j];
      const subTotal = item.harga * item.quantity;

      console.log(
        "|" +
          ` ${item.nama}`.padEnd(18) +
          `${item.quantity}x`.padEnd(8) +
          subTotal.toLocaleString("id-ID").padEnd(13) +
          "|",
      );
    }

    console.log("|=======================================|");
    console.log(
      "|" +
        ` Total Bayar : Rp.${historyTransaction.totalHarga.toLocaleString("id-ID")}`.padEnd(
          39,
        ) +
        "|",
    );
    console.log("|=======================================|\n");
  }

  await tanya("Tekan Enter utk kembali ke Menu utama \n");
};

//tampilan awal (loop utama)
const displayMenu = async () => {
  while (true) {
    console.clear();
    console.log("|===================================|");
    console.log("|☕️ SELAMAT DATANG DI JANJI JIWA ☕️ |");
    console.log("|===================================|");
    console.log("|            MENU UTAMA             |");
    console.log("|===================================|");

    for (const menu of Object.keys(option)) {
      console.log(`| ${menu} ${option[menu].padEnd(32)}|`);
    }
    console.log("|===================================|\n");

    const val = await tanya("Silahkan pilih menu ");
    const pilihan = parseInt(val.trim());

    switch (pilihan) {
      case 1:
        await displayCategoryMenu();
        break;
      case 2:
        await checkKeranjang();
        break;
      case 3:
        await riwayatPesanan();
        break;
      case 4:
        closeMenu();
        break;
      default:
        console.log("Pilihan anda tidak valid");
        await tanya("Tekan Enter utk kembali ke Menu utama ");
    }
  }
};

const handleMenu = async () => {
  try {
    await displayMenu();
  } catch (err) {
    console.error("Terjadi kesalahan:", err);
    rl.close();
  }
};

handleMenu();
