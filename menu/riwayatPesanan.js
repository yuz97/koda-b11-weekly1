import { tanya } from "../utils/askQuestion.js";
import { history } from "./cart.js";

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

export default riwayatPesanan;
