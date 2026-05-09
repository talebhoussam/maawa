'use client';

import { toast } from '@/lib/toast';

export default function ReelsPage() {
  return (
    <div className="screen on" id="s-reels">
      <div className="page-title-row au">
        <div className="pt-head" id="t-reels-pg">📹 Reels — Travaux en Temps Réel</div>
        <button className="btn-primary sm" onClick={() => toast('📹 Créer un Reel')}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          {' '}<span id="t-create-reel-btn">Créer</span>
        </button>
      </div>
      <div id="reels-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '64px 24px', textAlign: 'center', backgroundColor: 'var(--surface)', borderRadius: 'var(--r)', border: '1px dashed var(--border)', marginTop: '24px' }}>
        <div style={{ fontSize: '48px', marginBottom: '16px' }}>🎬</div>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text)', marginBottom: '8px' }}><span data-i18n="reels_empty_title">Aucun Reel pour le moment</span></h3>
        <p style={{ color: 'var(--text2)', fontSize: '0.95rem', maxWidth: '400px', lineHeight: 1.5, marginBottom: '24px' }}>
          <span data-i18n="reels_empty_desc">Les Reels vous permettent de découvrir les réalisations de nos artisans en vidéo. Revenez plus tard ou publiez le vôtre !</span>
        </p>
        <button className="btn-primary" onClick={() => toast('📹 Créer un Reel')} style={{ borderRadius: 'var(--rx)' }}>
          Créer votre premier Reel
        </button>
      </div>
    </div>
  );
}
