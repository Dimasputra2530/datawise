"use client";
import * as d from "@/data/demo";
import { Dashboard, Donut, HBar, Kpi, MiniTable, Panel, Status, Trend, VBar } from "./Charts";

const lastBlue = (_: unknown, i: number, n = 6) => i === n - 1;
const grid = "grid gap-3";

export function HeroDashboard() {
  return (
    <Dashboard title="Performa Okt 2026">
      <div className={`${grid} grid-cols-1 sm:grid-cols-3`}>
        <Kpi label="Omzet bulan ini" value="Rp 174 jt" delta="+4,8%" />
        <Kpi label="Transaksi" value="3.625" delta="+4,8%" />
        <Kpi label="Rata-rata transaksi" value="Rp 48 rb" />
      </div>
      <div className={`${grid} mt-3 grid-cols-1 sm:grid-cols-2`}>
        <Panel title="Omzet bulanan (Rp juta)"><VBar data={d.monthly} highlight={lastBlue} height={200} /></Panel>
        <Panel title="Kontribusi menu (% omzet)"><HBar data={d.menuShareShort} suffix="%" height={200} labelWidth={96} /></Panel>
      </div>
    </Dashboard>
  );
}

export function FnbDashboard() {
  return (
    <Dashboard title="Dashboard Penjualan Restoran">
      <div className={`${grid} grid-cols-2 lg:grid-cols-4`}>
        <Kpi label="Omzet 7 hari" value="Rp 131,4 jt" />
        <Kpi label="Transaksi" value="2.119" />
        <Kpi label="Rata-rata transaksi" value="Rp 62 rb" />
        <Kpi label="Menu terlaris" value="Es Teh Tarik" />
      </div>
      <div className={`${grid} mt-3 grid-cols-1 md:grid-cols-2`}>
        <Panel title="Omzet harian (Rp juta)"><Trend data={d.fnbDaily} /></Panel>
        <Panel title="Menu terlaris (porsi/minggu)"><HBar data={d.fnbTopMenu} labelWidth={118} /></Panel>
        <Panel title="Omzet per cabang (Rp juta)"><VBar data={d.fnbBranch} highlight={(_, i) => i === 0} height={170} /></Panel>
        <Panel title="Monitoring stok bahan baku">
          <MiniTable head={["Bahan", "Stok", "Butuh 7 hari", "Status"]}
            rows={d.fnbStock.map((s) => [s.item, s.stock, s.need, <Status key={s.item} ok={s.ok}>{s.ok ? "Aman" : "Rendah"}</Status>])} />
        </Panel>
      </div>
    </Dashboard>
  );
}

export function HotelDashboard() {
  return (
    <Dashboard title="Dashboard Performa Hotel · Okt 2026">
      <div className={`${grid} grid-cols-2 lg:grid-cols-4`}>
        <Kpi label="Okupansi" value="67%" />
        <Kpi label="ADR" value="Rp 662 rb" />
        <Kpi label="RevPAR" value="Rp 443 rb" />
        <Kpi label="Pendapatan kamar" value="Rp 549 jt" />
      </div>
      <div className={`${grid} mt-3 grid-cols-1 md:grid-cols-2`}>
        <Panel title="Tren okupansi bulanan (%)"><Trend data={d.occupancy} suffix="%" /></Panel>
        <Panel title="Pendapatan kamar per tipe"><Donut data={d.roomRevenueShare} /></Panel>
        <Panel title="Okupansi per tipe kamar (%)"><VBar data={d.occupancyByType} highlight={(_, i) => i === 0} suffix="%" height={170} /></Panel>
        <Panel title="Reservasi mendatang">
          <MiniTable head={["Kode", "Tipe", "Check-in", "Malam", "Status"]}
            rows={d.reservations.map((r) => [r.code, r.type, r.checkin, r.nights, <Status key={r.code} ok={r.status === "Confirmed"}>{r.status}</Status>])} />
        </Panel>
      </div>
    </Dashboard>
  );
}

export function CoffeeCaseDashboard() {
  return (
    <Dashboard title="Dashboard Coffee Shop · Mei–Okt 2026">
      <div className={`${grid} grid-cols-2 lg:grid-cols-4`}>
        <Kpi label="Omzet 6 bulan" value="Rp 940 jt" />
        <Kpi label="Transaksi" value="19.583" />
        <Kpi label="Rata-rata transaksi" value="Rp 48 rb" />
        <Kpi label="Menu terlaris" value="Es Kopi Susu Aren" />
      </div>
      <div className={`${grid} mt-3 grid-cols-1 md:grid-cols-2`}>
        <Panel title="Omzet bulanan (Rp juta)"><VBar data={d.monthly} highlight={lastBlue} height={180} /></Panel>
        <Panel title="Kontribusi menu (% omzet)"><HBar data={d.menuShare} suffix="%" height={180} labelWidth={104} /></Panel>
        <Panel title="Transaksi per jam (rata-rata/hari)" className="md:col-span-2">
          <VBar data={d.hourly} highlight={(p) => ["17", "18", "19"].includes(p.name)} height={180} />
        </Panel>
      </div>
    </Dashboard>
  );
}

export function HotelCaseDashboard() {
  return (
    <Dashboard title="Dashboard Hotel · Mei–Okt 2026">
      <div className={`${grid} grid-cols-2 lg:grid-cols-4`}>
        <Kpi label="Okupansi Okt" value="67%" delta="+6 poin" />
        <Kpi label="ADR Okt" value="Rp 662 rb" />
        <Kpi label="RevPAR Okt" value="Rp 443 rb" />
        <Kpi label="Pendapatan kamar Okt" value="Rp 549 jt" />
      </div>
      <div className={`${grid} mt-3 grid-cols-1 md:grid-cols-2`}>
        <Panel title="Tren okupansi bulanan (%)"><Trend data={d.occupancy} suffix="%" height={180} /></Panel>
        <Panel title="Okupansi per hari (%)"><VBar data={d.occupancyByDay} highlight={(p) => p.name === "Jum" || p.name === "Sab"} suffix="%" height={180} /></Panel>
        <Panel title="Pendapatan kamar Okt (Rp juta)" className="md:col-span-2"><HBar data={d.roomRevenueOct} height={140} labelWidth={72} /></Panel>
      </div>
    </Dashboard>
  );
}
