'use client';

import { toast } from '@/lib/toast';

const openCreateAdModal = () => {
  if (typeof document === 'undefined') return;
  document.getElementById('create-ad-modal')?.classList.add('on');
};

// Demo ads from L9772-9793 of source. Rendered statically in place of renderAdsList().
type Ad = {
  id: string;
  title: string;       // FR title (lang-switched at runtime in source; we render the FR one)
  cta: string;
  emoji: string;
  status: 'active' | 'paused' | 'scheduled' | 'expired';
  placement: string;
  audience: string;
  impressions: number;
  clicks: number;
  budget: number;
};

const ADS: Ad[] = [
  { id: 'demo-1', title: 'Maawa Pro — Devenez un artisan Elite',          cta: 'Découvrir →',   emoji: '🚀', status: 'active',    placement: 'Fil',          audience: 'Artisans', impressions: 47200,  clicks: 1241, budget: 25000 },
  { id: 'demo-2', title: 'Chargily Pay — Paiement sécurisé DZ',           cta: 'En savoir plus', emoji: '💳', status: 'active',    placement: 'Explore',      audience: 'Tous',     impressions: 28900,  clicks: 892,  budget: 18000 },
  { id: 'demo-3', title: 'Maawa Academy — Formation gratuite',            cta: 'Commencer →',   emoji: '🎓', status: 'scheduled', placement: 'Fil+Explore', audience: 'Artisans', impressions: 0,      clicks: 0,    budget: 12000 },
  { id: 'demo-4', title: 'Promo Ramadan — 20% sur toutes les missions',   cta: 'Profiter →',    emoji: '🌙', status: 'paused',    placement: 'Fil',          audience: 'Clients',  impressions: 61400,  clicks: 3210, budget: 30000 },
  { id: 'demo-5', title: 'Maawa Rewards — Gagnez des Coins',              cta: 'Participer →',  emoji: '🪙', status: 'expired',   placement: 'Fil+Explore', audience: 'Tous',     impressions: 103200, clicks: 4180, budget: 40000 },
];

const STATUS_MAP: Record<Ad['status'], { label: string; cls: string; previewCls: string }> = {
  active:    { label: '● Actif',     cls: 'ad-active',    previewCls: 'status-active' },
  paused:    { label: '⏸ Pausé',     cls: 'ad-paused',    previewCls: 'status-paused' },
  scheduled: { label: '📅 Programmé', cls: 'ad-scheduled', previewCls: 'status-scheduled' },
  expired:   { label: '⏱ Expiré',    cls: 'ad-expired',   previewCls: 'status-expired' },
};

const fmtNum = (n: number) => {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M';
  if (n >= 1_000)     return (n / 1_000).toFixed(1) + 'K';
  return n.toLocaleString();
};

