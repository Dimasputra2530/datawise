"use client";
import type { ReactNode } from "react";
import {
  Bar, BarChart, Cell, LabelList, Line, LineChart, Pie, PieChart, ResponsiveContainer, XAxis, YAxis,
} from "recharts";

type Point = { name: string; v: number };
const BLUE = "#1970C9";
const MUTED = "#B9C6DA";
const AXIS = { fontSize: 11, fill: "#5B6B85" };
const label = { fontSize: 11, fill: "#0B2348", fontWeight: 600 };

export function Panel({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={`min-w-0 rounded-xl border border-line bg-white p-4 ${className}`}>
      <h4 className="mb-2 text-[13px] font-bold text-navy">{title}</h4>
      {children}
    </div>
  );
}

export function Kpi({ label: l, value, delta }: { label: string; value: string; delta?: string }) {
  return (
    <div className="min-w-0 rounded-xl border border-line bg-white px-4 py-3">
      <p className="truncate text-xs text-muted">{l}</p>
      <div className="mt-1 flex items-baseline justify-between gap-2">
        <p className="truncate text-lg font-bold text-navy">{value}</p>
        {delta && <span className="text-xs font-semibold text-emerald-600">{delta}</span>}
      </div>
    </div>
  );
}

export function Dashboard({ title, children, note = true }: { title: string; children: ReactNode; note?: boolean }) {
  return (
    <div className="rounded-2xl border border-line bg-soft p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-bold text-navy sm:text-base">{title}</h3>
        <span className="inline-flex rounded-full bg-navy px-3 py-1 text-[11px] font-semibold text-white">Illustrative Mockup · Synthetic Data</span>
      </div>
      {children}
      {note && <p className="mt-3 text-xs italic text-muted">Data sintetis untuk demonstrasi, bukan data klien.</p>}
    </div>
  );
}

export function VBar({ data, height = 190, highlight, suffix = "" }: { data: Point[]; height?: number; highlight: (p: Point, i: number) => boolean; suffix?: string }) {
  return (
    <div style={{ height }} role="img" aria-label="Diagram batang data ilustrasi">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 18, right: 4, left: 4, bottom: 0 }}>
          <XAxis dataKey="name" tick={AXIS} tickLine={false} axisLine={{ stroke: "#DCE3EE" }} interval={0} />
          <YAxis hide domain={[0, "dataMax"]} />
          <Bar dataKey="v" radius={[3, 3, 0, 0]} isAnimationActive={false}>
            {data.map((p, i) => <Cell key={p.name} fill={highlight(p, i) ? BLUE : MUTED} />)}
            <LabelList dataKey="v" position="top" formatter={(v: number) => `${v}${suffix}`} style={label} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function HBar({ data, height = 190, suffix = "", labelWidth = 110 }: { data: Point[]; height?: number; suffix?: string; labelWidth?: number }) {
  return (
    <div style={{ height }} role="img" aria-label="Diagram batang horizontal data ilustrasi">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 0, right: 34, left: 0, bottom: 0 }}>
          <XAxis type="number" hide domain={[0, "dataMax"]} />
          <YAxis type="category" dataKey="name" width={labelWidth} tick={AXIS} tickLine={false} axisLine={{ stroke: "#DCE3EE" }} interval={0} />
          <Bar dataKey="v" radius={[0, 3, 3, 0]} barSize={18} isAnimationActive={false}>
            {data.map((p, i) => <Cell key={p.name} fill={i === 0 ? BLUE : MUTED} />)}
            <LabelList dataKey="v" position="right" formatter={(v: number) => `${v}${suffix}`} style={label} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function Trend({ data, height = 190, suffix = "" }: { data: Point[]; height?: number; suffix?: string }) {
  return (
    <div style={{ height }} role="img" aria-label="Grafik garis data ilustrasi">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 22, right: 16, left: 16, bottom: 0 }}>
          <XAxis dataKey="name" tick={AXIS} tickLine={false} axisLine={{ stroke: "#DCE3EE" }} interval={0} />
          <YAxis hide domain={["dataMin - 8", "dataMax + 4"]} />
          <Line type="linear" dataKey="v" stroke={BLUE} strokeWidth={2.5} dot={{ r: 4, fill: BLUE, stroke: BLUE }} isAnimationActive={false}>
            <LabelList dataKey="v" position="top" formatter={(v: number) => `${v}${suffix}`} style={label} />
          </Line>
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

const DONUT = ["#0B2348", "#1970C9", "#22B8E8"];
type LabelProps = { cx: number; cy: number; midAngle: number; innerRadius: number; outerRadius: number; value: number };
function DonutLabel({ cx, cy, midAngle, innerRadius, outerRadius, value }: LabelProps) {
  const r = (innerRadius + outerRadius) / 2;
  const a = (-midAngle * Math.PI) / 180;
  return (
    <text x={cx + r * Math.cos(a)} y={cy + r * Math.sin(a)} fill="#fff" fontSize={11} fontWeight={700} textAnchor="middle" dominantBaseline="central">{value}%</text>
  );
}
export function Donut({ data, height = 190 }: { data: Point[]; height?: number }) {
  return (
    <div className="flex items-center gap-3" style={{ height }} role="img" aria-label="Diagram donat pendapatan kamar per tipe">
      <div className="h-full min-w-0 flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="v" nameKey="name" innerRadius="52%" outerRadius="92%" startAngle={90} endAngle={-270} stroke="#fff" isAnimationActive={false}
              label={DonutLabel} labelLine={false}>
              {data.map((p, i) => <Cell key={p.name} fill={DONUT[i % 3]} />)}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
      <ul className="space-y-1.5 pr-1 text-xs text-muted">
        {data.map((p, i) => (
          <li key={p.name} className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-sm" style={{ background: DONUT[i % 3] }} />{p.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function MiniTable({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[280px] text-left text-xs">
        <thead>
          <tr className="bg-navy text-white">{head.map((h) => <th key={h} className="px-2.5 py-2 font-semibold">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-line last:border-0">
              {r.map((c, j) => <td key={j} className="px-2.5 py-2 text-ink">{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export const Status = ({ ok, children }: { ok: boolean; children: ReactNode }) => (
  <span className={`font-bold ${ok ? "text-emerald-600" : "text-amber-600"}`}>{children}</span>
);
