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
  console.log("|===================================|");
  console.log("|☕️ SELAMAT DATANG DI JANJI JIWA ☕️ |");
  console.log("|===================================|");
  console.log("|            MENU UTAMA             |");
  console.log("|===================================|");

  let menus = Object.keys(option);
  for (let i = 0; i < menus.length; i++) {
    const menu = menus[i];
    console.log(`| ${menu} ${option[menu].padEnd(32)}|`);
  }
  console.log("|===================================|\n");
  rl.question("Silahkan pilih menu ", (val) => {
    const pilihan = parseInt(val.trim());
    // if (pilihan === 1) {
    //   displayCategoryMenu();
    // } else if (pilihan === 2) {
    //   checkKeranjang();
    // } else if (pilihan === 3) {
    //   riwayatPesanan();
    // } else if (pilihan === 4) {
    //   closeMenu();
    // } else {
    //   console.log("Pilihan anda tidak valid");
    //   rl.question("Tekan Enter utk kembali ke Menu utama ", () => {
    //     console.clear();
    //     displayMenu();
    //   });
    // }

    switch (pilihan) {
      case 1:
        displayCategoryMenu();
        break;
      case 2:
        checkKeranjang();
        break;
      case 3:
        riwayatPesanan();
        break;
      case 4:
        closeMenu();
        break;

      default:
        console.log("Pilihan anda tidak valid");
        rl.question("Tekan Enter utk kembali ke Menu utama ", () => {
          console.clear();
          displayMenu();
        });
    }
  });
};

//tutup menu
const closeMenu = () => {
  console.clear();
  console.log("Terima kasih sudah berkunjung!");
  rl.close();
  process.exit(0);
};

function displayCategoryMenu() {
  console.clear();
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

  const category = Object.entries(categoryMenu);
  console.log("|=================================|");
  console.log("|          KATEGORI MENU          |");
  console.log("|=================================|");
  for (let i = 0; i < category.length; i++) {
    const [key, val] = category[i];
    console.log(`|${key}. ${val.padEnd(30)}|`);
  }
  console.log("|=================================|");
  console.log("Tekan Enter utk kembali");

  rl.question("Pilih kategori ", (value) => {
    const input = value.trim();

    if (input == "") {
      console.clear();
      displayMenu();
    } else if (categoryKey[input]) {
      daftarMenu(categoryKey[input]);
    } else {
      console.log("Kategori tidak ada");
      rl.question("Tekan Enter utk kembali ", () => {
        displayCategoryMenu();
      });
    }
  });
}

// daftar makanan dan minuman
// const listMenu = {
//   1: { nama: "Americano", harga: 20000 },
//   2: { nama: "Signature Kopi Susu", harga: 24000 },
//   3: { nama: "Latte", harga: 23000 },
//   4: { nama: "Caramel Latte", harga: 28000 },
//   5: { nama: "Mocha", harga: 9000 },
//   6: { nama: "Hazelnut Latte", harga: 28000 },
//   7: { nama: "Vanilla Latte", harga: 28000 },
//   8: { nama: "Combo Jiwa Toast", harga: 37000 },
//   9: { nama: "Combo Asik Berdua", harga: 74000 },
//   10: { nama: "Tiga Toast lebih hemat", harga: 57000 },
//   11: { nama: "Milo Macchiato", harga: 30000 },
//   12: { nama: "Classic Chocolate", harga: 25000 },
//   13: { nama: "Royale Milo", harga: 30000 },
//   14: { nama: "Thai Milk Tea", harga: 28000 },
//   15: { nama: "Spicy Bulgogi", harga: 37000 },
//   16: { nama: "Beef Truffle Mayo", harga: 37000 },
//   17: { nama: "Smoke Beef n Cheese", harga: 37000 },
//   18: { nama: "Egg n Cheese", harga: 30000 },
//   19: { nama: "Plain Toast", harga: 19000 },
//   20: { nama: "Crunchy Choco", harga: 37000 },
//   21: { nama: "Creamy Egg Truffle", harga: 36000 },
//   22: { nama: "Beef Teriyaki - Lite toast", harga: 25000 },
//   23: { nama: "Black Pepper Beef - Lite Toast", harga: 25000 },
//   24: { nama: "Earl Grey Milk Tea", harga: 28000 },
//   25: { nama: "Earl Grey Tea", harga: 28000 },
// };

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

