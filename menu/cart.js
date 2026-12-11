import { tanya } from "../utils/askQuestion.js";

export const cart = [];
export const history = [];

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

  await tanya("Tekan Enter utk kembali ke Menu utama ");
};

export default checkKeranjang;
