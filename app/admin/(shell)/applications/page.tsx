'use client';

import { toast } from '@/lib/toast';

const openModal = (id: string) => {
  if (typeof document === 'undefined') return;
  document.getElementById(id)?.classList.add('on');
};

export default function AdminApplicationsPage() {
  return (
    <div className="page on" id="page-applications">
      <div className="page-header au">
        <div>
          <div id="pt-applications" className="page-h1" data-i18n="pt_applications">Candidatures Artisans 🔧</div>
          <div id="pt-applications-sub" className="page-sub" data-i18n="pt_applications_sub">0 nouvelles candidatures · Approbation sous 24–48h</div>
        </div>
        <div className="btn-row">
          <span className="badge badge-green" style={{ fontSize: '.76rem', padding: '5px 11px' }}>✓ 0 en attente</span>
          <button className="btn btn-primary" onClick={() => openModal('create-artisan-modal')}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Créer un artisan
          </button>
        </div>
      </div>

      <div className="tab-group-bar au1">
        <button className="tgb-btn on" onClick={() => {}}>⏳ En attente (0)</button>
        <button className="tgb-btn" onClick={() => {}}>✅ Approuvées (0)</button>
        <button className="tgb-btn" onClick={() => {}}>❌ Rejetées (0)</button>
      </div>

      <div className="card au2">
        <div className="card-body" style={{ padding: '40px', textAlign: 'center', color: 'var(--text3)' }}>
          Aucune candidature en attente. Les nouvelles demandes d&apos;artisans apparaîtront ici automatiquement.
        </div>
      </div>
    </div>
  );
}
