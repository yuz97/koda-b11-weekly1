import { tanya, tanyaPesanan } from "../utils/askQuestion.js";
import { cart } from "./cart.js";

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

export const displayCategoryMenu = async () => {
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
