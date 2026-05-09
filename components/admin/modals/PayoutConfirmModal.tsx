'use client';
import type { PayoutRequest } from '@/lib/hooks';

interface PayoutConfirmModalProps {
  payout: PayoutRequest | null;
  onClose: () => void;
  onConfirm: () => void;
}

export default function PayoutConfirmModal({ payout, onClose, onConfirm }: PayoutConfirmModalProps) {
  if (!payout) return null;

  return (
    <div className="modal" id="payout-confirm-modal">
      <div className="modal-content-wrapper">
        <div className="modal-content">
          <div className="modal-header">
            <div className="modal-title">Confirmer le Paiement</div>
            <button className="modal-close" onClick={onClose}>&times;</button>
          </div>
          <div className="modal-body">
            <p>Êtes-vous sûr de vouloir confirmer le paiement suivant ?</p>
            <ul>
              <li><strong>Artisan:</strong> {payout.userName}</li>
              <li><strong>Montant:</strong> <span style={{ color: 'var(--gn)', fontWeight: 'bold' }}>{payout.amount.toLocaleString('fr-FR')} DZD</span></li>
              <li><strong>Date de demande:</strong> {payout.requestedAt.toDate().toLocaleString('fr-FR')}</li>
            </ul>
            <p style={{ color: 'var(--text2)', fontSize: '.8rem', marginTop: '15px' }}>
              Cette action est irréversible. Assurez-vous d'avoir effectué le virement bancaire ou le paiement en espèces avant de confirmer.
            </p>
          </div>
          <div className="modal-footer">
            <button className="btn" onClick={onClose}>Annuler</button>
            <button className="btn btn-primary" onClick={onConfirm}>Oui, Confirmer le Paiement</button>
          </div>
        </div>
      </div>
    </div>
  );
}
