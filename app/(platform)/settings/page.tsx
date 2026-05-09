'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useMaawa } from '@/lib/store';
import { toast } from '@/lib/toast';
import { auth } from '@/lib/firebase';
import { signOut, updateProfile, sendEmailVerification } from 'firebase/auth';

const callMaawa = () => { window.location.href = 'tel:+213233000000'; };

export default function SettingsPage() {
  const router = useRouter();
  const { lang, dark, setLang, toggleDark, user, setUser } = useMaawa();

  const [editMode, setEditMode] = useState(false);
  const [displayName, setDisplayName] = useState(user?.displayName || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [wilaya, setWilaya] = useState(user?.wilaya || '');
  const [saving, setSaving] = useState(false);
  const [verificationSent, setVerificationSent] = useState(false);

  useEffect(() => {
    if (user) {
      setDisplayName(user.displayName || '');
      setPhone(user.phone || '');
      setWilaya(user.wilaya || '');
    }
  }, [user]);

  const handleLogout = async () => {
    await signOut(auth);
    router.replace('/login');
  };

  const handleSaveProfile = async () => {
    if (!auth.currentUser || !user) return;
    setSaving(true);
    try {
      /* Update auth displayName client-side (allowed by Firebase) */
      await updateProfile(auth.currentUser, { displayName });

      /* All other profile fields go through the server, which enforces
         the whitelist defined in /api/me/profile + firestore.rules. */
      const res = await fetch('/api/me/profile', {
        method:  'PUT',
        headers: { 'content-type': 'application/json' },
        body:    JSON.stringify({ displayName, wilaya }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        toast(data?.message ?? 'Erreur mise à jour');
        return;
      }
      setUser({ ...user, displayName, phone, wilaya });
      toast('✅ Profil mis à jour !');
      setEditMode(false);
    } catch (err) {
      toast('Erreur lors de la mise à jour.');
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleSendVerification = async () => {
    if (!auth.currentUser) return;
    try {
      await sendEmailVerification(auth.currentUser);
      setVerificationSent(true);
      toast('📬 Email de vérification envoyé !');
    } catch {
      toast('Erreur. Réessayez dans quelques minutes.');
    }
  };

  const initials = user?.displayName
    ? user.displayName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : user?.email?.[0]?.toUpperCase() || 'MA';

  const isEmailVerified = auth.currentUser?.emailVerified;

  return (
    <div className="screen on" id="s-settings">
      <div className="page-title-row">
        <div className="pt-head" id="t-settings-title">⚙️ Paramètres</div>
      </div>

      {/* Profile Card */}
      <div className="card set-profile-card">
        <div className="set-av av1">{initials}</div>
        <div style={{ flex: 1 }}>
          {editMode ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <input className="fi" style={{ fontSize: '.82rem', padding: '6px 10px' }} value={displayName} onChange={e => setDisplayName(e.target.value)} placeholder="Nom complet" />
              <input className="fi" style={{ fontSize: '.82rem', padding: '6px 10px' }} value={phone} onChange={e => setPhone(e.target.value)} placeholder="Téléphone" />
              <input className="fi" style={{ fontSize: '.82rem', padding: '6px 10px' }} value={wilaya} onChange={e => setWilaya(e.target.value)} placeholder="Wilaya" />
              <div style={{ display: 'flex', gap: '6px', marginTop: '4px' }}>
                <button className="btn-primary sm" onClick={handleSaveProfile} disabled={saving}>
                  {saving ? '...' : '✅ Sauvegarder'}
                </button>
                <button className="btn-outline sm" onClick={() => setEditMode(false)}>Annuler</button>
              </div>
            </div>
          ) : (
            <>
              <div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 700, fontSize: '.96rem', color: 'var(--text)' }}>
                {user?.displayName || 'Utilisateur Maawa'}
              </div>
              <div style={{ fontSize: '.73rem', color: 'var(--text2)' }}>
                📍 {user?.wilaya || 'Algérie'} · {user?.role === 'artisan' ? 'Artisan' : 'Client'}
              </div>
              <div style={{ fontSize: '.71rem', color: 'var(--b500)', fontWeight: 600, marginTop: '2px' }}>
                🪙 {user?.maawaCoinBalance ?? 0} Maawa Coins
              </div>
              {!isEmailVerified && (
                <div style={{ marginTop: '6px' }}>
                  <button
                    className="btn-outline sm"
                    style={{ fontSize: '.68rem', color: 'var(--or)', borderColor: 'var(--or)' }}
                    onClick={handleSendVerification}
                    disabled={verificationSent}
                  >
                    {verificationSent ? '📬 Email envoyé' : '⚠️ Vérifier mon email'}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
        {!editMode && (
          <button className="btn-outline sm" style={{ marginLeft: 'auto', alignSelf: 'flex-start' }} onClick={() => setEditMode(true)}>Modifier</button>
        )}
      </div>

      {/* Compte */}
      <div className="set-group">
        <div className="set-group-title" id="t-sg-account">Compte</div>
        <div className="set-item" onClick={() => setEditMode(true)}>
          <div className="set-icon" style={{ background: 'var(--b50)' }}>👤</div>
          <div className="set-label" data-i18n="set_personal">Informations personnelles</div>
          <svg className="set-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6" /></svg>
        </div>
        <div className="set-item" onClick={() => router.push('/forgot-password')}>
          <div className="set-icon" style={{ background: 'var(--gl)' }}>🔐</div>
          <div className="set-label" data-i18n="set_security">Changer mon mot de passe</div>
          <svg className="set-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6" /></svg>
        </div>
        <div className="set-item" onClick={handleSendVerification}>
          <div className="set-icon" style={{ background: 'var(--gol)' }}>📧</div>
          <div className="set-label">Vérification email</div>
          <div style={{ marginLeft: 'auto', marginRight: '6px', fontSize: '.65rem', fontWeight: 700, color: isEmailVerified ? 'var(--gn)' : 'var(--or)' }}>
            {isEmailVerified ? '✓ Vérifié' : '⚠️ Non vérifié'}
          </div>
          <svg className="set-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6" /></svg>
        </div>
      </div>

      {/* Notifications */}
      <div className="set-group">
        <div className="set-group-title" id="t-sg-notifs">Notifications</div>
        <div className="set-item">
          <div className="set-icon" style={{ background: 'var(--b50)' }}>🔔</div>
          <div className="set-label" data-i18n="set_new_missions">Nouvelles missions</div>
          <label className="toggle-sw">
            <input type="checkbox" defaultChecked onChange={(e) => toast(e.currentTarget.checked ? '🔔 Activé' : '🔕 Désactivé')} />
            <span className="ts-track"></span>
          </label>
        </div>
        <div className="set-item">
          <div className="set-icon" style={{ background: 'var(--gl)' }}>💬</div>
          <div className="set-label" data-i18n="set_messages">Messages</div>
          <label className="toggle-sw">
            <input type="checkbox" defaultChecked onChange={(e) => toast(e.currentTarget.checked ? '🔔' : '🔕')} />
            <span className="ts-track"></span>
          </label>
        </div>
        <div className="set-item">
          <div className="set-icon" style={{ background: 'var(--gol)' }}>💰</div>
          <div className="set-label" data-i18n="set_safepay">SafePay & Paiements</div>
          <label className="toggle-sw">
            <input type="checkbox" defaultChecked onChange={(e) => toast(e.currentTarget.checked ? '🔔' : '🔕')} />
            <span className="ts-track"></span>
          </label>
        </div>
      </div>

      {/* Apparence & Langue */}
      <div className="set-group">
        <div className="set-group-title" id="t-sg-appear">Apparence & Langue</div>
        <div className="set-item">
          <div className="set-icon" style={{ background: 'var(--b50)' }}>🌙</div>
          <div className="set-label" id="t-sg-dark">Mode sombre</div>
          <label className="toggle-sw">
            <input type="checkbox" checked={dark} onChange={toggleDark} />
            <span className="ts-track"></span>
          </label>
        </div>
        <div className="set-item">
          <div className="set-icon" style={{ background: 'var(--gl)' }}>🌐</div>
          <div className="set-label" data-i18n="set_lang">Langue / Language / اللغة</div>
          <div style={{ display: 'flex', gap: '4px', marginLeft: 'auto' }}>
            <button className={lang === 'fr' ? 'btn-outline sm on' : 'btn-outline sm'} onClick={() => setLang('fr')}>🇫🇷</button>
            <button className={lang === 'en' ? 'btn-outline sm on' : 'btn-outline sm'} onClick={() => setLang('en')}>🇬🇧</button>
            <button className={lang === 'ar' ? 'btn-outline sm on' : 'btn-outline sm'} onClick={() => setLang('ar')}>🇩🇿</button>
          </div>
        </div>
      </div>

      {/* Paiement & Coins */}
      <div className="set-group">
        <div className="set-group-title" id="t-sg-pay">Paiement & Coins</div>
        <div className="set-item" onClick={() => router.push('/wallet')}>
          <div className="set-icon" style={{ background: 'linear-gradient(135deg,var(--b500),var(--b700))' }}>🪙</div>
          <div className="set-label" data-i18n="set_manage_coins">Gérer mes Maawa Coins</div>
          <div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 700, fontSize: '.8rem', color: 'var(--b500)', marginLeft: 'auto', marginRight: '6px' }}>
            {user?.maawaCoinBalance ?? 0} MC
          </div>
          <svg className="set-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6" /></svg>
        </div>
        <div className="set-item" onClick={() => toast('💳 Méthodes de paiement — Bientôt disponible')}>
          <div className="set-icon" style={{ background: 'var(--gol)' }}>💳</div>
          <div className="set-label" data-i18n="set_pay_methods">Méthodes de paiement</div>
          <svg className="set-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6" /></svg>
        </div>
      </div>

      {/* Support & Légal */}
      <div className="set-group">
        <div className="set-group-title" id="t-sg-support">Support & Légal</div>
        <div className="set-item" onClick={callMaawa}>
          <div className="set-icon" style={{ background: 'var(--gl)' }}>📞</div>
          <div className="set-label" data-i18n="set_contact">Contacter Maawa 24/7</div>
          <svg className="set-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6" /></svg>
        </div>
        <div className="set-item" onClick={() => toast('📄 CGU — Disponible bientôt')}>
          <div className="set-icon" style={{ background: 'var(--surface2)' }}>📄</div>
          <div className="set-label" data-i18n="set_terms">CGU & Confidentialité</div>
          <svg className="set-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6" /></svg>
        </div>
        <div className="set-item" onClick={() => toast('🔥 Maawa v1.0 — Production Build')}>
          <div className="set-icon" style={{ background: 'var(--surface2)' }}>ℹ️</div>
          <div className="set-label" data-i18n="set_version">Version de l'application</div>
          <div style={{ fontSize: '.72rem', color: 'var(--text3)', marginLeft: 'auto', marginRight: '6px' }}>v1.0.0</div>
        </div>
      </div>

      {/* Logout */}
      <div className="card" style={{ marginTop: '4px', padding: 0, overflow: 'hidden' }}>
        <div className="set-item" onClick={handleLogout} style={{ color: 'var(--rd)' }}>
          <div className="set-icon" style={{ background: 'var(--rl)' }}>🚪</div>
          <div className="set-label" style={{ color: 'var(--rd)', fontWeight: 600 }} data-i18n="set_logout">Se déconnecter</div>
        </div>
      </div>

      <div style={{ textAlign: 'center', fontSize: '.62rem', color: 'var(--text3)', marginTop: '14px', lineHeight: 2 }}>
        © 2026 <strong style={{ color: 'var(--b500)' }}>Maawa</strong> · ustal.dev 🇩🇿<br />
        Confidentialité · CGU · SafePay · Aide
      </div>
    </div>
  );
}
