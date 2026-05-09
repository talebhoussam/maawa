'use client';

import { useRouter } from 'next/navigation';
import { toast } from '@/lib/toast';
import { useMaawa } from '@/lib/store';
import { useMissions, useWallet } from '@/lib/hooks';
import ErrorBoundary from '@/components/ErrorBoundary';

export default function DashboardPage() {
  const router = useRouter();
  const { user } = useMaawa();
  const { missions, loading: missionsLoading } = useMissions();
  const { transactions } = useWallet();

  const firstName = user?.displayName?.split(' ')[0] || 'Artisan';
  const activeMissions = missions.filter(m => m.status !== 'terminee');
  const completedMissions = missions.filter(m => m.status === 'terminee');
  const totalEarned = transactions
    .filter(tx => tx.type === 'credit')
    .reduce((sum, tx) => sum + (tx.amount || 0), 0);

  return (
    <ErrorBoundary>
      <div className="screen on" id="s-adash">

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '15px', flexWrap: 'wrap', gap: '8px' }} className="au">
          <div>
            <div className="pg-title">Tableau de bord 🔧</div>
            <div className="pg-sub" style={{ marginBottom: 0 }}>
              Bonjour {firstName} ! {activeMissions.length > 0 ? `${activeMissions.length} mission${activeMissions.length > 1 ? 's' : ''} active${activeMissions.length > 1 ? 's' : ''}.` : 'Aucune mission active.'}
            </div>
          </div>
          <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
            <div style={{ background: 'var(--gl)', border: '1px solid var(--gn)', borderRadius: '50px', padding: '5px 12px', fontSize: '.76rem', fontWeight: 700, color: 'var(--gn)', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--gn)' }}></div>
              <span>En ligne</span>
            </div>
            <button className="btn-outline sm" onClick={() => toast('🔴 Statut mis à jour')}>Passer hors ligne</button>
          </div>
        </div>

        {/* KPI Grid */}
        <div className="dash-kpi-grid">
          <div className="kpi-card au1">
            <div className="kpi-icon" style={{ background: 'var(--b100)' }}>📋</div>
            <div className="kpi-v">{missionsLoading ? '…' : activeMissions.length}</div>
            <div className="kpi-l">Missions actives</div>
            <div className="kpi-trend" style={{ color: 'var(--or)' }}>⏰ En temps réel</div>
          </div>
          <div className="kpi-card au1">
            <div className="kpi-icon" style={{ background: 'var(--gl)' }}>✅</div>
            <div className="kpi-v">{missionsLoading ? '…' : completedMissions.length}</div>
            <div className="kpi-l">Missions terminées</div>
            <div className="kpi-trend">↑ Depuis Firebase</div>
          </div>
          <div className="kpi-card au2">
            <div className="kpi-icon" style={{ background: 'var(--gol)' }}>⭐</div>
            <div className="kpi-v">4.9</div>
            <div className="kpi-l">Note moyenne</div>
            <div className="kpi-trend">↑ Top 5% Maawa</div>
          </div>
          <div className="kpi-card au2">
            <div className="kpi-icon" style={{ background: 'var(--b100)' }}>💰</div>
            <div className="kpi-v">{(totalEarned * 50).toLocaleString('fr-FR')}</div>
            <div className="kpi-l">DZD total</div>
            <div className="kpi-trend">Via SafePay</div>
          </div>
          <div className="kpi-card au3">
            <div className="kpi-icon" style={{ background: '#fce7f3' }}>👁️</div>
            <div className="kpi-v">1 247</div>
            <div className="kpi-l">Vues profil (7j)</div>
            <div className="kpi-trend">↑ +34% boost</div>
          </div>
          <div className="kpi-card au3" style={{ cursor: 'pointer' }} onClick={() => router.push('/wallet')}>
            <div className="kpi-icon" style={{ background: 'var(--ol)' }}>🪙</div>
            <div className="kpi-v">{user?.maawaCoinBalance ?? 0} MC</div>
            <div className="kpi-l">Maawa Coins</div>
            <div className="kpi-trend" style={{ color: 'var(--b500)' }}>Gérer →</div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card au4" style={{ padding: '15px', marginBottom: '15px' }}>
          <div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 700, fontSize: '.88rem', color: 'var(--text)', marginBottom: '10px' }}>🎯 Actions rapides</div>
          <div style={{ display: 'flex', gap: '7px', flexWrap: 'wrap' }}>
            <button className="btn-primary" onClick={() => router.push('/missions')}>
              Voir missions ({activeMissions.length})
            </button>
            <button className="btn-primary" style={{ background: 'linear-gradient(135deg,var(--or),#ea580c)' }} onClick={() => router.push('/dashboard/portfolio')}>
              📹 Ajouter Reel
            </button>
            <button className="btn-outline" onClick={() => toast('🚀 Boost profil — 50 MC')}>🚀 Booster profil</button>
            <button className="btn-outline" onClick={() => router.push('/chat')}>
              💬 Messages
            </button>
          </div>
        </div>

        {/* Revenue Chart */}
        <div className="revenue-chart au5">
          <div className="rev-chart-title">📈 Revenus — {new Date().toLocaleString('fr-FR', { month: 'long', year: 'numeric' })}</div>
          <div className="chart-bars">
            {[40, 65, 52, 88].map((h, i) => (
              <div key={i} className="chart-bar">
                <div className="chart-bar-fill">
                  <div className="chart-bar-inner" style={{ height: `${h}%` }}></div>
                </div>
                <div className="chart-bar-lbl">S{i + 1}</div>
              </div>
            ))}
          </div>
          <div className="rc-total">
            <span style={{ fontSize: '.76rem', color: 'rgba(255,255,255,.58)' }}>Total ce mois</span>
            <span style={{ fontFamily: "'Sora',sans-serif", fontWeight: 800, fontSize: '.94rem', color: '#fff' }}>
              {(totalEarned * 50).toLocaleString('fr-FR')} DZD
            </span>
          </div>
        </div>

        {/* Profile completion tip */}
        {!user?.wilaya && (
          <div style={{ background: 'var(--ol)', border: '1px solid var(--or)', borderRadius: 'var(--r)', padding: '12px 14px', marginTop: '14px', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }} onClick={() => router.push('/settings')}>
            <span style={{ fontSize: '1.2rem' }}>⚠️</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: '.82rem', color: 'var(--or)' }}>Complétez votre profil</div>
              <div style={{ fontSize: '.74rem', color: 'var(--text2)' }}>Ajoutez votre wilaya pour recevoir plus de missions</div>
            </div>
            <span style={{ color: 'var(--or)', fontSize: '.8rem' }}>→</span>
          </div>
        )}
      </div>
    </ErrorBoundary>
  );
}