const daftarMenu = (kategori) => {
  console.clear();
  console.log("|========================================================|");
  const semuaMenu = [];

  console.log(
    `|                         ${kategori.toUpperCase().padEnd(30)} |`,
  );

  console.log("|========================================================|");
  const namaCategory = listMenu[kategori]; //ambil data dalam array category (nama,harga)

  namaCategory.forEach((item, index) => {
    console.log(
      `| ${index + 1}. ${item.nama.padEnd(32)}  Rp${item.harga.toLocaleString("id-ID").padEnd(16)}| `,
    );
    semuaMenu.push({ nama: item.nama, harga: item.harga });
  });
  console.log("|========================================================|");

  rl.question("Pilih Menu  ", (value) => {
    const item = semuaMenu[parseInt(value.trim()) - 1];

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
        tanyaPesanan(kategori);
      });
    } else {
      console.log("pilihan anda tidak ada dalam menu");
      tanyaPesanan(kategori);
    }
  });
};
// const daftarMenu = () => {
//   console.clear();
//   console.log("|===========================================================|");
//   let menus = Object.keys(listMenu);
//   for (let i = 0; i < menus.length; i++) {
//     const index = menus[i];
//     const item = listMenu[index];
//     console.log(
//       `| ${index} ${item.nama.padEnd(30)} | Rp${item.harga.toLocaleString("id-ID").padEnd(20)} |`,
//     );
//   }
//   console.log("|===========================================================|");

//   rl.question("Pilih Menu  ", (value) => {
//     const item = listMenu[value.trim()];

//     if (item) {
//       console.log(item.nama);
//       rl.question("Pilih Quantity ", (value) => {
//         let quantity = parseInt(value.trim());
//         if (isNaN(quantity) || quantity <= 0) {
//           console.log("jumlah item tidak sesuai,masukkan minimal 1");
//         } else {
//           const res = cart.push({
//             nama: item.nama,
//             harga: item.harga,
//             // quantity:quantity,
//             quantity,
//           });

//           console.log("pesanan berhasil ditambahkan ke keranjang");
//         }
//         tanyaPesanan();
//       });
//     } else {
//       console.log("pilihan anda tidak ada dalam menu");
//       tanyaPesanan();
//     }
//   });
// };

//keranjang
const cart = [];

//history
let history = [];

//cek keranjang
const checkKeranjang = () => {
  console.clear();
  console.log("|=================================================|");
  console.log("|" + "          KERANJANG".padEnd(49) + "|");
  console.log("|=================================================|");

  if (cart.length === 0) {
    console.log("|" + " Keranjang anda masih kosong".padEnd(49) + "|");
    console.log("|=================================================|");

    rl.question("Tekan Enter utk kembali ke Menu utama \n", () => {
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

  //jika ingin checkout tampilkan riwayat pesanan
  rl.question("Apakah anda ingin checkout pesanan ? (Ya/Tidak) ", (opsi) => {
    const pilihan = opsi.trim().toLowerCase();

    //jika checkout tambahkan tanggal transaksi
    if (pilihan === "ya" || pilihan === "y") {
      history.push({
        tanggal: new Date().toLocaleString("id-ID"),
        items: [...cart],
        totalHarga,
      });

      //buat cart jadi kosong lagi
      cart.length = 0;
      console.log("Pesanan anda berhasil ditambahkan ke riwayat transaksi");
    }

    rl.question("Tekan Enter utk kembali ke Menu utama ", () => {
      console.clear();
      displayMenu();
    });
  });
};

// cek riwayat transaksi
const riwayatPesanan = () => {
  console.clear();

  console.log("|=======================================|");
  console.log("|" + "            RIWAYAT PESANAN".padEnd(39) + "|");
  console.log("|=======================================|");

  if (history.length === 0) {
    console.log(
      "|" + " Anda belum memiliki riwayat transaksi".padEnd(39) + "|",
    );
    console.log("|=======================================|\n");
    rl.question("Tekan Enter utk kembali ", (val) => {
      const input = val.trim();
      if (input === "") {
        console.clear();
        handleMenu();
      } else {
        console.log("Menu tidak ditemukan");
        rl.question("Tekan Enter utk kembali ", () => {
          displayCategoryMenu();
        });
      }
    });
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
      const item = historyTransaction.items[j]; //looping item dari history[]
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

  rl.question("Tekan Enter utk kembali ke Menu utama \n", () => {
    console.clear();
    handleMenu();
  });
};

//tanya pesanan
const tanyaPesanan = (kategori) => {
  rl.question("apakah anda ingin pilih menu lain ? (Ya/Tidak) ", (value) => {
    const pilihan = value.trim().toLocaleLowerCase();

    // if (pilihan == "ya" || pilihan == "y") {
    //   console.clear();
    //   displayCategoryMenu(); //jika ya kembalikan ke kategori menu
    // } else if (pilihan == "tidak" || pilihan == "t") {
    //   console.clear();
    //   displayMenu();
    // } else {
    //   console.log("Pilihan tidak ditemukan");
    //   tanyaPesanan(kategori);
    // }

    switch (pilihan) {
      case "ya":
        console.clear();
        displayCategoryMenu();
        break;
      case "y":
        console.clear();
        displayCategoryMenu();
        break;
      case "tidak":
        console.clear();
        displayMenu();
      case "t":
        console.clear();
        displayMenu();
      default:
        console.log("Pilihan tidak ditemukan");
        tanyaPesanan(kategori);
        break;
    }
  });
};

const handleMenu = () => {
  displayMenu();
};

handleMenu();
