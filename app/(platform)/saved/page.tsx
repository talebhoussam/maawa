'use client';

import { useRouter } from 'next/navigation';

export default function SavedPage() {
  const router = useRouter();
  return (
    <div className="screen on" id="s-saved">
      <div className="page-title-row au">
        <div className="pt-head">🔖 <span id="t-saved-title">Mes Enregistrements</span></div>
      </div>
      <div style={{ display: 'flex', gap: '7px', marginBottom: '13px', flexWrap: 'wrap' }}>
        <button className="mt on" onClick={() => {}} id="t-saved-all">Tous</button>
        <button className="mt" onClick={() => {}} id="t-saved-art">Artisans</button>
        <button className="mt" onClick={() => {}} id="t-saved-post">Posts</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(200px,1fr))', gap: '12px' }} id="saved-grid">
        <div
          className="card"
          style={{ overflow: 'hidden', cursor: 'pointer', transition: 'all .22s' }}
          onClick={() => router.push('/profile/karim')}
          onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)'; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.transform = ''; }}
        >
          <div style={{ height: '90px', background: 'linear-gradient(135deg,var(--b200),var(--b400))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem' }}>🔧</div>
          <div style={{ padding: '10px' }}>
            <div style={{ fontWeight: 700, fontSize: '.84rem', color: 'var(--text)' }}>Karim Plombier</div>
            <div style={{ fontSize: '.72rem', color: 'var(--text2)' }}>🔧 Plombier · ⭐ 4.9</div>
          </div>
        </div>
        <div
          className="card"
          style={{ overflow: 'hidden', cursor: 'pointer', transition: 'all .22s' }}
          onClick={() => router.push('/profile/riad')}
          onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)'; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.transform = ''; }}
        >
          <div style={{ height: '90px', background: 'linear-gradient(135deg,#fef3c7,#fbbf24)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem' }}>⚡</div>
          <div style={{ padding: '10px' }}>
            <div style={{ fontWeight: 700, fontSize: '.84rem', color: 'var(--text)' }}>Riad Boukhalfa</div>
            <div style={{ fontSize: '.72rem', color: 'var(--text2)' }}>⚡ Électricien · ⭐ 4.7</div>
          </div>
        </div>
        <div
          className="card"
          style={{ overflow: 'hidden', cursor: 'pointer', transition: 'all .22s' }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)'; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.transform = ''; }}
        >
          <div style={{ height: '90px', background: 'linear-gradient(135deg,var(--gl),#bbf7d0)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem' }}>🏗️</div>
          <div style={{ padding: '10px' }}>
            <div style={{ fontWeight: 700, fontSize: '.84rem', color: 'var(--text)' }}>Rénovation SdB</div>
            <div style={{ fontSize: '.72rem', color: 'var(--text2)' }}>Fatima A. · Avant/Après</div>
          </div>
        </div>
        <div
          className="card"
          style={{ overflow: 'hidden', cursor: 'pointer', transition: 'all .22s' }}
          onClick={() => router.push('/explore')}
          onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)'; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.transform = ''; }}
        >
          <div style={{ height: '90px', background: 'linear-gradient(135deg,var(--b100),var(--b300))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem' }}>🎨</div>
          <div style={{ padding: '10px' }}>
            <div style={{ fontWeight: 700, fontSize: '.84rem', color: 'var(--text)' }}>Lina Hamza</div>
            <div style={{ fontSize: '.72rem', color: 'var(--text2)' }}>🏠 Carreleur · ⭐ 4.9</div>
          </div>
        </div>
      </div>
      <div style={{ marginTop: '16px', textAlign: 'center', fontSize: '.8rem', color: 'var(--text3)', display: 'none' }} id="t-saved-empty">
        🔖 Vos artisans et posts enregistrés apparaîtront ici
      </div>
    </div>
  );
}
