'use client';

import { toast } from '@/lib/toast';

const openModal = (id: string) => {
  if (typeof document === 'undefined') return;
  document.getElementById(id)?.classList.add('on');
};

export default function AdminModerationPage() {
  return (
    <div className="page on" id="page-moderation">
      <div className="page-header au">
        <div>
          <div className="page-h1" data-i18n="pt_moderation">Modération Contenu 🛡️</div>
          <div className="page-sub" data-i18n="pt_moderation_sub">0 éléments signalés · Aucun à traiter</div>
        </div>
      </div>

      <div className="tabs au1">
        <div className="tab on" onClick={() => {}}>Tous (0)</div>
        <div className="tab" onClick={() => {}}>Posts (0)</div>
        <div className="tab" onClick={() => {}}>Reels (0)</div>
        <div className="tab" onClick={() => {}}>Profils (0)</div>
      </div>

      <div className="card au2">
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Type</th>
                <th>Auteur</th>
                <th data-i18n="th_reporter">Signalé par</th>
                <th data-i18n="th_reason">Raison</th>
                <th data-i18n="th_ai_score">Score IA</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={7} style={{ textAlign: 'center', padding: '30px', color: 'var(--text3)' }}>
                  ✅ Aucun contenu signalé. La plateforme est propre.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
