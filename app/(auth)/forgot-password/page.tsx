'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { auth } from '@/lib/firebase';
import { sendPasswordResetEmail } from 'firebase/auth';
import { toast } from '@/lib/toast';

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleReset = async () => {
    if (!email) {
      toast('Veuillez entrer votre adresse email');
      return;
    }
    setPending(true);
    try {
      await sendPasswordResetEmail(auth, email);
      setSent(true);
    } catch (err: any) {
      if (err.code === 'auth/user-not-found') {
        toast('Aucun compte trouvé avec cet email.');
      } else {
        toast('Erreur lors de l\'envoi. Réessayez.');
      }
    } finally {
      setPending(false);
    }
  };

  return (
    <div id="v-forgot" className="auth-card">
      {sent ? (
        <>
          <div style={{ fontSize: '3rem', textAlign: 'center', marginBottom: '10px' }}>📬</div>
          <div className="ac-title">Email envoyé !</div>
          <div className="ac-sub" style={{ textAlign: 'center' }}>
            Un lien de réinitialisation a été envoyé à<br />
            <strong style={{ color: '#fff' }}>{email}</strong>
          </div>
          <button className="btn-auth" style={{ marginTop: '20px' }} onClick={() => router.push('/login')}>
            <span>Retour à la connexion</span>
          </button>
        </>
      ) : (
        <>
          <div className="ac-title">Mot de passe oublié 🔑</div>
          <div className="ac-sub">Entrez votre email et nous vous enverrons un lien de réinitialisation</div>
          <div className="fgrp" style={{ marginTop: '20px' }}>
            <div className="fg">
              <label>Email</label>
              <input
                className="fi"
                type="email"
                placeholder="email@exemple.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleReset()}
              />
            </div>
            <button className="btn-auth" onClick={handleReset} disabled={pending}>
              {pending ? <span className="loader"></span> : <span>Envoyer le lien</span>}
            </button>
          </div>
          <div className="ac-back">
            <a onClick={() => router.push('/login')}>← Retour à la connexion</a>
          </div>
        </>
      )}
    </div>
  );
}
