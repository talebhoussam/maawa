'use client';

import { useRouter } from 'next/navigation';

export default function AdminDeniedPage() {
  const router = useRouter();
  return (
    <div className="page on" id="page-denied">
      <div className="access-denied">
        <div className="access-denied-icon">🔒</div>
        <div className="access-denied-title">Accès non autorisé</div>
        <div className="access-denied-msg">
          Votre rôle actuel ne vous permet pas d'accéder à cette section. Contactez un Super Admin pour obtenir les permissions nécessaires.
        </div>
        <button className="btn btn-primary" onClick={() => router.push('/admin/dashboard')}>
          ← Retour au Dashboard
        </button>
      </div>
    </div>
  );
}
