'use client';

import { toast } from '@/lib/toast';

// Wilaya data verbatim from L9965-9984 of source.
type Wilaya = { name: string; code: string; missions: number };
const WILAYAS: Wilaya[] = [
  { name: 'Alger',       code: '16', missions: 5841 },
  { name: 'Oran',        code: '31', missions: 2108 },
  { name: 'Constantine', code: '25', missions: 1247 },
  { name: 'Annaba',      code: '23', missions: 892 },
  { name: 'Béjaïa',      code: '06', missions: 784 },
  { name: 'Tizi-Ouzou',  code: '15', missions: 671 },
  { name: 'Sétif',       code: '19', missions: 543 },
  { name: 'Blida',       code: '09', missions: 438 },
  { name: 'Batna',       code: '05', missions: 329 },
  { name: 'Sidi-Bel',    code: '22', missions: 215 },
  { name: 'Biskra',      code: '07', missions: 188 },
  { name: 'Chlef',       code: '02', missions: 142 },
  { name: 'Médéa',       code: '26', missions: 118 },
  { name: 'Mostaganem',  code: '27', missions: 96 },
  { name: 'Tlemcen',     code: '13', missions: 89 },
  { name: 'Skikda',      code: '21', missions: 74 },
  { name: 'Guelma',      code: '24', missions: 58 },
  { name: 'Jijel',       code: '18', missions: 42 },
];

const MAX = Math.max(...WILAYAS.map(w => w.missions));

const fmtMissions = (n: number) => n >= 1000 ? (n / 1000).toFixed(1) + 'K' : n.toString();
// Source uses .toLocaleString() — in the browser w/ French locale that yields "5 841" (NBSP).
// We pin fr-FR explicitly so SSR matches client output regardless of Node default locale.
const fmtFull = (n: number) => n.toLocaleString('fr-FR');

export default function AdminHeatmapPage() {
  const sorted = [...WILAYAS].sort((a, b) => b.missions - a.missions).slice(0, 10);

  return (
    <div className="page on" id="page-heatmap">
      <div className="page-header au">
        <div>
          <div id="pt-heatmap" className="page-h1" data-i18n="pt_heatmap">🗺️ Carte des Missions par Wilaya</div>
          <div id="pt-heatmap-sub" className="page-sub" data-i18n="pt_heatmap_sub">Volume de missions — Algérie · Mise à jour quotidienne</div>
        </div>
        <select className="select" defaultValue="Mars 2026">
          <option>Mars 2026</option>
          <option>Fév 2026</option>
          <option>Jan 2026</option>
        </select>
      </div>

      <div className="grid-2 au1">
        <div className="card">
          <div className="card-header">
            <div className="card-title">🇩🇿 Intensité des missions</div>
          </div>
          <div className="card-body">
            <div style={{ fontSize: '.76rem', color: 'var(--text3)', marginBottom: '10px' }}>
              Plus foncé = volume élevé · Cliquer pour détails
            </div>

            {/* Heatmap (rendered server-side from WILAYAS — source uses renderHeatmap JS) */}
            <div className="wilaya-heatmap" id="wilaya-heatmap">
              {WILAYAS.map(w => {
                const ratio = w.missions / MAX;
                const alpha = Math.max(0.12, ratio);
                const textColor = ratio > 0.45 ? '#fff' : 'var(--text2)';
                const bg = `rgba(0,144,217,${alpha})`;
                return (
                  <div
                    key={w.code}
                    className="wh-cell"
                    style={{ background: bg, color: textColor }}
                    title={`${w.name} — ${fmtFull(w.missions)} missions`}
                    onClick={() => toast(`📍 ${w.name} : ${fmtFull(w.missions)} missions`)}
                  >
                    {w.code}
                    <br />
                    <span style={{ fontSize: '.55rem', opacity: 0.85 }}>{fmtMissions(w.missions)}</span>
                  </div>
                );
              })}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '12px', fontSize: '.7rem', color: 'var(--text3)' }}>
              <span>Faible</span>
              <div style={{ flex: 1, height: '8px', borderRadius: '4px', background: 'linear-gradient(90deg,var(--b100),var(--b400),var(--b700))' }}></div>
              <span>Élevé</span>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title">📊 Top 10 Wilayas</div>
          </div>
          <div className="card-body" id="wilaya-rankings">
            {sorted.map((w, i) => {
              const pct = Math.round((w.missions / 5841) * 100);
              return (
                <div className="mini-bar-row" key={w.code}>
                  <div className="mini-bar-label">{i + 1}. {w.name}</div>
                  <div className="mini-bar-track">
                    <div className="mini-bar-fill" style={{ width: pct + '%', background: 'var(--b500)' }}></div>
                  </div>
                  <div className="mini-bar-val">{fmtFull(w.missions)}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
