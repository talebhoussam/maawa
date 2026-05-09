'use client';

import { useRouter } from 'next/navigation';

const callMaawa = () => {
  if (typeof window !== 'undefined') {
    window.location.href = 'tel:+213233000000';
  }
};

export default function AuthLanding() {
  const router = useRouter();
  return (
    <div id="v-land" className="landing au">
      <div className="land-h" id="t-tagline">
        La plateforme <em>artisanale</em><br />de référence en Algérie 🇩🇿
      </div>
      <div className="land-s" id="t-desc">
        Connectez-vous avec des artisans vérifiés NIN, suivez vos chantiers en temps réel et payez en toute sécurité avec{' '}
        <strong style={{ color: 'var(--b300)' }}>Maawa SafePay</strong>.
      </div>
      <div className="land-stats">
        <div className="lst"><div className="lst-v">50K+</div><div className="lst-l" id="t-s-artisans">Artisans</div></div>
        <div className="lst"><div className="lst-v">200K+</div><div className="lst-l" id="t-s-clients">Clients</div></div>
        <div className="lst"><div className="lst-v">48</div><div className="lst-l" id="t-s-wilayas">Wilayas</div></div>
        <div className="lst"><div className="lst-v">4.8★</div><div className="lst-l" id="t-s-rating">Note moy.</div></div>
      </div>
      <div className="land-cta">
        <button className="btn-land-w" onClick={() => router.push('/register')}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <line x1="19" y1="8" x2="19" y2="14" />
            <line x1="22" y1="11" x2="16" y2="11" />
          </svg>
          <span id="t-btn-create">Créer un compte gratuit</span>
        </button>
        <button className="btn-land-g" onClick={() => router.push('/login')}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
            <polyline points="10 17 15 12 10 7" />
            <line x1="15" y1="12" x2="3" y2="12" />
          </svg>
          <span id="t-btn-login">Se connecter</span>
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '2px 0' }}>
          <div style={{ height: '1px', flex: 1, background: 'rgba(255,255,255,.16)' }}></div>
          <span style={{ fontSize: '.71rem', color: 'rgba(255,255,255,.4)' }} id="t-or-land">ou</span>
          <div style={{ height: '1px', flex: 1, background: 'rgba(255,255,255,.16)' }}></div>
        </div>
        <button className="btn-land-call" onClick={callMaawa}>
          <div className="call-dot"></div>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.62 3.38C1.62 2.18 2.53 1 3.72 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          <span id="t-btn-call">📞 Appeler Maawa directement</span>
        </button>
      </div>
      <div className="land-footer">
        <span id="t-already">Déjà un compte ?</span>{' '}
        <a id="t-signin-link" onClick={() => router.push('/login')}>Se connecter →</a>
      </div>
      <div className="land-trust">
        <div className="lt" id="t-trust1">🔒 Paiement sécurisé</div>
        <div className="lt" id="t-trust2">✅ Artisans vérifiés NIN</div>
        <div className="lt" id="t-trust3">⚖️ Médiation Maawa</div>
      </div>
    </div>
  );
}
