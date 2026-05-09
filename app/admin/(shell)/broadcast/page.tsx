'use client';

import { useState } from 'react';
import { toast } from '@/lib/toast';

const openBroadcastPreview = () => {
  if (typeof document === 'undefined') return;
  document.getElementById('broadcast-preview-modal')?.classList.add('on');
};

export default function AdminBroadcastPage() {
  const [btype, setBtype] = useState<'push' | 'sms' | 'banner'>('push');

  // The source toggles inline `style` on the 3 type pickers; here we use state-driven
  // styles that exactly match the source's "on" vs "off" looks.
  const onStyle = {
    padding: '10px',
    borderRadius: '8px',
    border: '2px solid var(--b500)',
    textAlign: 'center' as const,
    cursor: 'pointer',
    fontSize: '.78rem',
    fontWeight: 600,
    color: 'var(--b500)',
    background: 'var(--b50)',
  };
  const offStyle = {
    padding: '10px',
    borderRadius: '8px',
    border: '2px solid var(--border2)',
    textAlign: 'center' as const,
    cursor: 'pointer',
    fontSize: '.78rem',
    fontWeight: 600,
    color: 'var(--text2)',
  };

  return (
    <div className="page on" id="page-broadcast">
      <div className="page-header au">
        <div>
          <div className="page-h1" data-i18n="pt_broadcast">Diffusions &amp; Notifications 📣</div>
          <div className="page-sub" data-i18n="pt_broadcast_sub">Contactez vos utilisateurs par push, SMS ou bannière</div>
        </div>
      </div>

      <div className="grid-2 au1">
        <div className="card">
          <div className="card-header">
            <div className="card-title">✉️ Nouvelle diffusion</div>
          </div>
          <div className="card-body">
            <div className="form-group">
              <label className="label">Type de message</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '6px' }}>
                <div id="btype-push" onClick={() => setBtype('push')} style={btype === 'push' ? onStyle : offStyle}>📱 Push</div>
                <div id="btype-sms" onClick={() => setBtype('sms')} style={btype === 'sms' ? onStyle : offStyle}>💬 SMS</div>
                <div id="btype-banner" onClick={() => setBtype('banner')} style={btype === 'banner' ? onStyle : offStyle}>🏷️ Bannière</div>
              </div>
            </div>

            <div className="form-group">
              <label className="label">Cible</label>
              <select className="select" style={{ width: '100%' }} defaultValue="Tous les utilisateurs (47 218)">
                <option>Tous les utilisateurs (47 218)</option>
                <option>Artisans vérifiés (3 841)</option>
                <option>Clients actifs (30j)</option>
                <option>Utilisateurs Alger</option>
                <option>Artisans avec missions en cours</option>
                <option>Utilisateurs avec solde MC &gt; 0</option>
              </select>
            </div>

            <div className="form-group">
              <label className="label">Titre de la notification</label>
              <input className="input" type="text" style={{ width: '100%' }} placeholder="Ex: 🎉 Nouvelle fonctionnalité Maawa !" />
            </div>

            <div className="form-group">
              <label className="label">Message</label>
              <textarea className="textarea" placeholder="Rédigez votre message… (max 160 caractères pour SMS)" />
            </div>

            <div className="form-row">
              <div className="form-group" style={{ margin: 0 }}>
                <label className="label">Programmation</label>
                <select className="select" style={{ width: '100%' }} defaultValue="Envoyer maintenant">
                  <option>Envoyer maintenant</option>
                  <option>Programmer</option>
                </select>
              </div>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="label">Lien action</label>
                <input className="input" type="text" style={{ width: '100%' }} placeholder="maawa://explore" />
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
              <button className="btn btn-ghost" style={{ flex: 1, justifyContent: 'center' }} onClick={openBroadcastPreview}>Prévisualiser</button>
              <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={() => toast('📣 Diffusion envoyée à 47 218 utilisateurs !')}>Envoyer</button>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title" data-i18n="broadcast_history">📊 Historique diffusions</div>
          </div>
          <div className="card-body" style={{ padding: 0 }}>
            <div className="activity-item" style={{ padding: '12px 18px' }}>
              <div className="activity-icon" style={{ background: 'var(--gl)', fontSize: '.85rem' }}>📱</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '.8rem', fontWeight: 600, color: 'var(--text)' }}>Mise à jour app v2.4.1</div>
                <div style={{ fontSize: '.72rem', color: 'var(--text3)' }}>47 218 envoyés · <strong style={{ color: 'var(--gn)' }}>82% ouvert</strong> · il y a 2j</div>
              </div>
            </div>
            <div className="activity-item" style={{ padding: '12px 18px' }}>
              <div className="activity-icon" style={{ background: 'var(--b100)', fontSize: '.85rem' }}>💬</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '.8rem', fontWeight: 600, color: 'var(--text)' }}>Promo Coins +20% Mars</div>
                <div style={{ fontSize: '.72rem', color: 'var(--text3)' }}>3 841 artisans · <strong style={{ color: 'var(--gn)' }}>67% ouvert</strong> · il y a 5j</div>
              </div>
            </div>
            <div className="activity-item" style={{ padding: '12px 18px' }}>
              <div className="activity-icon" style={{ background: 'var(--gol)', fontSize: '.85rem' }}>🏷️</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '.8rem', fontWeight: 600, color: 'var(--text)' }}>Bannière SafePay amélioré</div>
                <div style={{ fontSize: '.72rem', color: 'var(--text3)' }}>Tous · <strong style={{ color: 'var(--gn)' }}>94% vu</strong> · il y a 7j</div>
              </div>
            </div>
            <div className="activity-item" style={{ padding: '12px 18px' }}>
              <div className="activity-icon" style={{ background: 'var(--pl)', fontSize: '.85rem' }}>📱</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '.8rem', fontWeight: 600, color: 'var(--text)' }}>Rappel vérification NIN</div>
                <div style={{ fontSize: '.72rem', color: 'var(--text3)' }}>Artisans non vérifiés · <strong style={{ color: 'var(--gn)' }}>71% cliqué</strong> · il y a 10j</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
