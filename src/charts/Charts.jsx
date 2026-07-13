import {
  Chart as ChartJS, CategoryScale, LinearScale, RadialLinearScale, BarElement,
  LineElement, PointElement, ArcElement, Filler, Tooltip,
} from 'chart.js';
import { Bar, Line, Doughnut, Radar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, RadialLinearScale, BarElement, LineElement, PointElement, ArcElement, Filler, Tooltip);

const v = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

const baseTooltip = () => ({
  enabled: true,
  backgroundColor: v('--navy'),
  titleFont: { family: 'Inter', size: 12, weight: '600' },
  bodyFont: { family: 'Inter', size: 12 },
  padding: 10,
  cornerRadius: 9,
  displayColors: false,
  caretSize: 5,
});

const baseScales = () => ({
  x: {
    grid: { display: false },
    border: { color: v('--chart-grid') },
    ticks: { color: v('--chart-tick'), font: { family: 'Inter', size: 11 } },
  },
  y: {
    grid: { color: v('--chart-grid'), drawTicks: false },
    border: { display: false },
    ticks: { color: v('--chart-tick'), font: { family: 'Inter', size: 11 }, padding: 8 },
  },
});

const anim = { duration: 900, easing: 'easeOutQuart' };

/* ---------- Monthly turnover (single-series bar) ---------- */
export function TurnoverBar({ months, values }) {
  return (
    <Bar
      data={{
        labels: months,
        datasets: [{
          data: values,
          backgroundColor: v('--s1'),
          hoverBackgroundColor: v('--s1'),
          borderRadius: { topLeft: 4, topRight: 4 },
          borderSkipped: 'bottom',
          maxBarThickness: 22,
          categoryPercentage: 0.7,
        }],
      }}
      options={{
        responsive: true, maintainAspectRatio: false, animation: anim,
        plugins: {
          tooltip: { ...baseTooltip(), callbacks: { label: (c) => ` GST-verified turnover: ₹${c.parsed.y.toFixed(1)} L` } },
        },
        scales: {
          ...baseScales(),
          y: { ...baseScales().y, ticks: { ...baseScales().y.ticks, callback: (val) => `₹${val}L` } },
        },
      }}
    />
  );
}

/* ---------- Cash inflow vs outflow (2 lines) ---------- */
export function CashflowLines({ months, inflow, outflow }) {
  const mk = (data, color, fill) => ({
    data, borderColor: color, borderWidth: 2, pointRadius: 0, pointHoverRadius: 5,
    pointHoverBackgroundColor: color, pointHoverBorderColor: v('--surface-solid'), pointHoverBorderWidth: 2,
    tension: 0.35, fill,
  });
  return (
    <Line
      data={{
        labels: months,
        datasets: [
          { label: 'Inflow', ...mk(inflow, v('--s2'), { target: 'origin', above: 'rgba(13,138,99,0.07)' }) },
          { label: 'Outflow', ...mk(outflow, v('--s3'), false) },
        ],
      }}
      options={{
        responsive: true, maintainAspectRatio: false, animation: anim,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          tooltip: { ...baseTooltip(), displayColors: true, boxPadding: 4, callbacks: { label: (c) => ` ${c.dataset.label}: ₹${c.parsed.y.toFixed(1)} L` } },
        },
        scales: {
          ...baseScales(),
          y: { ...baseScales().y, ticks: { ...baseScales().y.ticks, callback: (val) => `₹${val}L` } },
        },
      }}
    />
  );
}

