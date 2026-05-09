'use client';

import { useRouter } from 'next/navigation';
import { toast } from '@/lib/toast';
import { useMissions } from '@/lib/hooks';
import { SkeletonList } from '@/components/Skeleton';
import ErrorBoundary from '@/components/ErrorBoundary';

const callMaawa = () => { window.location.href = 'tel:+213233000000'; };

export default function MissionsPage() {
  const router = useRouter();
  const { missions, loading } = useMissions();

  return (
    <ErrorBoundary>
    <div className="screen on" id="s-missions">
      <div className="pg-title au" id="t-miss-title">Mes Missions</div>
      <div className="pg-sub au" id="t-miss-sub">Suivi en temps réel de toutes vos demandes</div>
      <div className="mission-tabs au1">
        <button className="mt on" onClick={() => {}} id="t-m-all">Toutes ({missions.length})</button>
        <button className="mt" onClick={() => {}} id="t-m-prog">En cours</button>
        <button className="mt" onClick={() => {}} id="t-m-pend">En attente</button>
        <button className="mt" onClick={() => {}} id="t-m-done">Terminées</button>
      </div>

      {loading ? (
        <SkeletonList count={3} />
      ) : missions.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px', color: 'rgba(255,255,255,.5)' }}>
          <div style={{ fontSize: '2rem', marginBottom: '8px' }}>📋</div>
          <div>Aucune mission en cours</div>
        </div>
      ) : (
        missions.map((m, idx) => (
          <div key={m.id} className={`mission-card au${(idx % 4) + 2}`}>
            <div className="mc-head">
              <div className="mc-icon" style={{ background: m.status === 'terminee' ? 'var(--gl)' : 'var(--b100)' }}>
                {m.status === 'terminee' ? '✅' : '🔧'}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 700, fontSize: '.88rem', color: 'var(--text)' }}>{m.title}</div>
                <div style={{ fontSize: '.69rem', color: 'var(--text3)', marginTop: '1px' }}>{m.location} · #{m.id} · {m.date}</div>
              </div>
              <span className={`mc-status ${m.status === 'terminee' ? 'st-green' : 'st-blue'}`}>
                {m.status === 'terminee' ? '✅ Terminée' : '🔄 En cours'}
              </span>
            </div>
            <div className="mc-footer">
              <div style={{ display: 'flex', alignItems: 'center', gap: '7px', flex: 1 }}>
                <div className="av1" style={{ width: '27px', height: '27px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '.6rem', color: '#fff', flexShrink: 0 }}>
                  {m.artisan?.substring(0, 2).toUpperCase() || 'KP'}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '.76rem', color: 'var(--text)' }}>{m.artisan}</div>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '.65rem', color: 'var(--text3)' }}>Estimé</div>
                <div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 800, fontSize: '.9rem', color: 'var(--b600)' }}>{m.estimated?.toLocaleString('fr-FR')} DZD</div>
              </div>
              <span style={{ fontSize: '.68rem', color: 'var(--gn)', fontWeight: 600 }}>🔒 SafePay</span>
            </div>
          </div>
        ))
      )}
    </div>
    </ErrorBoundary>
  );
}
