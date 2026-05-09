'use client';

import { toast } from '@/lib/toast';
import { useAdminUsers } from '@/lib/hooks';
const openUserModal = () => {
  if (typeof document === 'undefined') return;
  document.getElementById('user-modal')?.classList.add('on');
};

const SearchIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.35-4.35" />
  </svg>
);
const MailIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);
const SuspendIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
  </svg>
);
const CheckIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 6L9 17l-5-5" />
  </svg>
);

export default function AdminUsersPage() {
  const { users, loading } = useAdminUsers();

  return (
    <div className="page on" id="page-users">
      <div className="page-header au">
        <div>
          <div className="page-h1" data-i18n="pt_users">Gestion Utilisateurs 👥</div>
          <div className="page-sub" data-i18n="pt_users_sub">{users.length} utilisateurs enregistrés</div>
        </div>
        <button className="btn btn-primary" onClick={() => toast('📊 Export CSV en cours…')}>Exporter</button>
      </div>

      <div className="tabs au1">
        <div className="tab on" onClick={() => {}}>Tous ({users.length})</div>
        <div className="tab" onClick={() => {}}>Artisans ({users.filter(u => u.role === 'artisan').length})</div>
        <div className="tab" onClick={() => {}}>Clients ({users.filter(u => u.role === 'client').length})</div>
        <div className="tab" onClick={() => {}}>Admins ({users.filter(u => u.role === 'admin').length})</div>
      </div>

      <div className="filter-bar au2">
        <input className="input" type="text" placeholder="Rechercher nom, email, NIN, #ID…" style={{ maxWidth: '280px' }} />
        <select className="select" defaultValue="Toutes les wilayas">
          <option>Toutes les wilayas</option>
          <option>Alger (16)</option>
          <option>Oran (31)</option>
          <option>Constantine (25)</option>
        </select>
        <select className="select" defaultValue="Tous les statuts">
          <option>Tous les statuts</option>
          <option>✅ Actif</option>
          <option>⚠️ Suspendu</option>
          <option>🚫 Banni</option>
        </select>
        <select className="select" defaultValue="Trier par : Date inscription">
          <option>Trier par : Date inscription</option>
          <option>Note ↓</option>
          <option>Missions ↓</option>
        </select>
      </div>

      <div className="card au3">
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th><input type="checkbox" /></th>
                <th data-i18n="th_user">Utilisateur</th>
                <th data-i18n="th_type">Type</th>
                <th>Wilaya</th>
                <th data-i18n="th_joined">Inscrit le</th>
                <th>Missions</th>
                <th data-i18n="th_nin_status">Statut NIN</th>
                <th data-i18n="th_account_status">Statut compte</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={9} style={{ textAlign: 'center', padding: '20px' }}>Chargement...</td></tr>
              ) : users.length === 0 ? (
                <tr><td colSpan={9} style={{ textAlign: 'center', padding: '20px' }}>Aucun utilisateur trouvé.</td></tr>
              ) : users.map(user => (
                <tr key={user.uid || user.id}>
                  <td><input type="checkbox" /></td>
                  <td className="name">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div className="avatar av1">{user.displayName?.substring(0,2).toUpperCase() || 'U'}</div>
                      <div>
                        <div>{user.displayName || 'Utilisateur'}</div>
                        <div style={{ fontSize: '.68rem', color: 'var(--text3)' }}>{user.email} · #{user.uid?.substring(0,6).toUpperCase()}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    {user.role === 'artisan' ? (
                      <span className="badge badge-blue">🔧 Artisan</span>
                    ) : user.role === 'admin' ? (
                       <span className="badge badge-red">🛡️ Admin</span>
                    ) : (
                      <span className="badge badge-purple">👤 Client</span>
                    )}
                  </td>
                  <td>{user.wilaya?.split('-')[1]?.trim() || user.wilaya || 'N/A'}</td>
                  <td style={{ color: 'var(--text3)' }}>
                    {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                  </td>
                  <td><strong>{user.missions?.length || 0}</strong></td>
                  <td>
                    {user.role === 'artisan' ? (
                      <span className="badge badge-green">✓ Vérifié</span>
                    ) : (
                      <span className="badge badge-gray">N/A</span>
                    )}
                  </td>
                  <td><span className="badge badge-green">● Actif</span></td>
                  <td>
                    <div className="btn-row">
                      <button className="btn-icon" onClick={openUserModal} title="Voir profil"><SearchIcon /></button>
                      <button className="btn-icon" onClick={() => toast('✉️ Email envoyé')} title="Contacter"><MailIcon /></button>
                      <button className="btn-icon" style={{ color: 'var(--or)', borderColor: 'var(--or)' }} onClick={() => toast('⚠️ Compte suspendu')} title="Suspendre"><SuspendIcon /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="pagination" style={{ padding: '10px 16px' }}>
          <button className="pg-btn">‹</button>
          <button className="pg-btn on">1</button>
          <button className="pg-btn">2</button>
          <span style={{ fontSize: '.78rem', color: 'var(--text3)', padding: '0 8px' }}>Total: {users.length}</span>
          <button className="pg-btn">›</button>
        </div>
      </div>
    </div>
  );
}