export default function AdminAdsPage() {
  return (
    <div className="page on" id="page-ads">
      <div className="page-header au">
        <div>
          <div id="pt-ads" className="page-h1" data-i18n="pt_ads">📣 Publicités / Ads</div>
          <div id="pt-ads-sub" className="page-sub" data-i18n="pt_ads_sub">Gérer les espaces publicitaires · Super Admin &amp; Manager</div>
        </div>
        <div className="btn-row">
          <button className="btn btn-ghost" onClick={() => toast('📊 Export campagnes CSV…')}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            <span data-i18n="btn_export">Exporter</span>
          </button>
          <button className="btn btn-primary" onClick={openCreateAdModal}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            <span data-i18n="ads_create_btn">Créer une publicité</span>
          </button>
        </div>
      </div>

      {/* KPI stats row */}
      <div className="stat-row au1" id="ads-stats-row">
        <div className="stat-mini"><div className="stat-mini-v" style={{ color: 'var(--gn)' }} id="ads-stat-active">3</div><div className="stat-mini-l" data-i18n="ads_stat_active">Actives</div></div>
        <div className="stat-mini"><div className="stat-mini-v" style={{ color: 'var(--pu)' }} id="ads-stat-scheduled">1</div><div className="stat-mini-l" data-i18n="ads_stat_scheduled">Programmées</div></div>
        <div className="stat-mini"><div className="stat-mini-v" style={{ color: 'var(--text3)' }} id="ads-stat-expired">2</div><div className="stat-mini-l" data-i18n="ads_stat_expired">Expirées</div></div>
        <div className="stat-mini"><div className="stat-mini-v" style={{ color: 'var(--or)' }} id="ads-stat-impressions">124K</div><div className="stat-mini-l" data-i18n="ads_stat_impressions">Impressions</div></div>
        <div className="stat-mini"><div className="stat-mini-v" style={{ color: 'var(--b500)' }} id="ads-stat-clicks">2 841</div><div className="stat-mini-l" data-i18n="ads_stat_clicks">Clics</div></div>
        <div className="stat-mini"><div className="stat-mini-v" style={{ color: 'var(--gn)' }} id="ads-stat-ctr">2.3%</div><div className="stat-mini-l" data-i18n="ads_stat_ctr">CTR moyen</div></div>
      </div>

      {/* Filter bar */}
      <div className="filter-bar au2" style={{ marginBottom: '14px' }}>
        <input className="input" type="text" placeholder="Rechercher une publicité…" id="ads-search" style={{ maxWidth: '260px' }} />
        <select className="select" id="ads-filter-status" defaultValue="">
          <option value="">Tous les statuts</option>
          <option value="active">● Actives</option>
          <option value="scheduled">📅 Programmées</option>
          <option value="paused">⏸ Pausées</option>
          <option value="expired">⏱ Expirées</option>
        </select>
        <select className="select" id="ads-filter-placement" defaultValue="">
          <option value="">Tous les placements</option>
          <option value="Fil">Fil d'actualité</option>
          <option value="Explore">Explore</option>
          <option value="Fil+Explore">Fil + Explore</option>
        </select>
      </div>

      {/* Ads grid (statically rendered from ADS demo data — source uses renderAdsList JS) */}
      <div className="ads-grid au3" id="ads-list">
        {ADS.map(ad => {
          const info = STATUS_MAP[ad.status];
          const ctr = ad.impressions > 0 ? ((ad.clicks / ad.impressions) * 100).toFixed(2) : '0.00';
          const ctrNum = parseFloat(ctr);
          const ctrPct = ad.impressions > 0 ? Math.min(ctrNum * 12, 100) : 0;
          let ctrColor = ad.impressions === 0
            ? 'var(--text3)'
            : ctrNum >= 3 ? 'var(--gn)'
            : ctrNum >= 1 ? 'var(--or)'
            : 'var(--rd)';
          const isPausable = ad.status === 'active' || ad.status === 'paused';
          return (
            <div className="ad-mgmt-card" key={ad.id}>
              <div className={'ad-preview-img ' + info.previewCls}>
                <span style={{ position: 'relative', zIndex: 1, filter: 'drop-shadow(0 2px 8px rgba(0,0,0,.4))' }}>{ad.emoji}</span>
                <span className="ad-preview-placement">{ad.placement}</span>
              </div>
              <div className="ad-mgmt-body">
                <span className={'ad-status-badge ' + info.cls}>{info.label}</span>
                <div className="ad-card-title">{ad.title}</div>
                <div className="ad-card-meta">
                  <span>🎯 {ad.audience}</span>
                  <span className="ad-card-meta-sep">·</span>
                  <span>💰 {fmtNum(ad.budget)} DZD</span>
                </div>
                <div className="ad-metrics">
                  <div className="ad-metric"><div className="ad-metric-val">{fmtNum(ad.impressions)}</div><div className="ad-metric-lbl">Vues</div></div>
                  <div className="ad-metric"><div className="ad-metric-val">{fmtNum(ad.clicks)}</div><div className="ad-metric-lbl">Clics</div></div>
                  <div className="ad-metric"><div className="ad-metric-val" style={{ color: ctrColor }}>{ctr}%</div><div className="ad-metric-lbl">CTR</div></div>
                </div>
                <div className="ad-ctr-bar">
                  <div className="ad-ctr-label"><span>Taux de clic</span><strong style={{ color: ctrColor }}>{ctr}%</strong></div>
                  <div className="ad-ctr-track">
                    <div className="ad-ctr-fill" style={{ width: ctrPct + '%', background: ctrColor }}></div>
                  </div>
                </div>
                <div className="ad-card-actions">
                  {isPausable && (
                    <button className="btn btn-ghost btn-sm" onClick={() => toast('🔄 Statut publicité mis à jour')}>
                      {ad.status === 'active' ? '⏸ Pause' : '▶ Activer'}
                    </button>
                  )}
                  <button className="btn btn-ghost btn-sm" onClick={() => toast('✏️ ' + ad.title.slice(0, 30) + '…')}>✏️ Modifier</button>
                  <button className="btn btn-red btn-sm" style={{ marginLeft: 'auto' }} onClick={() => toast('🗑️ Publicité supprimée')}>🗑</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty state (hidden by default) */}
      <div className="empty-state" id="ads-empty" style={{ display: 'none' }}>
        <div className="empty-icon">📣</div>
        <div className="empty-msg" data-i18n="ads_empty_title">Aucune publicité trouvée</div>
        <div className="empty-sub" data-i18n="ads_empty_sub">Créez votre première campagne publicitaire</div>
        <button className="btn btn-primary" style={{ marginTop: '14px' }} onClick={openCreateAdModal}>
          <span data-i18n="ads_create_btn">Créer une publicité</span>
        </button>
      </div>
    </div>
  );
}
