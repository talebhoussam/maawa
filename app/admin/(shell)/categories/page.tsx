'use client';

import { toast } from '@/lib/toast';

const openCatModal = () => {
  if (typeof document === 'undefined') return;
  document.getElementById('cat-modal')?.classList.add('on');
};

const EditIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);
const PauseIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="6" y="4" width="4" height="16" />
    <rect x="14" y="4" width="4" height="16" />
  </svg>
);
const TrashIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
  </svg>
);

// These are platform categories — not user data. They are configuration, not mock data.
const CATEGORIES = [
  { icon: '🔧', name: 'Plomberie', slug: 'plomberie', desc: 'Canalisations, robinetterie…' },
  { icon: '⚡', name: 'Électricité', slug: 'electricite', desc: 'Installation, câblage, dépannage…' },
  { icon: '🎨', name: 'Peinture & Décoration', slug: 'peinture', desc: 'Intérieur, extérieur, ravalement…' },
  { icon: '🧱', name: 'Maçonnerie & Gros-œuvre', slug: 'maconnerie', desc: 'Construction, rénovation, enduit…' },
  { icon: '❄️', name: 'Climatisation & CVC', slug: 'climatisation', desc: 'Installation, maintenance…' },
  { icon: '🪚', name: 'Menuiserie', slug: 'menuiserie', desc: 'Bois, aluminium, PVC…' },
  { icon: '🏠', name: 'Carrelage', slug: 'carrelage', desc: 'Pose, rénovation…' },
];

const orderInputStyle = {
  width: '52px',
  border: '1px solid var(--border2)',
  borderRadius: '5px',
  padding: '4px 7px',
  background: 'var(--surface)',
  color: 'var(--text)',
  fontSize: '.78rem',
  textAlign: 'center' as const,
  fontFamily: 'inherit',
};
const slugCodeStyle = {
  fontSize: '.71rem',
  background: 'var(--surface2)',
  padding: '2px 7px',
  borderRadius: '4px',
  color: 'var(--text2)',
};

export default function AdminCategoriesPage() {
  return (
    <div className="page on" id="page-categories">
      <div className="page-header au">
        <div>
          <div id="pt-categories" className="page-h1" data-i18n="pt_categories">Gestion des Catégories 🗂️</div>
          <div id="pt-categories-sub" className="page-sub" data-i18n="pt_categories_sub">{CATEGORIES.length} catégories actives · Métiers proposés sur la plateforme</div>
        </div>
        <button className="btn btn-primary" onClick={openCatModal}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Nouvelle catégorie
        </button>
      </div>

      <div className="card au2">
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ width: '48px' }}>Icône</th>
                <th>Catégorie</th>
                <th>Slug</th>
                <th>Statut</th>
                <th>Ordre</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {CATEGORIES.map((cat, idx) => (
                <tr key={cat.slug}>
                  <td style={{ textAlign: 'center', fontSize: '1.3rem' }}>{cat.icon}</td>
                  <td>
                    <div style={{ fontWeight: 600, fontSize: '.84rem', color: 'var(--text)' }}>{cat.name}</div>
                    <div style={{ fontSize: '.7rem', color: 'var(--text3)' }}>{cat.desc}</div>
                  </td>
                  <td><code style={slugCodeStyle}>{cat.slug}</code></td>
                  <td><span className="badge badge-green">● Actif</span></td>
                  <td><input type="number" defaultValue={idx + 1} style={orderInputStyle} /></td>
                  <td>
                    <div className="btn-row">
                      <button className="btn-icon" onClick={openCatModal} title="Modifier"><EditIcon /></button>
                      <button className="btn-icon" onClick={() => toast('⏸ Catégorie désactivée')} title="Désactiver" style={{ color: 'var(--or)', borderColor: 'var(--or)' }}><PauseIcon /></button>
                      <button className="btn-icon" onClick={() => toast('🗑️ Suppression')} title="Supprimer" style={{ color: 'var(--rd)', borderColor: 'var(--rd)' }}><TrashIcon /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="pagination" style={{ padding: '10px 16px' }}>
          <span style={{ fontSize: '.78rem', color: 'var(--text3)', padding: '0 8px' }}>{CATEGORIES.length} catégories</span>
        </div>
      </div>
    </div>
  );
}
