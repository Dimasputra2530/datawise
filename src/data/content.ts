import {
  Activity, BarChart3, CalendarDays, CheckSquare, Compass, Database, FileText, Layers, Monitor,
  Package, PieChart, RefreshCw, ShoppingBag, SlidersHorizontal, Target, TrendingUp, type LucideIcon,
} from "lucide-react";

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Solutions", href: "#solutions" },
  { label: "Our Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export const focusAreas: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: BarChart3, title: "Understand Performance", text: "Melihat kondisi penjualan, operasional, dan okupansi secara jelas dan terukur." },
  { icon: Compass, title: "Discover Opportunities", text: "Mengenali pola, tren, dan area yang perlu perhatian dari data yang sudah ada." },
  { icon: CheckSquare, title: "Make Better Decisions", text: "Menyusun langkah tindak lanjut berdasarkan informasi, bukan sekadar perkiraan." },
];

export const challenges: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Database, title: "Business Data Is Scattered", text: "Data penjualan tersebar di kasir, nota, dan spreadsheet sehingga sulit dianalisis." },
  { icon: ShoppingBag, title: "Difficult to Identify Profitable Products", text: "Pemilik bisnis kesulitan mengetahui produk mana yang paling menguntungkan." },
  { icon: Package, title: "Unbalanced Inventory", text: "Stok sering berlebih pada satu bahan, sementara bahan lain justru habis." },
  { icon: FileText, title: "Manual Reporting", text: "Laporan operasional dibuat manual sehingga memakan waktu dan rawan salah." },
  { icon: Activity, title: "Limited Performance Monitoring", text: "Kondisi bisnis sulit dipantau secara berkala dan tepat waktu." },
  { icon: CalendarDays, title: "Underutilized Reservation Data", text: "Data reservasi dan okupansi belum dimanfaatkan untuk memahami tren." },
];

export const services: { icon: LucideIcon; title: string; text: string; benefit: string }[] = [
  { icon: Monitor, title: "Business Intelligence Dashboard", text: "Dashboard untuk memantau KPI, penjualan, pendapatan, dan performa operasional.", benefit: "Kondisi bisnis terlihat jelas tanpa membuka banyak file." },
  { icon: BarChart3, title: "Sales & Business Analytics", text: "Analisis tren penjualan, performa produk, jam ramai, dan perilaku transaksi.", benefit: "Anda tahu produk dan waktu yang paling berpengaruh." },
  { icon: Package, title: "Inventory & Demand Analysis", text: "Analisis stok, pola permintaan, dan potensi kebutuhan persediaan.", benefit: "Perencanaan stok punya dasar data yang jelas." },
  { icon: RefreshCw, title: "Data Automation & Reporting", text: "Otomatisasi pengolahan data dan laporan berkala.", benefit: "Mengurangi pekerjaan rekap manual yang berulang." },
  { icon: TrendingUp, title: "Predictive Analytics", text: "Perkiraan permintaan atau tren bisnis, jika data yang tersedia memadai.", benefit: "Membantu menyiapkan rencana lebih awal. Hasilnya berupa perkiraan." },
];

export const fnbSolutions = [
  "Sales performance monitoring", "Best-selling product analysis", "Revenue trends",
  "Peak hour analysis", "Branch performance", "Inventory monitoring",
];
export const hospitalitySolutions = [
  "Occupancy monitoring", "Average Daily Rate (ADR)", "Revenue Per Available Room (RevPAR)",
  "Reservation trends", "Room performance", "Revenue analysis",
];

export const process: { title: string; text: string }[] = [
  { title: "Business Understanding", text: "Memahami tujuan, kendala, dan pertanyaan bisnis yang ingin dijawab." },
  { title: "Data Collection", text: "Mengumpulkan data dari kasir, spreadsheet, sistem reservasi, atau sumber lain." },
  { title: "Data Cleaning & Preparation", text: "Merapikan, menggabungkan, dan memvalidasi data agar siap dianalisis." },
  { title: "Data Analysis", text: "Menganalisis tren, pola, dan kinerja untuk menjawab pertanyaan bisnis." },
  { title: "Dashboard & Solution Development", text: "Membangun dashboard, laporan, atau otomatisasi sesuai kebutuhan." },
  { title: "Insight & Recommendation", text: "Merangkum temuan dan menyusun rekomendasi yang dapat ditindaklanjuti." },
  { title: "Delivery & Evaluation", text: "Menyerahkan hasil, menjelaskan cara pakai, dan mengevaluasi bersama Anda." },
];

export const toolGroups: { group: string; tools: { abbr: string; name: string; text: string }[] }[] = [
  { group: "Sumber & penyimpanan data", tools: [
    { abbr: "XL", name: "Excel / Google Sheets", text: "Data awal, rekap, dan laporan sederhana" },
    { abbr: "PG", name: "PostgreSQL", text: "Basis data untuk data terstruktur" } ] },
  { group: "Pengolahan & analisis", tools: [
    { abbr: "Py", name: "Python", text: "Pembersihan data, analisis, dan otomatisasi" },
    { abbr: "SQL", name: "SQL", text: "Mengambil dan menggabungkan data" } ] },
  { group: "Visualisasi & aplikasi", tools: [
    { abbr: "BI", name: "Power BI", text: "Dashboard interaktif dan laporan visual" },
    { abbr: "St", name: "Streamlit", text: "Aplikasi web analitik yang ringan" } ] },
  { group: "Analitik lanjutan", tools: [
    { abbr: "ML", name: "Machine Learning", text: "Prediksi permintaan atau tren, bila data memadai" } ] },
];

export const whyItems: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Target, title: "Focus on Business Problems", text: "Setiap analisis berangkat dari pertanyaan yang relevan bagi usaha Anda." },
  { icon: SlidersHorizontal, title: "Solutions Based on Business Needs", text: "Ruang lingkup dan bentuk solusi disesuaikan, bukan paket seragam." },
  { icon: PieChart, title: "Easy-to-Understand Visualization", text: "Data disajikan jelas agar mudah dibaca pemilik bisnis nonteknis." },
  { icon: Database, title: "Data-Driven Approach", text: "Kesimpulan mengikuti data yang ada, dengan batasan yang disampaikan terbuka." },
  { icon: Layers, title: "Scalable Solutions", text: "Mulai dari kebutuhan paling mendesak, lalu berkembang bila diperlukan." },
  { icon: CheckSquare, title: "Actionable Recommendations", text: "Hasil akhir berupa langkah tindak lanjut yang konkret." },
];
