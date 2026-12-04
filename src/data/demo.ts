// Seluruh angka di file ini adalah DATA SINTETIS untuk ilustrasi (bersumber dari PDF company profile).
export const monthly = [
  { name: "Mei", v: 142 }, { name: "Jun", v: 151 }, { name: "Jul", v: 158 },
  { name: "Agu", v: 149 }, { name: "Sep", v: 166 }, { name: "Okt", v: 174 },
];
export const menuShareShort = [
  { name: "Es Kopi Susu Aren", v: 24 }, { name: "Latte", v: 16 }, { name: "Nasi Ayam Matah", v: 14 }, { name: "Matcha Latte", v: 11 },
];
export const menuShare = [
  ...menuShareShort, { name: "Americano", v: 9 }, { name: "Croissant", v: 8 },
];
export const hourly = [4, 6, 5, 7, 12, 10, 6, 7, 9, 13, 14, 10, 4, 2].map((v, i) => ({
  name: String(8 + i).padStart(2, "0"), v,
}));
export const fnbDaily = [
  { name: "Sen", v: 14.2 }, { name: "Sel", v: 13.8 }, { name: "Rab", v: 15.1 }, { name: "Kam", v: 16.4 },
  { name: "Jum", v: 21.7 }, { name: "Sab", v: 26.3 }, { name: "Min", v: 23.9 },
];
export const fnbTopMenu = [
  { name: "Es Teh Tarik", v: 521 }, { name: "Ayam Bakar Madu", v: 412 }, { name: "Nasi Goreng Spesial", v: 356 },
  { name: "Sop Iga", v: 298 }, { name: "Mie Goreng Seafood", v: 244 },
];
export const fnbBranch = [{ name: "Cabang A", v: 58.3 }, { name: "Cabang B", v: 44.6 }, { name: "Cabang C", v: 28.5 }];
export const fnbStock = [
  { item: "Ayam fillet", stock: "18 kg", need: "42 kg", ok: false },
  { item: "Beras", stock: "120 kg", need: "95 kg", ok: true },
  { item: "Udang", stock: "6 kg", need: "14 kg", ok: false },
  { item: "Minyak goreng", stock: "40 L", need: "35 L", ok: true },
];
export const occupancy = [
  { name: "Mei", v: 58 }, { name: "Jun", v: 63 }, { name: "Jul", v: 74 },
  { name: "Agu", v: 71 }, { name: "Sep", v: 61 }, { name: "Okt", v: 67 },
];
export const roomRevenueShare = [
  { name: "Standard", v: 39 }, { name: "Deluxe", v: 37 }, { name: "Suite", v: 23 },
];
export const occupancyByType = [{ name: "Standard", v: 73 }, { name: "Deluxe", v: 66 }, { name: "Suite", v: 51 }];
export const reservations = [
  { code: "RSV-1042", type: "Deluxe", checkin: "04 Des", nights: 3, status: "Confirmed" },
  { code: "RSV-1043", type: "Standard", checkin: "05 Des", nights: 2, status: "Confirmed" },
  { code: "RSV-1044", type: "Suite", checkin: "06 Des", nights: 4, status: "Pending" },
  { code: "RSV-1045", type: "Standard", checkin: "08 Des", nights: 1, status: "Confirmed" },
];
export const occupancyByDay = [
  { name: "Sen", v: 54 }, { name: "Sel", v: 55 }, { name: "Rab", v: 58 }, { name: "Kam", v: 62 },
  { name: "Jum", v: 80 }, { name: "Sab", v: 90 }, { name: "Min", v: 70 },
];
export const roomRevenueOct = [{ name: "Standard", v: 216 }, { name: "Deluxe", v: 205 }, { name: "Suite", v: 128 }];
