'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from '@/lib/toast';
import { useMaawa } from '@/lib/store';
import { useFeed } from '@/lib/hooks';
import { db, auth } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp, doc, updateDoc, increment } from 'firebase/firestore';
import { SkeletonList } from '@/components/Skeleton';
import ErrorBoundary from '@/components/ErrorBoundary';

const STORIES = [
  { id: 'karim', initials: 'KP', cls: 'av1' },
  { id: 'fatima', initials: 'FA', cls: 'av3' },
  { id: 'riad', initials: 'RB', cls: 'av2' },
  { id: 'lina', initials: 'LH', cls: 'av5' },
];

const CATEGORY_TAGS = ['Tous', '🔧 Plomberie', '⚡ Électricité', '🎨 Peinture', '🧱 Maçonnerie', '❄️ Clim'];

export default function FeedPage() {
  const router = useRouter();
  const { user } = useMaawa();
  const { posts, loading } = useFeed();
  const [activeTag, setActiveTag] = useState('Tous');
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());

  const filteredPosts = activeTag === 'Tous'
    ? posts
    : posts.filter(p => p.category === activeTag || p.type === activeTag.toLowerCase().replace(/[^a-z]/g, ''));

  const handleLike = async (postId: string) => {
    if (likedPosts.has(postId)) {
      toast('Déjà aimé !');
      return;
    }
    setLikedPosts(prev => new Set([...prev, postId]));
    try {
      await updateDoc(doc(db, 'feed_posts', postId), { likes: increment(1) });
    } catch { /* update locally only */ }
  };

  const handleBookmark = async (postId: string) => {
    if (!auth.currentUser) return;
    try {
      await addDoc(collection(db, 'saved'), {
        userId: auth.currentUser.uid,
        postId,
        savedAt: serverTimestamp(),
      });
      toast('🔖 Enregistré !');
    } catch {
      toast('🔖 Enregistré localement');
    }
  };

  return (
    <ErrorBoundary>
      <div className="screen on" id="s-feed">

        {/* Stories */}
        <div className="stories-row">
          <div className="story-item">
            <div className="story-add">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </div>
            <span className="story-lbl" id="t-my-story">Ma Story</span>
          </div>
          {STORIES.map(s => (
            <div key={s.id} className="story-item">
              <div className="story-ring"><div className="story-inner">
                <div className={`${s.cls}`} style={{ width: '100%', height: '100%', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '.68rem', fontWeight: 700, color: '#fff', fontFamily: "'Sora',sans-serif" }}>{s.initials}</div>
              </div></div>
              <span className="story-lbl ulink" onClick={() => router.push(`/profile/${s.id}`)}>{s.initials.charAt(0)}.</span>
            </div>
          ))}
        </div>

        {/* Category Filter */}
        <div style={{ display: 'flex', gap: '7px', overflowX: 'auto', padding: '2px 0 12px 0', scrollbarWidth: 'none' }}>
          {CATEGORY_TAGS.map(tag => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              style={{
                flexShrink: 0, padding: '5px 13px',
                background: activeTag === tag ? 'var(--b500)' : 'var(--surface2)',
                color: activeTag === tag ? '#fff' : 'var(--text2)',
                border: `1px solid ${activeTag === tag ? 'var(--b500)' : 'var(--border)'}`,
                borderRadius: '50px', fontSize: '.74rem', fontWeight: 600, cursor: 'pointer',
                transition: 'all .2s ease',
              }}
            >{tag}</button>
          ))}
        </div>

        {/* Feed */}
        {loading ? (
          <SkeletonList count={3} />
        ) : filteredPosts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: 'rgba(255,255,255,.5)' }}>
            <div style={{ fontSize: '2rem', marginBottom: '8px' }}>📭</div>
            <div>Aucun post dans cette catégorie</div>
          </div>
        ) : (
          filteredPosts.map((post, idx) => (
            <div key={post.id} className={`feed-card au${(idx % 3) + 1}`} style={{ marginBottom: '14px' }}>
              {/* Post Header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '13px 13px 10px' }}>
                <div className={`av${(idx % 4) + 1}`} style={{ width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '.68rem', fontWeight: 700, color: '#fff', flexShrink: 0, fontFamily: "'Sora',sans-serif" }}>
                  {(post.artisan || 'AA').split(' ').map((n: string) => n[0]).join('').slice(0, 2).toUpperCase()}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: '.85rem', color: 'var(--text)', fontFamily: "'Sora',sans-serif" }} className="ulink" onClick={() => router.push(`/profile/${post.authorId || post.id}`)}>
                    {post.artisan || 'Artisan Maawa'}
                  </div>
                  <div style={{ fontSize: '.68rem', color: 'var(--text3)' }}>
                    {post.trade || '🔧 Artisan'} · {post.wilaya || 'Alger'}
                  </div>
                </div>
                <span className="badge-v" style={{ fontSize: '.6rem' }}>✓ NIN</span>
              </div>

              {/* Post Content */}
              <div style={{ padding: '0 13px 10px', fontSize: '.83rem', color: 'var(--text2)', lineHeight: 1.6 }}>
                {post.description || post.title || 'Nouvelle réalisation Maawa'}
              </div>

              {/* Post Media Placeholder */}
              <div style={{
                background: `linear-gradient(135deg, hsl(${(idx * 50) % 360},60%,15%), hsl(${(idx * 50 + 60) % 360},60%,25%))`,
                height: '180px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '3rem', cursor: 'pointer', position: 'relative',
              }} onClick={() => toast('📸 Photo du chantier')}>
                {['🔧', '⚡', '🎨', '🧱', '🏠', '❄️'][idx % 6]}
                {post.type === 'reel' && (
                  <div style={{ position: 'absolute', top: '8px', right: '8px', background: 'rgba(255,165,0,.9)', padding: '3px 8px', borderRadius: '6px', fontSize: '.65rem', fontWeight: 700, color: '#fff' }}>
                    ▶ REEL
                  </div>
                )}
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '10px 13px', borderTop: '1px solid rgba(255,255,255,.06)' }}>
                <button
                  style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px', color: likedPosts.has(post.id) ? 'var(--rd)' : 'var(--text3)', fontSize: '.78rem', padding: '4px 8px', borderRadius: '8px', transition: 'all .15s' }}
                  onClick={() => handleLike(post.id)}
                >
                  {likedPosts.has(post.id) ? '❤️' : '🤍'} {(post.likes || 0) + (likedPosts.has(post.id) ? 1 : 0)}
                </button>
                <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text3)', fontSize: '.78rem', padding: '4px 8px', borderRadius: '8px' }} onClick={() => toast('💬 Commentaires')}>
                  💬 Commenter
                </button>
                <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text3)', fontSize: '.78rem', padding: '4px 8px', borderRadius: '8px' }} onClick={() => toast('↗ Partagé !')}>
                  ↗ Partager
                </button>
                <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text3)', fontSize: '.78rem', padding: '4px 8px', borderRadius: '8px', marginLeft: 'auto' }} onClick={() => handleBookmark(post.id)}>
                  🔖
                </button>
              </div>

              {/* CTA */}
              <div style={{ padding: '0 13px 13px', display: 'flex', gap: '7px' }}>
                <button className="btn-primary sm" onClick={() => router.push('/quote')}>Demander un devis</button>
                <button className="btn-outline sm" onClick={() => router.push(`/profile/${post.authorId || 'karim'}`)}>Voir profil</button>
              </div>
            </div>
          ))
        )}

        {/* New Quote CTA */}
        <div className="card" style={{ marginTop: '4px', padding: '16px', background: 'linear-gradient(145deg,var(--b800),var(--b600))', border: '1px solid var(--b400)', textAlign: 'center' }}>
          <div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 800, fontSize: '.96rem', color: '#fff', marginBottom: '6px' }}>
            🤖 Estimation IA — Gratuite
          </div>
          <div style={{ fontSize: '.79rem', color: 'rgba(255,255,255,.7)', marginBottom: '12px' }}>
            Obtenez un devis en 30 secondes pour votre prochain projet
          </div>
          <button className="btn-primary" onClick={() => router.push('/quote')}>
            Estimer mon projet →
          </button>
        </div>
      </div>
    </ErrorBoundary>
  );
}
