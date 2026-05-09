'use client';

import { useWallet } from '@/lib/hooks';
import { toast } from '@/lib/toast';
import { useMaawa } from '@/lib/store';

export default function WalletPage() {
  const { transactions, loading } = useWallet();
  const { user } = useMaawa();
  // Use Firestore balance from user profile if available, else compute from transactions
  const balance = user?.maawaCoinBalance ?? transactions.reduce((acc, tx) => acc + (tx.type === 'credit' ? tx.amount : -tx.amount), 0);


  return (
    <div className="screen on" id="s-wallet">
      <div className="pg-title au" id="t-w-title">🪙 Maawa Coin — Mon Portefeuille</div>
      <div className="pg-sub au" id="t-w-sub">1 Maawa Coin = 50 DZD · Monnaie interne sécurisée</div>

      <div className="wallet-hero au1">
        <div className="wh-label" id="t-w-balance-lbl">Solde disponible</div>
        <div className="wh-balance">
          <span>{balance === null ? '...' : balance}</span>
          <span className="wh-sym">MC</span>
          {balance !== null && (
            <span style={{ fontSize: '.82rem', color: 'rgba(255,255,255,.58)', fontWeight: 400 }}>
              = {(balance * 50).toLocaleString('fr-FR')} DZD
            </span>
          )}
        </div>
        <div className="wh-sub">Maawa Coins · {user?.displayName || 'Maawa'}</div>
        <div className="wh-actions">
          <button className="wbtn wbtn-w" onClick={() => toast('💳 Chargily Pay')}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            <span id="t-w-recharge">Recharger</span>
          </button>
          <button className="wbtn wbtn-d" onClick={() => toast('🏧 Retrait')}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12l7 7 7-7" /></svg>
            <span id="t-w-withdraw">Retrait</span>
          </button>
          <button className="wbtn wbtn-d" onClick={() => toast('🏪 Agence Maawa')}>🏪 <span id="t-w-agency">Agence</span></button>
        </div>
        <div className="wh-stats">
          <div className="whs"><div className="whs-v">+820 MC</div><div className="whs-l" id="t-w-earned">Gagné ce mois</div></div>
          <div className="whs"><div className="whs-v">-470 MC</div><div className="whs-l" id="t-w-spent">Dépensé</div></div>
          <div className="whs"><div className="whs-v">+120 MC</div><div className="whs-l" id="t-w-loyalty">Fidélité</div></div>
          <div className="whs"><div className="whs-v">🥈</div><div className="whs-l" id="t-w-level">Niveau Argent</div></div>
        </div>
      </div>

      <div className="wallet-grid">
        <div className="wpanel au2">
          <div className="wp-title"><span>🛒</span><span id="t-w-spend-title">Dépenser vos Coins</span></div>
          <div className="mc-item">
            <div className="mci-icon" style={{ background: 'var(--b100)' }}>🚀</div>
            <div style={{ flex: 1 }}>
              <div className="mci-name" id="t-boost-p">Boost Profil 7 jours</div>
              <div className="mci-desc" id="t-boost-p-d">Top résultats de recherche</div>
            </div>
            <div>
              <div className="mci-price">50 MC</div>
              <button className="btn-primary sm" style={{ marginTop: '3px' }} onClick={() => toast('🚀 Profil boosté !')} id="t-activate">Activer</button>
            </div>
          </div>
          <div className="mc-item">
            <div className="mci-icon" style={{ background: 'var(--rl)' }}>📹</div>
            <div style={{ flex: 1 }}>
              <div className="mci-name" id="t-boost-r"><span data-i18n="tx_boost_r">Boost Reel</span> 24h</div>
              <div className="mci-desc" id="t-boost-r-d">Mise en avant vidéo</div>
            </div>
            <div>
              <div className="mci-price">20 MC</div>
              <button className="btn-primary sm" style={{ marginTop: '3px' }} onClick={() => toast('📹 Reel boosté !')}>Activer</button>
            </div>
          </div>
          <div className="mc-item">
            <div className="mci-icon" style={{ background: 'var(--gol)' }}>💎</div>
            <div style={{ flex: 1 }}>
              <div className="mci-name" id="t-prem-name">Badge Premium 1 mois</div>
              <div className="mci-desc" id="t-prem-desc">Missions premium + visibilité</div>
            </div>
            <div>
              <div className="mci-price">100 MC</div>
              <button className="btn-primary sm" style={{ marginTop: '3px' }} onClick={() => toast('💎 Premium activé !')}>Activer</button>
            </div>
          </div>
          <div className="mc-item">
            <div className="mci-icon" style={{ background: 'var(--gl)' }}>📊</div>
            <div style={{ flex: 1 }}>
              <div className="mci-name" id="t-analytics">Analytics Avancés</div>
              <div className="mci-desc" id="t-analytics-d">Stats détaillées profil</div>
            </div>
            <div>
              <div className="mci-price">30 MC</div>
              <button className="btn-primary sm" style={{ marginTop: '3px' }} onClick={() => toast('📊 Analytics débloquées !')}>Activer</button>
            </div>
          </div>
        </div>

        <div className="wpanel au3">
          <div className="wp-title"><span>📋</span><span id="t-tx-title">Transactions récentes</span></div>
          {transactions.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '20px', color: 'rgba(255,255,255,.5)' }}>Aucune transaction</div>
          ) : (
            transactions.map((tx) => (
              <div key={tx.id} className="tx-item">
                <div className="txi-icon" style={{ background: tx.type === 'credit' ? 'var(--gl)' : 'var(--rl)' }}>
                  {tx.type === 'credit' ? '↓' : '↑'}
                </div>
                <div style={{ flex: 1 }}>
                  <div className="txi-label">{tx.desc}</div>
                  <div className="txi-date">{tx.date}</div>
                </div>
                <div className={`txi-amount ${tx.type === 'credit' ? 'income' : 'expense'}`}>
                  {tx.type === 'credit' ? '+' : '-'}{tx.amount} MC
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div style={{ background: 'linear-gradient(145deg,#071520,var(--b700))', borderRadius: 'var(--r)', padding: '18px' }} className="au4">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <div style={{ fontSize: '1.9rem' }}>🏆</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 800, fontSize: '.92rem', color: '#fff', marginBottom: '3px' }} id="t-rewards-title">Maawa Rewards — Niveau Argent 🥈</div>
            <div style={{ fontSize: '.76rem', color: 'rgba(255,255,255,.66)', marginBottom: '8px' }} id="t-rewards-sub">Encore 150 MC pour atteindre le niveau Or 🥇</div>
            <div style={{ background: 'rgba(255,255,255,.14)', borderRadius: '50px', height: '6px', overflow: 'hidden' }}>
              <div style={{ background: 'linear-gradient(90deg,var(--b300),var(--b400))', width: '70%', height: '100%', borderRadius: '50px' }}></div>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '7px', marginTop: '13px' }}>
          <div style={{ flex: 1, background: 'rgba(255,255,255,.07)', borderRadius: '8px', padding: '8px', textAlign: 'center' }}><div>🥉</div><div style={{ fontSize: '.6rem', color: 'rgba(255,255,255,.46)', marginTop: '2px' }} data-i18n="lvl_bronze">Bronze</div></div>
          <div style={{ flex: 1, background: 'var(--b600)', borderRadius: '8px', padding: '8px', textAlign: 'center', boxShadow: '0 0 0 2px rgba(255,255,255,.28)' }}><div>🥈</div><div style={{ fontSize: '.6rem', color: 'rgba(255,255,255,.9)', fontWeight: 700, marginTop: '2px' }} data-i18n="lvl_silver">Argent ✓</div></div>
          <div style={{ flex: 1, background: 'rgba(255,255,255,.07)', borderRadius: '8px', padding: '8px', textAlign: 'center' }}><div>🥇</div><div style={{ fontSize: '.6rem', color: 'rgba(255,255,255,.46)', marginTop: '2px' }} data-i18n="lvl_gold">Or</div></div>
          <div style={{ flex: 1, background: 'rgba(255,255,255,.07)', borderRadius: '8px', padding: '8px', textAlign: 'center' }}><div>💎</div><div style={{ fontSize: '.6rem', color: 'rgba(255,255,255,.46)', marginTop: '2px' }} data-i18n="lvl_platinum">Platine</div></div>
        </div>
      </div>
    </div>
  );
}
