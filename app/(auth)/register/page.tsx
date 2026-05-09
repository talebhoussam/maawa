'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from '@/lib/toast';
import { auth } from '@/lib/firebase';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';

export default function AuthRegister() {
  const router = useRouter();
  /* Note: 'artisan' here is the user's INTENT — the actual role only
     becomes 'artisan' after the application is approved by an admin.
     During registration we always create as 'client' on the server. */
  const [role, setRole] = useState<'client' | 'artisan'>('client');
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [pwShown, setPwShown] = useState(false);
  const [refValid, setRefValid] = useState(false);
  const [pending, setPending] = useState(false);

  // Form fields
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [wilaya, setWilaya] = useState('');
  const [trade, setTrade] = useState('');
  const [experience, setExperience] = useState('');

  // OTP timer (Step 2)
  const [otpSec, setOtpSec] = useState(59);
  const otpIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (step === 2) {
      setOtpSec(59);
      otpIntervalRef.current = setInterval(() => {
        setOtpSec(s => (s > 0 ? s - 1 : 0));
      }, 1000);
      return () => {
        if (otpIntervalRef.current) clearInterval(otpIntervalRef.current);
      };
    }
  }, [step]);

  const validateRefCode = (val: string) => setRefValid(val.trim().length > 0);

  // OTP boxes auto-advance to next
  const otpNext = (e: React.FormEvent<HTMLInputElement>) => {
    const el = e.currentTarget;
    if (el.value.length === 1) {
      const next = el.nextElementSibling as HTMLInputElement | null;
      if (next && next.classList.contains('otp-i')) next.focus();
    }
  };

  // Step 1 → Step 2: Create Firebase user
  const handleStep1 = async () => {
    if (!firstName || !email || !password || !wilaya) {
      toast('Veuillez remplir tous les champs obligatoires *');
      return;
    }
    setPending(true);
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      if (auth.currentUser) {
        await updateProfile(auth.currentUser, {
          displayName: `${firstName} ${lastName}`.trim(),
        });
      }
      setStep(2);
    } catch (err: any) {
      console.error(err);
      if (err.code === 'auth/email-already-in-use') {
        toast('Cet email est déjà utilisé.');
      } else if (err.code === 'auth/weak-password') {
        toast('Mot de passe trop faible. Minimum 6 caractères.');
      } else {
        toast('Erreur d\'inscription. Veuillez réessayer.');
      }
    } finally {
      setPending(false);
    }
  };

  // Step 3: Save profile via the server (which validates + sets role='client'
  // regardless of intent). If the user picked 'artisan', after profile
  // creation we route them to /apply for the verification flow.
  const finishReg = async () => {
    if (!auth.currentUser) {
      toast('Session expirée. Veuillez recommencer.');
      router.push('/register');
      return;
    }
    setPending(true);
    try {
      /* Force a fresh ID token so the server-side session-login (run
         from AuthProvider) has the latest auth_time. */
      await auth.currentUser.getIdToken(true);

      const res = await fetch('/api/me/register-profile', {
        method:  'POST',
        headers: { 'content-type': 'application/json' },
        body:    JSON.stringify({
          firstName,
          lastName,
          phone:  phone || undefined,
          wilaya,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        toast(data?.message ?? 'Erreur création profil');
        return;
      }
      toast('🎉 Compte créé avec succès !');
      /* If they wanted to be an artisan, send them to the application
         flow now. Otherwise go to the feed. */
      router.push(role === 'artisan' ? '/apply' : '/feed');
    } catch (err: any) {
      console.error(err);
      toast('Erreur lors de la création du profil.');
    } finally {
      setPending(false);
    }
  };

  const progPct = step === 1 ? '33%' : step === 2 ? '66%' : '100%';

  return (
    <div id="v-reg" className="auth-card">
      <div className="ac-title" id="t-reg-title">Créer un compte 🚀</div>
      <div className="ac-sub" id="t-reg-sub">Rejoignez 200 000+ utilisateurs Maawa en Algérie</div>

      <div className="ac-tabs">
        <div className={'ac-tab' + (role === 'client' ? ' on' : '')} id="rt-c" onClick={() => setRole('client')}>
          <span id="t-i-client">👤 Je suis Client</span>
        </div>
        <div className={'ac-tab' + (role === 'artisan' ? ' on' : '')} id="rt-a" onClick={() => setRole('artisan')}>
          <span id="t-i-artisan">🔧 Je suis Artisan</span>
        </div>
      </div>

      <div className="prog-bar">
        <div className="prog-fill" id="prog" style={{ width: progPct }}></div>
      </div>

      {/* Step 1 */}
      <div id="rs1" className={'step' + (step === 1 ? ' on' : '')}>
        <div className="step-lbl" id="t-step1">Étape 1/3 — Informations personnelles</div>
        <div className="fgrp">
          <div className="frow2">
            <div className="fg"><label id="t-fn">Prénom *</label><input className="fi" type="text" placeholder="Ahmed" value={firstName} onChange={e => setFirstName(e.target.value)} /></div>
            <div className="fg"><label id="t-ln">Nom *</label><input className="fi" type="text" placeholder="Benali" value={lastName} onChange={e => setLastName(e.target.value)} /></div>
          </div>
          <div className="fg"><label id="t-ph">Téléphone *</label><input className="fi" type="tel" placeholder="+213 6XX XXX XXX" value={phone} onChange={e => setPhone(e.target.value)} /></div>
          <div className="fg"><label id="t-em">Email</label><input className="fi" type="email" placeholder="email@exemple.com" value={email} onChange={e => setEmail(e.target.value)} /></div>
          <div className="fg">
            <label id="t-pw2">Mot de passe *</label>
            <div className="fi-wrap">
              <input className="fi" id="pwr" type={pwShown ? 'text' : 'password'} placeholder="Minimum 8 caractères" value={password} onChange={e => setPassword(e.target.value)} />
              <button className="eye-btn" onClick={() => setPwShown(p => !p)} type="button">👁</button>
            </div>
          </div>
          <div className="fg">
            <label id="t-wil">Wilaya *</label>
            <select className="fsel" value={wilaya} onChange={e => setWilaya(e.target.value)}>
              <option value="" id="t-sel-wil">Sélectionner votre wilaya…</option>
              <option data-i18n="wil_16">16 - Alger</option>
              <option data-i18n="wil_31">31 - Oran</option>
              <option data-i18n="wil_25">25 - Constantine</option>
              <option data-i18n="wil_06">06 - Béjaïa</option>
              <option data-i18n="wil_09">09 - Blida</option>
              <option data-i18n="wil_15">15 - Tizi Ouzou</option>
              <option data-i18n="wil_23">23 - Annaba</option>
              <option data-i18n="wil_05">05 - Batna</option>
              <option data-i18n="wil_19">19 - Sétif</option>
              <option data-i18n="wil_01">01 - Adrar</option>
              <option data-i18n="wil_13">13 - Tlemcen</option>
              <option data-i18n="wil_18">18 - Jijel</option>
              <option data-i18n="wil_27">27 - Mostaganem</option>
            </select>
          </div>
          <div id="artisan-fields" style={{ display: role === 'artisan' ? 'flex' : 'none', flexDirection: 'column', gap: '11px' }}>
            <div className="fg">
              <label id="t-trade">Métier / Spécialité *</label>
              <select className="fsel" value={trade} onChange={e => setTrade(e.target.value)}>
                <option value="" id="t-sel-trade">Votre métier…</option>
                <option data-i18n="trade_plomb">🔧 Plombier</option>
                <option data-i18n="trade_elec">⚡ Électricien</option>
                <option data-i18n="trade_paint">🎨 Peintre / Décorateur</option>
                <option data-i18n="trade_macon">🧱 Maçon</option>
                <option data-i18n="trade_menu">🪚 Menuisier</option>
                <option data-i18n="trade_carrel">🏠 Carreleur</option>
                <option data-i18n="trade_cvc">❄️ Technicien CVC</option>
                <option data-i18n="trade_jard">🌿 Jardinier</option>
                <option data-i18n="trade_serr">🚪 Serrurier</option>
                <option data-i18n="trade_ferr">🔩 Ferronnier</option>
              </select>
            </div>
            <div className="fg">
              <label id="t-exp">Années d'expérience</label>
              <input className="fi" type="number" placeholder="Ex: 8" min="0" max="60" value={experience} onChange={e => setExperience(e.target.value)} />
            </div>
          </div>
          <div className="fg" style={{ marginBottom: '8px' }}>
            <label style={{ fontSize: '.74rem', fontWeight: 600, color: 'rgba(255,255,255,.82)' }} id="t-ref-lbl">Code de parrainage (optionnel)</label>
            <div style={{ display: 'flex', gap: '6px', alignItems: 'center', marginTop: '4px' }}>
              <input
                className="fi"
                type="text"
                placeholder="Ex: MW-XXXX"
                id="ref-code-input"
                style={{ flex: 1 }}
                onInput={(e) => validateRefCode((e.currentTarget as HTMLInputElement).value)}
              />
              <span
                id="ref-valid-tag"
                style={{
                  display: refValid ? 'inline-block' : 'none',
                  background: 'rgba(16,185,129,.2)',
                  color: '#4ade80',
                  padding: '3px 8px',
                  borderRadius: '50px',
                  fontSize: '.67rem',
                  fontWeight: 700,
                  whiteSpace: 'nowrap',
                  border: '1px solid rgba(16,185,129,.4)',
                }}
              >
                ✓ Valide
              </span>
            </div>
          </div>
          <label style={{ display: 'flex', alignItems: 'flex-start', gap: '7px', cursor: 'pointer', fontSize: '.73rem', color: 'rgba(255,255,255,.7)', lineHeight: 1.55 }}>
            <input type="checkbox" style={{ marginTop: '2px', accentColor: 'var(--b400)' }} />
            <span id="t-cgu">J'accepte les CGU et la Politique de confidentialité de Maawa</span>
          </label>
          <button className="btn-auth" onClick={handleStep1} disabled={pending}>
            {pending ? <span className="loader"></span> : <span id="t-continue">Continuer → (Vérification SMS)</span>}
          </button>
        </div>
        <div className="ac-sw">
          <span id="t-already2">Déjà inscrit ?</span>{' '}
          <a onClick={() => router.push('/login')} id="t-signin2">Se connecter</a>
        </div>
      </div>

      {/* Step 2 OTP — Simulated (phone auth requires Recaptcha setup) */}
      <div id="rs2" className={'step' + (step === 2 ? ' on' : '')}>
        <div className="step-lbl" id="t-step2">Étape 2/3 — Vérification SMS</div>
        <div style={{ textAlign: 'center', marginBottom: '14px' }}>
          <div style={{ fontSize: '2.3rem', marginBottom: '8px' }}>📱</div>
          <div id="t-otp-sent" style={{ fontSize: '.87rem', color: 'rgba(255,255,255,.88)', lineHeight: 1.6 }}>
            Code OTP envoyé au<br />
            <strong style={{ color: '#fff' }}>{phone || '+213 6XX XXX XXX'}</strong>
          </div>
        </div>
        <div className="otp-row">
          {[0, 1, 2, 3, 4, 5].map(i => (
            <input key={i} className="otp-i" maxLength={1} type="text" onInput={otpNext} />
          ))}
        </div>
        <div style={{ textAlign: 'center', fontSize: '.75rem', color: 'rgba(255,255,255,.5)', marginBottom: '14px' }}>
          <span id="t-resend">Renvoyer dans</span>{' '}
          <span id="otp-timer" style={{ color: 'var(--b300)', fontWeight: 700 }}>{otpSec > 0 ? otpSec + 's' : 'Renvoyer'}</span>
        </div>
        <button className="btn-auth" onClick={() => setStep(3)}>
          <span id="t-verify">Vérifier →</span>
        </button>
        <div className="ac-back">
          <a onClick={() => setStep(1)} id="t-back-s2">← Retour</a>
        </div>
      </div>

      {/* Step 3 NIN / Finish */}
      <div id="rs3" className={'step' + (step === 3 ? ' on' : '')}>
        <div id="nin-block" style={{ display: role === 'artisan' ? 'block' : 'none' }}>
          <div className="step-lbl" id="t-step3">Étape 3/3 — Vérification NIN (Artisans)</div>
          <div style={{ textAlign: 'center', marginBottom: '13px' }}>
            <div style={{ fontSize: '1.8rem', marginBottom: '5px' }}>🪪</div>
            <strong id="t-nin-title" style={{ fontSize: '.87rem', color: 'rgba(255,255,255,.9)' }}>Vérification Identité NIN</strong>
            <p id="t-nin-sub" style={{ fontSize: '.75rem', color: 'rgba(255,255,255,.6)', lineHeight: 1.58, marginTop: '4px' }}>
              Données protégées, utilisées uniquement en cas de litige légal. Vérification sous 24h.
            </p>
          </div>
          <div className="fg" style={{ marginBottom: '9px' }}>
            <label id="t-nin-num">Numéro NIN *</label>
            <input className="fi" type="text" placeholder="XXXXXXXXXXXXXXXXXX" />
          </div>
          <div className="nin-upload" onClick={() => toast('📎 CNI Recto importée ✓')}>
            <div style={{ fontSize: '1.5rem', marginBottom: '4px' }}>📄</div>
            <p id="t-cni-r" style={{ fontSize: '.76rem', color: 'rgba(255,255,255,.68)' }}>CNI RECTO — Cliquez pour importer</p>
          </div>
          <div className="nin-upload" onClick={() => toast('📎 CNI Verso importée ✓')}>
            <div style={{ fontSize: '1.5rem', marginBottom: '4px' }}>📄</div>
            <p id="t-cni-v" style={{ fontSize: '.76rem', color: 'rgba(255,255,255,.68)' }}>CNI VERSO — Cliquez pour importer</p>
          </div>
          <div className="nin-upload" onClick={() => toast('📸 Selfie capturé ✓')}>
            <div style={{ fontSize: '1.5rem', marginBottom: '4px' }}>🤳</div>
            <p id="t-selfie" style={{ fontSize: '.76rem', color: 'rgba(255,255,255,.68)' }}>Selfie de vérification — Tenez votre carte à côté du visage</p>
          </div>
          <div className="nin-notice" id="t-nin-notice">🔒 Documents traités confidentiellement. Protection légale garantie par Maawa.</div>
        </div>
        <div id="client-done" className="client-done" style={{ display: role === 'client' ? 'block' : 'none' }}>
          <div style={{ fontSize: '2.8rem', marginBottom: '9px' }}>🎉</div>
          <div id="t-ready" style={{ fontFamily: "'Sora',sans-serif", fontWeight: 800, fontSize: '1.1rem', color: '#fff', marginBottom: '5px' }}>Votre compte est prêt !</div>
          <div id="t-welcome-comm" style={{ fontSize: '.82rem', color: 'rgba(255,255,255,.66)' }}>Bienvenue dans la communauté Maawa 🇩🇿</div>
        </div>
        <button className="btn-auth" style={{ marginTop: '12px' }} onClick={finishReg} disabled={pending}>
          {pending ? <span className="loader"></span> : (role === 'artisan' ? <span data-i18n="apply_cta">Soumettre ma candidature</span> : <span id="t-finish">Créer mon compte</span>)}
        </button>
        <div className="ac-back">
          <a onClick={() => setStep(2)} id="t-back-s3">← Retour</a>
        </div>
      </div>
    </div>
  );
}
