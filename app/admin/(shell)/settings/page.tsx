'use client';

import { useRouter } from 'next/navigation';
import { toast } from '@/lib/toast';

const numInputStyle = { width: '70px', textAlign: 'center' as const };
const numInputStyleWide = { width: '90px', textAlign: 'center' as const };

// Tiny "save" button used after each numeric input
function SaveBtn() {
  return <button className="btn btn-ghost btn-sm" onClick={() => toast('💾 Sauvegardé')}>✓</button>;
}

// A standard toggle with optional defaultChecked
function Toggle({ defaultChecked = false }: { defaultChecked?: boolean }) {
  return (
    <label className="toggle">
      <input type="checkbox" defaultChecked={defaultChecked} onChange={() => toast('💾 Sauvegardé')} />
      <div className="toggle-track">
        <div className="toggle-thumb"></div>
      </div>
    </label>
  );
}

export default function AdminSettingsPage() {
  const router = useRouter();
  return (
    // NOTE: inner id stays `page-settings-v2` per source — the route is /admin/settings
    // but the DOM wrapper preserves its original id (#page-settings-v2) so existing
    // CSS selectors targeting that id continue to resolve.
    <div className="page on" id="page-settings-v2">
      <div className="page-header au">
        <div>
          <div className="page-h1">⚙️ Paramètres Plateforme</div>
          <div className="page-sub">Super Admin uniquement · Contrôle complet</div>
        </div>
        <div className="btn-row">
          <button className="btn btn-ghost" onClick={() => toast('🔄 Paramètres réinitialisés')}>Réinitialiser</button>
          <button className="btn btn-primary" onClick={() => toast('💾 Tous les paramètres sauvegardés !')}>💾 Sauvegarder tout</button>
        </div>
      </div>

      {/* Admin activity */}
      <div className="card au1" style={{ marginBottom: '14px' }}>
        <div className="card-header">
          <div className="card-title">🕐 Mes 5 dernières actions</div>
        </div>
        <div style={{ padding: 0 }}>
          <div className="admin-activity-row">
            <span>✅</span>
            <div style={{ flex: 1 }}><strong>NIN approuvé</strong> — Yacine Mabrouk #A-1847</div>
            <span style={{ fontSize: '.68rem', color: 'var(--text3)' }}>Il y a 2h</span>
          </div>
          <div className="admin-activity-row">
            <span>⚙️</span>
            <div style={{ flex: 1 }}><strong>Commission modifiée</strong> — 10% → 12%</div>
            <span style={{ fontSize: '.68rem', color: 'var(--text3)' }}>Il y a 4h</span>
          </div>
          <div className="admin-activity-row">
            <span>📣</span>
            <div style={{ flex: 1 }}><strong>Diffusion envoyée</strong> — Push · 47 218 destinataires</div>
            <span style={{ fontSize: '.68rem', color: 'var(--text3)' }}>Hier 17:00</span>
          </div>
          <div className="admin-activity-row">
            <span>💰</span>
            <div style={{ flex: 1 }}><strong>SafePay libéré</strong> — 18 000 DZD · Riad B.</div>
            <span style={{ fontSize: '.68rem', color: 'var(--text3)' }}>Hier 09:30</span>
          </div>
          <div className="admin-activity-row">
            <span>🚫</span>
            <div style={{ flex: 1 }}><strong>Contenu supprimé</strong> — Post #P-9921</div>
            <span style={{ fontSize: '.68rem', color: 'var(--text3)' }}>Il y a 2j</span>
          </div>
        </div>
      </div>

      {/* SLA alerts */}
      <div style={{ marginBottom: '14px' }} className="au1">
        <div className="alert-item danger">
          <span>🚨</span>
          <div className="alert-msg"><strong>NIN en attente &gt;48h :</strong> Omar Benali #A-2144 — soumis il y a 28h</div>
          <button className="btn btn-red btn-sm" style={{ marginLeft: 'auto' }} onClick={() => router.push('/admin/verification')}>Traiter →</button>
        </div>
        <div className="alert-item warn" style={{ marginTop: '6px' }}>
          <span>⏳</span>
          <div className="alert-msg"><strong>Litige ouvert &gt;72h :</strong> #D-2038 — 18 500 DZD bloqué</div>
          <button className="btn btn-orange btn-sm" style={{ marginLeft: 'auto' }} onClick={() => router.push('/admin/disputes')}>Voir →</button>
        </div>
        <div className="alert-item info" style={{ marginTop: '6px' }}>
          <span>💰</span>
          <div className="alert-msg"><strong>SafePay en attente &gt;7j :</strong> Mission #MW-4799 — 42 000 DZD</div>
          <button className="btn btn-primary btn-sm" style={{ marginLeft: 'auto' }} onClick={() => router.push('/admin/finance')}>Libérer →</button>
        </div>
      </div>

      <div className="grid-2 au2">
        {/* LEFT COLUMN */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {/* Règles de la plateforme */}
          <div className="card">
            <div className="settings-section-title">📋 Règles de la plateforme</div>
            <div className="setting-row">
              <div className="setting-label">
                <div className="setting-name">Missions actives max. par artisan</div>
                <div className="setting-desc">Limite les missions simultanées</div>
              </div>
              <div className="setting-control">
                <input className="input" type="number" defaultValue={3} min="1" max="20" style={numInputStyle} />
                <SaveBtn />
              </div>
            </div>
            <div className="setting-row">
              <div className="setting-label">
                <div className="setting-name">Délai d'acceptation mission (min)</div>
                <div className="setting-desc">Temps pour accepter/refuser</div>
              </div>
              <div className="setting-control">
                <input className="input" type="number" defaultValue={30} min="5" max="120" style={numInputStyle} />
                <SaveBtn />
              </div>
            </div>
            <div className="setting-row">
              <div className="setting-label">
                <div className="setting-name">Frais d'annulation après confirmation (%)</div>
                <div className="setting-desc">Prélevés si annulation post-accord</div>
              </div>
              <div className="setting-control">
                <input className="input" type="number" defaultValue={15} min="0" max="50" style={numInputStyle} />
                <SaveBtn />
              </div>
            </div>
            <div className="setting-row">
              <div className="setting-label">
                <div className="setting-name">Délai min. de réservation à l'avance (h)</div>
              </div>
              <div className="setting-control">
                <input className="input" type="number" defaultValue={2} min="0" max="48" style={numInputStyle} />
                <SaveBtn />
              </div>
            </div>
            <div className="setting-row">
              <div className="setting-label">
                <div className="setting-name">Fenêtre max. de réservation (jours)</div>
              </div>
              <div className="setting-control">
                <input className="input" type="number" defaultValue={30} min="7" max="365" style={numInputStyle} />
                <SaveBtn />
              </div>
            </div>
          </div>

          {/* SafePay & Finance */}
          <div className="card">
            <div className="settings-section-title">💰 SafePay &amp; Finance</div>
            <div className="setting-row">
              <div className="setting-label">
                <div className="setting-name">Commission plateforme (%)</div>
                <div className="setting-desc">Prélevée sur chaque transaction SafePay</div>
              </div>
              <div className="setting-control">
                <input className="input" type="number" defaultValue={12} min="0" max="30" step="0.5" style={numInputStyle} />
                <SaveBtn />
              </div>
            </div>
            <div className="setting-row">
              <div className="setting-label">
                <div className="setting-name">Taux Maawa Coin (DZD / MC)</div>
              </div>
              <div className="setting-control">
                <input className="input" type="number" defaultValue={50} min="10" max="200" style={numInputStyle} />
                <SaveBtn />
              </div>
            </div>
            <div className="setting-row">
              <div className="setting-label">
                <div className="setting-name">Retrait minimum artisan (DZD)</div>
              </div>
              <div className="setting-control">
                <input className="input" type="number" defaultValue={5000} min="1000" style={numInputStyleWide} />
                <SaveBtn />
              </div>
            </div>
            <div className="setting-row">
              <div className="setting-label">
                <div className="setting-name">Délai traitement retraits (jours)</div>
              </div>
              <div className="setting-control">
                <input className="input" type="number" defaultValue={3} min="1" max="10" style={numInputStyle} />
                <SaveBtn />
              </div>
            </div>
            <div className="setting-row">
              <div className="setting-label"><div className="setting-name">SafePay Escrow activé</div></div>
              <div className="setting-control"><Toggle defaultChecked /></div>
            </div>
            <div className="setting-row">
              <div className="setting-label"><div className="setting-name">Maawa Coins activés</div></div>
              <div className="setting-control"><Toggle defaultChecked /></div>
            </div>
          </div>

          {/* Notifications & Communications */}
          <div className="card">
            <div className="settings-section-title">🔔 Notifications &amp; Communications</div>
            <div className="setting-row">
              <div className="setting-label"><div className="setting-name">Notifications SMS</div></div>
              <div className="setting-control"><Toggle defaultChecked /></div>
            </div>
            <div className="setting-row">
              <div className="setting-label"><div className="setting-name">Notifications Push</div></div>
              <div className="setting-control"><Toggle defaultChecked /></div>
            </div>
            <div className="setting-row">
              <div className="setting-label"><div className="setting-name">Notifications Email</div></div>
              <div className="setting-control"><Toggle defaultChecked /></div>
            </div>
            <div className="setting-row">
              <div className="setting-label">
                <div className="setting-name">Fournisseur SMS</div>
                <div className="setting-desc">Prestataire d'envoi SMS</div>
              </div>
              <div className="setting-control">
                <select className="select" style={{ height: '30px', fontSize: '.76rem' }} defaultValue="Twilio" onChange={() => toast('💾 Sauvegardé')}>
                  <option>Twilio</option>
                  <option>Infobip</option>
                  <option>Fournisseur DZ local</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {/* Vérification & Anti-Fraude */}
          <div className="card">
            <div className="settings-section-title">🛡️ Vérification &amp; Anti-Fraude</div>
            <div className="setting-row">
              <div className="setting-label">
                <div className="setting-name">SLA vérification NIN (heures)</div>
                <div className="setting-desc">Délai max. pour traiter un dossier NIN</div>
              </div>
              <div className="setting-control">
                <input className="input" type="number" defaultValue={48} min="1" max="120" style={numInputStyle} />
                <SaveBtn />
              </div>
            </div>
            <div className="setting-row">
              <div className="setting-label">
                <div className="setting-name">Seuil score fraude auto-rejet (0–100)</div>
                <div className="setting-desc">Score IA déclenchant le rejet automatique</div>
              </div>
              <div className="setting-control" style={{ flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
                <input
                  type="range"
                  min="0"
                  max="100"
                  defaultValue={75}
                  style={{ width: '120px' }}
                  onInput={(e) => {
                    const v = (e.currentTarget as HTMLInputElement).value;
                    const span = (e.currentTarget.nextElementSibling as HTMLSpanElement | null);
                    if (span) span.textContent = v;
                  }}
                />
                <span style={{ fontSize: '.78rem', fontWeight: 700, color: 'var(--or)' }}>75</span>
              </div>
            </div>
            <div className="setting-row">
              <div className="setting-label"><div className="setting-name">NIN obligatoire pour aller en ligne</div></div>
              <div className="setting-control"><Toggle defaultChecked /></div>
            </div>
            <div className="setting-row">
              <div className="setting-label"><div className="setting-name">Scoring fraude IA activé</div></div>
              <div className="setting-control"><Toggle defaultChecked /></div>
            </div>
          </div>

          {/* Contenu & Communauté */}
          <div className="card">
            <div className="settings-section-title">🎬 Contenu &amp; Communauté</div>
            <div className="setting-row">
              <div className="setting-label"><div className="setting-name">Reels activés</div></div>
              <div className="setting-control"><Toggle defaultChecked /></div>
            </div>
            <div className="setting-row">
              <div className="setting-label"><div className="setting-name">Stories activées</div></div>
              <div className="setting-control"><Toggle defaultChecked /></div>
            </div>
            <div className="setting-row">
              <div className="setting-label"><div className="setting-name">Posts Avant/Après activés</div></div>
              <div className="setting-control"><Toggle defaultChecked /></div>
            </div>
            <div className="setting-row">
              <div className="setting-label"><div className="setting-name">Explorer public (sans login)</div></div>
              <div className="setting-control"><Toggle /></div>
            </div>
            <div className="setting-row">
              <div className="setting-label"><div className="setting-name">Photos max. par portfolio</div></div>
              <div className="setting-control">
                <input className="input" type="number" defaultValue={20} min="5" max="100" style={numInputStyle} />
                <SaveBtn />
              </div>
            </div>
            <div className="setting-row">
              <div className="setting-label"><div className="setting-name">Durée max. vidéo Reels (sec)</div></div>
              <div className="setting-control">
                <input className="input" type="number" defaultValue={60} min="10" max="300" style={numInputStyle} />
                <SaveBtn />
              </div>
            </div>
          </div>

          {/* Maintenance & Accès */}
          <div className="card">
            <div className="settings-section-title">🔧 Maintenance &amp; Accès</div>
            <div className="setting-row" style={{ background: 'rgba(239,68,68,.05)' }}>
              <div className="setting-label">
                <div className="setting-name" style={{ color: 'var(--rd)' }}>Mode maintenance global</div>
                <div className="setting-desc">Affiche une page de maintenance à tous les non-admins</div>
              </div>
              <div className="setting-control">
                <label className="toggle">
                  <input type="checkbox" onChange={(e) => toast(e.currentTarget.checked
                    ? '🚧 Mode maintenance ACTIVÉ — Accès aux non-admins bloqué'
                    : '✅ Mode maintenance désactivé — Plateforme accessible')} />
                  <div className="toggle-track"><div className="toggle-thumb"></div></div>
                </label>
              </div>
            </div>
            <div className="setting-row">
              <div className="setting-label"><div className="setting-name">Désactiver nouvelles inscriptions</div></div>
              <div className="setting-control"><Toggle /></div>
            </div>
            <div className="setting-row">
              <div className="setting-label"><div className="setting-name">Désactiver candidatures artisans</div></div>
              <div className="setting-control"><Toggle /></div>
            </div>
            <div className="setting-row" style={{ flexDirection: 'column', alignItems: 'stretch', gap: '6px', padding: '12px 18px' }}>
              <div className="setting-name">Bannière d'annonce site-wide</div>
              <div className="setting-desc" style={{ marginBottom: '6px' }}>Affichée en haut de la plateforme pour tous les utilisateurs</div>
              <input className="input" type="text" placeholder="FR : Message d'annonce…" style={{ width: '100%', marginBottom: '4px' }} />
              <input className="input" type="text" placeholder="EN : Announcement message…" style={{ width: '100%', marginBottom: '4px' }} />
              <input className="input" type="text" placeholder="ﺍﻟﺮﺳﺎﻟﺔ بالعربية…" dir="rtl" style={{ width: '100%', marginBottom: '6px' }} />
              <button className="btn btn-primary btn-sm" onClick={() => toast('📢 Bannière publiée sur toute la plateforme')}>Publier la bannière</button>
            </div>
          </div>

          {/* Sécurité Admin */}
          <div className="card">
            <div className="settings-section-title">🔐 Sécurité Admin</div>
            <div className="setting-row">
              <div className="setting-label"><div className="setting-name">Délai d'expiration session (min)</div></div>
              <div className="setting-control">
                <input className="input" type="number" defaultValue={60} min="5" max="480" style={numInputStyle} />
                <SaveBtn />
              </div>
            </div>
            <div className="setting-row">
              <div className="setting-label"><div className="setting-name">2FA obligatoire tous les admins</div></div>
              <div className="setting-control"><Toggle /></div>
            </div>
            <div className="setting-row">
              <div className="setting-label"><div className="setting-name">2FA Super Admin uniquement</div></div>
              <div className="setting-control"><Toggle defaultChecked /></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
