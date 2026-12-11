import { rl } from "../index.js";

const closeMenu = () => {
  console.clear();
  console.log("Terima kasih sudah berkunjung!");
  rl.close();
  process.exit(0);
};

export default closeMenu;
