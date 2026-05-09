'use client';

export default function AdminDisputesPage() {
  return (
    <div className="page on" id="page-disputes">
      <div className="page-header au">
        <div>
          <div className="page-h1" data-i18n="pt_disputes">Résolution Litiges ⚖️</div>
          <div className="page-sub" data-i18n="pt_disputes_sub">0 litiges actifs · Aucun en cours</div>
        </div>
      </div>

      <div className="stat-row au1">
        <div className="stat-mini"><div className="stat-mini-v" style={{ color: 'var(--rd)' }}>0</div><div className="stat-mini-l">Ouverts</div></div>
        <div className="stat-mini"><div className="stat-mini-v" style={{ color: 'var(--or)' }}>0</div><div className="stat-mini-l">En médiation</div></div>
        <div className="stat-mini"><div className="stat-mini-v" style={{ color: 'var(--pu)' }}>0</div><div className="stat-mini-l">Escaladé légal</div></div>
        <div className="stat-mini"><div className="stat-mini-v" style={{ color: 'var(--gn)' }}>—</div><div className="stat-mini-l">Délai moyen résolution</div></div>
        <div className="stat-mini"><div className="stat-mini-v" style={{ color: 'var(--gn)' }}>—</div><div className="stat-mini-l">Taux résolution amiable</div></div>
      </div>

      <div className="card au2">
        <div className="card-header">
          <div className="card-title">Litiges actifs</div>
        </div>
        <div className="card-body" style={{ padding: '40px', textAlign: 'center', color: 'var(--text3)' }}>
          ✅ Aucun litige ouvert. Tous les conflits sont résolus.
        </div>
      </div>
    </div>
  );
}
