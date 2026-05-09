'use client';

export default function AdminVerificationPage() {
  return (
    <div className="page on" id="page-verification">
      <div className="page-header au">
        <div>
          <div className="page-h1" data-i18n="pt_verification">Vérification NIN 🪪</div>
          <div className="page-sub" data-i18n="pt_verification_sub">0 dossiers en attente · SLA 24h</div>
        </div>
        <div className="btn-row">
          <span className="badge badge-green" style={{ fontSize: '.8rem', padding: '6px 12px' }}>✓ 0 en attente</span>
        </div>
      </div>

      <div className="grid-2 au1">
        <div className="card">
          <div className="card-header">
            <div className="card-title" data-i18n="nin_queue">File d&apos;attente</div>
          </div>
          <div className="card-body" style={{ padding: '30px', textAlign: 'center', color: 'var(--text3)' }}>
            ✅ Aucune vérification NIN en attente. Toutes les demandes ont été traitées.
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div className="card">
            <div className="card-header">
              <div className="card-title" data-i18n="nin_stats_today">Statistiques du jour</div>
            </div>
            <div className="card-body">
              <div className="mini-bar-row">
                <div className="mini-bar-label">Approuvés</div>
                <div className="mini-bar-track"><div className="mini-bar-fill" style={{ width: '0%', background: 'var(--gn)' }}></div></div>
                <div className="mini-bar-val">0</div>
              </div>
              <div className="mini-bar-row">
                <div className="mini-bar-label">Rejetés</div>
                <div className="mini-bar-track"><div className="mini-bar-fill" style={{ width: '0%', background: 'var(--rd)' }}></div></div>
                <div className="mini-bar-val">0</div>
              </div>
              <div className="mini-bar-row">
                <div className="mini-bar-label">En attente</div>
                <div className="mini-bar-track"><div className="mini-bar-fill" style={{ width: '0%', background: 'var(--or)' }}></div></div>
                <div className="mini-bar-val">0</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
