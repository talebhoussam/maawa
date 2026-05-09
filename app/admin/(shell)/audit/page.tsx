'use client';

import { toast } from '@/lib/toast';

export default function AdminAuditPage() {
  return (
    <div className="page on" id="page-audit">
      <div className="page-header au">
        <div>
          <div className="page-h1" data-i18n="pt_audit">Journal d&apos;audit 📄</div>
          <div className="page-sub" data-i18n="pt_audit_sub">Toutes les actions administratives enregistrées</div>
        </div>
        <button className="btn btn-ghost" onClick={() => toast('📊 Export CSV en cours…')}>Exporter</button>
      </div>

      <div className="filter-bar au1">
        <input className="input" type="text" placeholder="Rechercher action, admin…" data-i18n-ph="audit_search_ph" />
        <select className="select" defaultValue="Toutes les actions">
          <option>Toutes les actions</option>
          <option>Approbation NIN</option>
          <option>Suppression contenu</option>
          <option>Modification paramètres</option>
          <option>Résolution litige</option>
          <option>Suspension compte</option>
        </select>
        <input className="input" type="date" />
      </div>

      <div className="card au2">
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Heure</th>
                <th data-i18n="th_admin">Admin</th>
                <th>Action</th>
                <th data-i18n="th_target">Cible</th>
                <th data-i18n="th_details">Détails</th>
                <th>IP</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', padding: '30px', color: 'var(--text3)' }}>
                  Aucune action enregistrée pour le moment. Les futures actions admin seront automatiquement journalisées ici.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
