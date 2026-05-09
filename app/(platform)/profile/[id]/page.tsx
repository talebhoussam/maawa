'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { toast } from '@/lib/toast';
import { db } from '@/lib/firebase';
import { doc, getDoc } from 'firebase/firestore';
import { SkeletonCard } from '@/components/Skeleton';

interface ArtisanProfile {
  displayName: string;
  trade?: string;
  wilaya?: string;
  bio?: string;
  rating?: number;
  missions?: number;
  experience?: number;
  satisfaction?: number;
  verified?: boolean;
  premium?: boolean;
  uid: string;
}

export default function ProfilePage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [profile, setProfile] = useState<ArtisanProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'portfolio' | 'avis' | 'tarifs' | 'certifs'>('portfolio');

  useEffect(() => {
    async function fetchProfile() {
      if (!id) return;
      setLoading(true);

      try {
        const snap = await getDoc(doc(db, 'users', id as string));
        if (snap.exists()) {
          setProfile({ uid: snap.id, ...snap.data() } as ArtisanProfile);
        }
      } catch (e) {
        console.error('profile fetch:', e);
      }
      setLoading(false);
    }
    fetchProfile();
  }, [id]);

  const callMaawa = () => { window.location.href = 'tel:+213233000000'; };

  if (loading) return (
    <div className="screen on" id="s-profile" style={{ padding: '14px' }}>
      <SkeletonCard lines={3} />
      <SkeletonCard lines={2} />
    </div>
  );

  if (!profile) return (
    <div className="screen on" id="s-profile" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '50vh', gap: '12px', color: 'var(--text3)' }}>
      <div style={{ fontSize: '3rem' }}>🔍</div>
      <div>Artisan introuvable</div>
      <button className="btn-outline sm" onClick={() => router.push('/explore')}>Explorer les artisans</button>
    </div>
  );

  const initials = profile.displayName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

  return (
    <div className="screen on" id="s-profile">
      <div className="card au" style={{ marginBottom: '13px' }}>
        <div className="prof-cover"></div>
        <div className="prof-body">
          <div className="prof-av-row">
            <div className="prof-av av1">{initials}</div>
            <div style={{ flex: 1, paddingTop: '30px', minWidth: '150px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                <span style={{ fontFamily: "'Sora',sans-serif", fontWeight: 800, fontSize: '1.1rem', color: 'var(--text)' }}>{profile.displayName}</span>
                {profile.verified && <span className="badge-v">✓ NIN</span>}
              </div>
              <div style={{ fontSize: '.82rem', color: 'var(--text2)', marginTop: '2px' }}>{profile.trade} · {profile.wilaya}</div>
              <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', marginTop: '4px' }}>
                <span className="badge-x">⭐ Expert</span>
                {profile.premium && <span className="badge-p">💎 Premium</span>}
              </div>
            </div>
            <div style={{ display: 'flex', gap: '5px', paddingTop: '30px', alignItems: 'center', flexWrap: 'wrap' }}>
              <button className="btn-primary" onClick={() => router.push('/quote')} id="t-prof-book">Réserver</button>
              <button className="btn-outline" onClick={() => toast('💬 Chat bientôt disponible')}>Chat</button>
              <button className="ib" onClick={() => toast('🔖 Sauvegardé !')}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m19 21-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" /></svg>
              </button>
              <button className="ib" onClick={callMaawa}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--gn)" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.62 3.38C1.62 2.18 2.53 1 3.72 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
              </button>
            </div>
          </div>

          {profile.bio && (
            <div style={{ padding: '0 16px 12px', fontSize: '.83rem', color: 'var(--text2)', lineHeight: 1.65 }}>{profile.bio}</div>
          )}

          <div className="prof-stats-row">
            <div className="pstat"><div className="pstat-v">{profile.missions ?? 0}</div><div className="pstat-l">Missions</div></div>
            <div className="pstat"><div className="pstat-v" style={{ color: 'var(--go)' }}>{profile.rating ?? 0}★</div><div className="pstat-l">Note</div></div>
            <div className="pstat"><div className="pstat-v">{profile.experience ?? 0}</div><div className="pstat-l">Ans exp.</div></div>
            <div className="pstat"><div className="pstat-v">{profile.satisfaction ?? 0}%</div><div className="pstat-l">Satisfaction</div></div>
            <div className="pstat"><div className="pstat-v" style={{ color: 'var(--gn)', fontSize: '.8rem' }}>🟢</div><div className="pstat-l">Statut</div></div>
          </div>

          <div className="prof-tabs">
            {(['portfolio', 'avis', 'tarifs', 'certifs'] as const).map(tab => (
              <button key={tab} className={`ptab${activeTab === tab ? ' on' : ''}`} onClick={() => setActiveTab(tab)}>
                {tab === 'portfolio' ? 'Portfolio' : tab === 'avis' ? 'Avis (89)' : tab === 'tarifs' ? 'Tarifs' : 'Certifications'}
              </button>
            ))}
          </div>

          {activeTab === 'portfolio' && (
            <div className="portf-grid" style={{ padding: '0 16px 16px' }}>
              {[['linear-gradient(135deg,#e8f7ff,#9adaff)', '🔧'], ['linear-gradient(135deg,#fef3c7,#fbbf24)', '🚿'], ['linear-gradient(135deg,#d1fae5,#6ee7b7)', '✅'], ['linear-gradient(135deg,#cceaff,#29b5f6)', '💧'], ['linear-gradient(135deg,#ede9fe,#c4b5fd)', '🛁'], ['linear-gradient(135deg,#ffedd5,#ea580c)', '🔩']].map(([bg, emoji], i) => (
                <div key={i} className="portf-i" style={{ background: bg }} onClick={() => toast('📸 Photo du chantier')}>{emoji}</div>
              ))}
            </div>
          )}

          {activeTab === 'avis' && (
            <div style={{ padding: '12px 16px 16px' }}>
              {[['MB', 'Mohamed B.', 'Il y a 3 jours', 'Karim est vraiment professionnel. Arrivé à l\'heure, travail impeccable. Fuite réparée en 45 min. Je recommande !'], ['SA', 'Samira A.', '1 semaine', 'Rénovation salle de bain parfaite, budget respecté. 5 étoiles ! 🙌']].map(([init, name, time, text]) => (
                <div key={init} className="review-item">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                    <div className="av3" style={{ width: '30px', height: '30px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '.65rem', color: '#fff', flexShrink: 0 }}>{init}</div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '.83rem', color: 'var(--text)' }}>{name}</div>
                      <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}><span className="stars">★★★★★</span><span style={{ fontSize: '.68rem', color: 'var(--text3)' }}>· {time}</span></div>
                    </div>
                  </div>
                  <div style={{ fontSize: '.82rem', color: 'var(--text2)', lineHeight: 1.62 }}>{text}</div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'tarifs' && (
            <div style={{ padding: '12px 16px 16px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {[['Débouchage', '1-2h', '3K–7K DZD'], ['Réparation fuite', '2-4h', '5K–15K DZD'], ['Rénovation SdB', 'Sur devis', 'Sur devis']].map(([name, duration, price]) => (
                <div key={name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '9px 11px', background: 'var(--surface2)', borderRadius: 'var(--rx)', border: '1px solid var(--border)' }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '.83rem', color: 'var(--text)' }}>{name}</div>
                    <div style={{ fontSize: '.7rem', color: 'var(--text3)' }}>{duration}</div>
                  </div>
                  <div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 700, color: 'var(--b600)' }}>{price}</div>
                </div>
              ))}
              <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '5px' }} onClick={() => router.push('/quote')}>🤖 Estimation IA gratuite</button>
            </div>
          )}

          {activeTab === 'certifs' && (
            <div style={{ padding: '12px 16px 16px', display: 'flex', flexDirection: 'column', gap: '7px' }}>
              {[['✅', 'var(--gl)', 'var(--gn)', 'Identité Vérifiée NIN', 'Maawa · 12/01/2025'], ['⭐', 'var(--gol)', 'var(--go)', 'Expert Maawa', '50+ missions · Note > 4.5/5'], ['🎓', 'var(--b100)', 'var(--b600)', 'Academy — Relation Client', 'Certifié 03/03/2025']].map(([emoji, bg, color, title, sub]) => (
                <div key={title} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px', background: bg, borderRadius: 'var(--rx)' }}>
                  <span style={{ fontSize: '1.3rem' }}>{emoji}</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '.83rem', color }}>{title}</div>
                    <div style={{ fontSize: '.7rem', color: 'var(--text2)' }}>{sub}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