/* ---------- Risk gauge (half doughnut + needle) ---------- */
const needle = {
  id: 'needle',
  afterDatasetsDraw(chart) {
    const { score } = chart.options.plugins.needle || {};
    if (score == null) return;
    const { ctx } = chart;
    const meta = chart.getDatasetMeta(0);
    if (!meta.data[0]) return;
    const { x, y, innerRadius, outerRadius } = meta.data[0];
    const angle = Math.PI * (score / 1000) - Math.PI; // -180° → 0°
    const len = (innerRadius + outerRadius) / 2;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.strokeStyle = v('--ink');
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(len - 6, 0); ctx.stroke();
    ctx.fillStyle = v('--ink');
    ctx.beginPath(); ctx.arc(0, 0, 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = v('--surface-solid');
    ctx.beginPath(); ctx.arc(0, 0, 2.6, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  },
};

export function RiskGauge({ score }) {
  return (
    <Doughnut
      data={{
        labels: ['Decline (<540)', 'Review (540–699)', 'Approve (700+)'],
        datasets: [{
          data: [540, 160, 300],
          backgroundColor: [v('--s4'), v('--s3'), v('--s2')],
          borderColor: v('--surface-solid'),
          borderWidth: 2,
          borderRadius: 3,
        }],
      }}
      options={{
        responsive: true, maintainAspectRatio: false,
        rotation: -90, circumference: 180, cutout: '68%',
        animation: anim,
        plugins: {
          needle: { score },
          tooltip: { ...baseTooltip(), callbacks: { label: (c) => ` ${c.label}` } },
        },
      }}
      plugins={[needle]}
    />
  );
}

/* ---------- SHAP waterfall (horizontal floating bars) ---------- */
export function ShapWaterfall({ drivers, base, final }) {
  let run = base;
  const rows = [
    { label: `Cohort base`, range: [0, base], color: v('--chart-tick'), delta: null },
    ...drivers.map((d) => {
      const start = run;
      run += d.value;
      return { label: d.label, range: [Math.min(start, run), Math.max(start, run)], color: d.value >= 0 ? v('--s2') : v('--s4'), delta: d.value };
    }),
    { label: `FlowScore`, range: [0, final], color: v('--s1'), delta: null },
  ];
  return (
    <Bar
      data={{
        labels: rows.map((r) => r.label),
        datasets: [{
          data: rows.map((r) => r.range),
          backgroundColor: rows.map((r) => r.color),
          borderRadius: 4,
          borderSkipped: false,
          maxBarThickness: 14,
        }],
      }}
      options={{
        indexAxis: 'y',
        responsive: true, maintainAspectRatio: false, animation: anim,
        plugins: {
          tooltip: {
            ...baseTooltip(),
            callbacks: {
              label: (c) => {
                const r = rows[c.dataIndex];
                return r.delta == null ? ` Score: ${r.range[1]}` : ` Contribution: ${r.delta > 0 ? '+' : ''}${r.delta} pts`;
              },
            },
          },
        },
        scales: {
          x: {
            min: 500, max: 850,
            grid: { color: v('--chart-grid'), drawTicks: false },
            border: { display: false },
            ticks: { color: v('--chart-tick'), font: { family: 'Inter', size: 11 } },
          },
          y: {
            grid: { display: false },
            border: { display: false },
            ticks: { color: v('--ink-2'), font: { family: 'Inter', size: 11.5 } },
          },
        },
      }}
    />
  );
}

/* ---------- Radar: applicant vs peer median ---------- */
export function RadarCompare({ axes, applicant, peer }) {
  return (
    <Radar
      data={{
        labels: axes,
        datasets: [
          {
            label: 'Sharma Textiles', data: applicant,
            borderColor: v('--s1'), borderWidth: 2,
            backgroundColor: 'rgba(42, 99, 201, 0.12)',
            pointRadius: 3, pointBackgroundColor: v('--s1'),
          },
          {
            label: 'Peer median', data: peer,
            borderColor: v('--chart-tick'), borderWidth: 2, borderDash: [5, 4],
            backgroundColor: 'transparent',
            pointRadius: 2.5, pointBackgroundColor: v('--chart-tick'),
          },
        ],
      }}
      options={{
        responsive: true, maintainAspectRatio: false, animation: anim,
        plugins: { tooltip: { ...baseTooltip(), displayColors: true, boxPadding: 4 } },
        scales: {
          r: {
            min: 0, max: 100,
            grid: { color: v('--chart-grid') },
            angleLines: { color: v('--chart-grid') },
            pointLabels: { color: v('--ink-2'), font: { family: 'Inter', size: 10.5 } },
            ticks: { display: false, stepSize: 25 },
          },
        },
      }}
    />
  );
}

/* ---------- Peer percentile (cohort density + marker) ---------- */
const pctMarker = {
  id: 'pctMarker',
  afterDatasetsDraw(chart) {
    const cfg = chart.options.plugins.pctMarker;
    if (!cfg) return;
    const { ctx, chartArea, scales } = chart;
    const x = scales.x.getPixelForValue(cfg.index);
    ctx.save();
    ctx.strokeStyle = v('--amber');
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 4]);
    ctx.beginPath(); ctx.moveTo(x, chartArea.top + 14); ctx.lineTo(x, chartArea.bottom); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = v('--amber');
    ctx.font = '600 11px Inter';
    ctx.textAlign = 'center';
    ctx.fillText(cfg.label, x, chartArea.top + 6);
    ctx.restore();
  },
};

