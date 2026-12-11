import readline from "readline";
import { tanya } from "./utils/askQuestion.js";
import closeMenu from "./utils/closeMenu.js";
import checkKeranjang from "./menu/cart.js";
import riwayatPesanan from "./menu/riwayatPesanan.js";
import { displayCategoryMenu } from "./menu/mainMenu.js";

export const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const option = {
  1: "Pilih Menu",
  2: "Cek Keranjang",
  3: "Riwayat Transaksi",
  4: "Keluar",
};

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

export default displayMenu;
