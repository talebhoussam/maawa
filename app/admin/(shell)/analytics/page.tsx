'use client';

import { toast } from '@/lib/toast';

export default function AdminAnalyticsPage() {
  return (
    <div className="page on" id="page-analytics">
      <div className="page-header au">
        <div>
          <div className="page-h1" data-i18n="pt_analytics">Analytics 📈</div>
          <div className="page-sub" data-i18n="pt_analytics_sub">Métriques de croissance et performance</div>
        </div>
        <button className="btn btn-primary" onClick={() => toast('📄 Rapport PDF généré !')}>Exporter PDF</button>
      </div>

      <div className="kpi-grid au1">
        <div className="kpi-card">
          <div className="kpi-top"><div className="kpi-icon" style={{ background: 'var(--pl)' }}>📈</div><span className="kpi-trend up">↑ +4.2%</span></div>
          <div className="kpi-val">+832</div>
          <div className="kpi-label">Nouveaux utilisateurs (semaine)</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-top"><div className="kpi-icon" style={{ background: 'var(--gl)' }}>🔄</div><span className="kpi-trend up">↑ +7%</span></div>
          <div className="kpi-val">68%</div>
          <div className="kpi-label">Taux de rétention (30j)</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-top"><div className="kpi-icon" style={{ background: 'var(--gol)' }}>⚡</div><span className="kpi-trend down">↓ -2%</span></div>
          <div className="kpi-val">34 min</div>
          <div className="kpi-label">Temps moyen/session</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-top"><div className="kpi-icon" style={{ background: 'var(--b100)' }}>🎯</div><span className="kpi-trend up">↑ +11%</span></div>
          <div className="kpi-val">12.4%</div>
          <div className="kpi-label">Taux de conversion visite→mission</div>
        </div>
      </div>

      <div className="grid-2 au2">
        <div className="card">
          <div className="card-header">
            <div className="card-title" data-i18n="analytics_growth">Croissance Utilisateurs (12 mois)</div>
          </div>
          <div className="card-body">
            <div className="bar-chart" id="users-chart"></div>
          </div>
        </div>
        <div className="card">
          <div className="card-header">
            <div className="card-title" data-i18n="analytics_revenue">Revenus Maawa (12 mois)</div>
          </div>
          <div className="card-body">
            <div className="bar-chart" id="rev-chart"></div>
          </div>
        </div>
      </div>

      <div className="grid-2 au3" style={{ marginTop: '14px' }}>
        <div className="card">
          <div className="card-header">
            <div className="card-title" data-i18n="analytics_by_trade">Répartition par métier</div>
          </div>
          <div className="card-body">
            <div className="mini-bar-row">
              <div className="mini-bar-label">🔧 Plomberie</div>
              <div className="mini-bar-track"><div className="mini-bar-fill" style={{ width: '78%', background: 'var(--b500)' }}></div></div>
              <div className="mini-bar-val">1 247</div>
            </div>
            <div className="mini-bar-row">
              <div className="mini-bar-label">⚡ Électricité</div>
              <div className="mini-bar-track"><div className="mini-bar-fill" style={{ width: '100%', background: 'var(--b400)' }}></div></div>
              <div className="mini-bar-val">2 108</div>
            </div>
            <div className="mini-bar-row">
              <div className="mini-bar-label">🎨 Peinture</div>
              <div className="mini-bar-track"><div className="mini-bar-fill" style={{ width: '62%', background: 'var(--gn)' }}></div></div>
              <div className="mini-bar-val">892</div>
            </div>
            <div className="mini-bar-row">
              <div className="mini-bar-label">🧱 Maçonnerie</div>
              <div className="mini-bar-track"><div className="mini-bar-fill" style={{ width: '47%', background: 'var(--or)' }}></div></div>
              <div className="mini-bar-val">543</div>
            </div>
            <div className="mini-bar-row">
              <div className="mini-bar-label">🪚 Menuiserie</div>
              <div className="mini-bar-track"><div className="mini-bar-fill" style={{ width: '52%', background: 'var(--pu)' }}></div></div>
              <div className="mini-bar-val">671</div>
            </div>
            <div className="mini-bar-row">
              <div className="mini-bar-label">🏠 Carrelage</div>
              <div className="mini-bar-track"><div className="mini-bar-fill" style={{ width: '58%', background: 'var(--b300)' }}></div></div>
              <div className="mini-bar-val">784</div>
            </div>
            <div className="mini-bar-row">
              <div className="mini-bar-label">❄️ Climatisation</div>
              <div className="mini-bar-track"><div className="mini-bar-fill" style={{ width: '32%', background: 'var(--b200)' }}></div></div>
              <div className="mini-bar-val">329</div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title" data-i18n="analytics_funnel">Entonnoir de conversion</div>
          </div>
          <div className="card-body">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{ background: 'var(--b500)', borderRadius: '6px', padding: '10px 14px', color: '#fff', display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '.8rem', fontWeight: 600 }}>Visites</span>
                <span style={{ fontFamily: "'Sora',sans-serif", fontWeight: 800 }}>124 500</span>
              </div>
              <div style={{ background: 'var(--b400)', borderRadius: '6px', padding: '10px 14px', color: '#fff', display: 'flex', justifyContent: 'space-between', margin: '0 10px' }}>
                <span style={{ fontSize: '.8rem', fontWeight: 600 }}>Inscriptions</span>
                <span style={{ fontFamily: "'Sora',sans-serif", fontWeight: 800 }}>47 218 <span style={{ fontSize: '.72rem', opacity: 0.8 }}>(38%)</span></span>
              </div>
              <div style={{ background: 'var(--b300)', borderRadius: '6px', padding: '10px 14px', color: 'var(--b800)', display: 'flex', justifyContent: 'space-between', margin: '0 20px' }}>
                <span style={{ fontSize: '.8rem', fontWeight: 600 }}>Devis demandés</span>
                <span style={{ fontFamily: "'Sora',sans-serif", fontWeight: 800 }}>22 841 <span style={{ fontSize: '.72rem', opacity: 0.7 }}>(48%)</span></span>
              </div>
              <div style={{ background: 'var(--gn)', borderRadius: '6px', padding: '10px 14px', color: '#fff', display: 'flex', justifyContent: 'space-between', margin: '0 30px' }}>
                <span style={{ fontSize: '.8rem', fontWeight: 600 }}>Missions lancées</span>
                <span style={{ fontFamily: "'Sora',sans-serif", fontWeight: 800 }}>15 472 <span style={{ fontSize: '.72rem', opacity: 0.8 }}>(68%)</span></span>
              </div>
              <div style={{ background: 'var(--go)', borderRadius: '6px', padding: '10px 14px', color: '#fff', display: 'flex', justifyContent: 'space-between', margin: '0 40px' }}>
                <span style={{ fontSize: '.8rem', fontWeight: 600 }}>Missions validées</span>
                <span style={{ fontFamily: "'Sora',sans-serif", fontWeight: 800 }}>12 340 <span style={{ fontSize: '.72rem', opacity: 0.8 }}>(80%)</span></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