export function PeerPercentile({ percentile, score }) {
  // Smooth cohort score density (illustrative shape)
  const xs = Array.from({ length: 41 }, (_, i) => 400 + i * 10);
  const dens = xs.map((s) => Math.exp(-Math.pow((s - 660) / 95, 2)) + 0.35 * Math.exp(-Math.pow((s - 780) / 55, 2)));
  const idx = xs.findIndex((s) => s >= score);
  return (
    <Line
      data={{
        labels: xs.map((s) => (s % 100 === 0 ? String(s) : '')),
        datasets: [{
          data: dens,
          borderColor: v('--s1'), borderWidth: 2, pointRadius: 0,
          fill: { target: 'origin', above: 'rgba(42, 99, 201, 0.10)' },
          tension: 0.4,
        }],
      }}
      options={{
        responsive: true, maintainAspectRatio: false, animation: anim,
        plugins: {
          pctMarker: { index: idx, label: `742 · P${percentile}` },
          tooltip: { enabled: false },
        },
        scales: {
          x: {
            grid: { display: false }, border: { color: v('--chart-grid') },
            ticks: { color: v('--chart-tick'), font: { family: 'Inter', size: 11 }, autoSkip: false, maxRotation: 0 },
          },
          y: { display: false },
        },
      }}
      plugins={[pctMarker]}
    />
  );
}

/* ---------- Portfolio charts ---------- */
export function DisbursalBars({ months, values }) {
  return (
    <Bar
      data={{
        labels: months,
        datasets: [{
          data: values, backgroundColor: v('--s1'),
          borderRadius: { topLeft: 4, topRight: 4 }, borderSkipped: 'bottom', maxBarThickness: 26, categoryPercentage: 0.68,
        }],
      }}
      options={{
        responsive: true, maintainAspectRatio: false, animation: anim,
        plugins: { tooltip: { ...baseTooltip(), callbacks: { label: (c) => ` Disbursed: ₹${c.parsed.y} Cr` } } },
        scales: { ...baseScales(), y: { ...baseScales().y, ticks: { ...baseScales().y.ticks, callback: (val) => `₹${val}Cr` } } },
      }}
    />
  );
}

export function NpaTrendLine({ months, values }) {
  return (
    <Line
      data={{
        labels: months,
        datasets: [{
          data: values, borderColor: v('--s2'), borderWidth: 2,
          pointRadius: 3, pointBackgroundColor: v('--s2'), tension: 0.35,
          fill: { target: 'origin', above: 'rgba(13,138,99,0.06)' },
        }],
      }}
      options={{
        responsive: true, maintainAspectRatio: false, animation: anim,
        plugins: { tooltip: { ...baseTooltip(), callbacks: { label: (c) => ` Gross NPA: ${c.parsed.y}%` } } },
        scales: {
          ...baseScales(),
          y: { ...baseScales().y, min: 0, max: 4, ticks: { ...baseScales().y.ticks, callback: (val) => `${val}%` } },
        },
      }}
    />
  );
}

export function SectorBars({ sectors }) {
  return (
    <Bar
      data={{
        labels: sectors.map((s) => s.name),
        datasets: [{
          data: sectors.map((s) => s.share), backgroundColor: v('--s1'),
          borderRadius: 4, borderSkipped: false, maxBarThickness: 13,
        }],
      }}
      options={{
        indexAxis: 'y',
        responsive: true, maintainAspectRatio: false, animation: anim,
        plugins: { tooltip: { ...baseTooltip(), callbacks: { label: (c) => ` ${c.parsed.x}% of AUM` } } },
        scales: {
          x: { grid: { color: v('--chart-grid'), drawTicks: false }, border: { display: false }, ticks: { color: v('--chart-tick'), font: { family: 'Inter', size: 11 }, callback: (val) => `${val}%` } },
          y: { grid: { display: false }, border: { display: false }, ticks: { color: v('--ink-2'), font: { family: 'Inter', size: 11.5 } } },
        },
      }}
    />
  );
}
