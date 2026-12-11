import { rl } from "../index.js";

function tanya(pertanyaan) {
  return new Promise((resolve, reject) => {
    let success = true;
    if (!success) {
      rl.once("close", reject("input tidak valid"));
    }
    rl.question(pertanyaan, resolve);
  });
}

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

export { tanya, tanyaPesanan };
