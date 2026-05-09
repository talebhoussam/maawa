'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from '@/lib/toast';
import { useChat } from '@/lib/hooks';
import { db, auth } from '@/lib/firebase';
import { useNotifications } from '@/lib/hooks';
import { doc, updateDoc, collection, addDoc, onSnapshot, query, orderBy, serverTimestamp } from 'firebase/firestore';

interface Message {
  id: string;
  text: string;
  senderId: string;
  createdAt: any;
}

export default function ChatPage() {
  const router = useRouter();
  const { chats } = useChat();
  const { notifications } = useNotifications();
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [msgText, setMsgText] = useState('');
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const uid = auth.currentUser?.uid;

  const activeChat = chats.find(c => c.id === activeChatId);

  // Real-time messages listener for active chat
  useEffect(() => {
    if (!activeChatId || !db) return;
    const q = query(
      collection(db, 'chats', activeChatId, 'messages'),
      orderBy('createdAt', 'asc')
    );
    const unsub = onSnapshot(q, snap => {
      setMessages(snap.docs.map(d => ({ id: d.id, ...d.data() } as Message)));
    });
    return unsub;
  }, [activeChatId]);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const openChat = (chatId: string) => {
    setActiveChatId(chatId);
    setMessages([]);
  };

  const sendMessage = async () => {
    if (!msgText.trim() || !activeChatId || !uid) return;
    setSending(true);
    const text = msgText.trim();
    setMsgText('');
    try {
      await addDoc(collection(db, 'chats', activeChatId, 'messages'), {
        text,
        senderId: uid,
        createdAt: serverTimestamp(),
      });
      // Update lastMessage in chat doc
      await updateDoc(doc(db, 'chats', activeChatId), {
        lastMessage: text,
        time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
      });
    } catch (err) {
      console.error('Send message error:', err);
      toast('Erreur lors de l\'envoi');
    } finally {
      setSending(false);
    }
  };

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <div className="screen on" id="s-chat">
      <div className="page-title-row">
        <div className="pt-head">💬 Messages</div>
        <div className="pt-sub">{chats.length} conversations · {chats.reduce((s, c) => s + (c.unread || 0), 0)} non lus</div>
      </div>

      {/* Conversation List */}
      {!activeChatId && (
        <div className="chat-list">
          {chats.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px', color: 'rgba(255,255,255,.5)' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '8px' }}>💬</div>
              <div>Aucune conversation</div>
              <div style={{ fontSize: '.75rem', marginTop: '6px', color: 'rgba(255,255,255,.35)' }}>
                Réservez un artisan pour commencer à chatter
              </div>
            </div>
          ) : (
            chats.map((c) => (
              <div
                key={c.id}
                className={`chat-item ${c.unread > 0 ? 'unread' : ''}`}
                onClick={() => openChat(c.id)}
              >
                <div className="ci-av av1" style={{ position: 'relative' }}>
                  {(c.name || 'AA').substring(0, 2).toUpperCase()}
                  <div style={{ position: 'absolute', bottom: '1px', right: '1px', width: '9px', height: '9px', borderRadius: '50%', background: 'var(--gn)', border: '2px solid var(--surface)' }} />
                </div>
                <div className="ci-body">
                  <div className="ci-top">
                    <span className="ci-name">
                      <span className="ulink" onClick={e => { e.stopPropagation(); router.push(`/profile/${c.id}`); }}>
                        {c.name}
                      </span>
                    </span>
                    <span className="ci-time">{c.time}</span>
                  </div>
                  <div className="ci-preview"><span>{c.lastMessage}</span></div>
                </div>
                {c.unread > 0 && <div className="ci-badge">{c.unread}</div>}
              </div>
            ))
          )}
        </div>
      )}

      {/* Chat Window — opens when conversation is selected */}
      {activeChatId && activeChat && (
        <div className="chat-window card" style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 160px)', marginTop: '0' }}>
          {/* Header */}
          <div className="cw-header">
            <button className="ib" onClick={() => setActiveChatId(null)}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6" /></svg>
            </button>
            <div className="cw-av av1">{(activeChat.name || 'AA').substring(0, 2).toUpperCase()}</div>
            <div>
              <div className="cw-name">{activeChat.name}</div>
              <div style={{ fontSize: '.64rem', color: 'var(--gn)', fontWeight: 600 }}>● En ligne</div>
            </div>
            <div style={{ marginLeft: 'auto', display: 'flex', gap: '4px' }}>
              <button className="ib" onClick={() => toast('📞 Appel VoIP — Bientôt')}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.62 3.38C1.62 2.18 2.53 1 3.72 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
              </button>
              <button className="ib" onClick={() => router.push(`/profile/${activeChatId}`)}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="cw-messages" style={{ flex: 1, overflowY: 'auto', padding: '14px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {messages.length === 0 && (
              <div style={{ textAlign: 'center', color: 'rgba(255,255,255,.4)', fontSize: '.8rem', marginTop: '20px' }}>
                Début de la conversation. Dites bonjour ! 👋
              </div>
            )}
            {messages.map(msg => {
              const isMe = msg.senderId === uid;
              return (
                <div key={msg.id} style={{ display: 'flex', justifyContent: isMe ? 'flex-end' : 'flex-start' }}>
                  <div
                    className={`msg-bubble ${isMe ? 'me' : 'them'}`}
                    style={{ maxWidth: '75%' }}
                  >
                    {msg.text}
                  </div>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* SafePay Banner */}
          <div style={{ background: 'var(--gl)', borderTop: '1px solid var(--gn)', padding: '6px 14px', fontSize: '.68rem', color: 'var(--gn)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
            🔒 SafePay activé · Paiement sécurisé via Maawa
            <button style={{ marginLeft: 'auto', background: 'var(--gn)', color: '#fff', border: 'none', borderRadius: '6px', padding: '3px 8px', fontSize: '.65rem', fontWeight: 700, cursor: 'pointer' }} onClick={() => router.push('/wallet')}>
              Payer
            </button>
          </div>

          {/* Input */}
          <div className="cw-input-row">
            <button className="ib" onClick={() => toast('📎 Pièce jointe — Bientôt')}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" /></svg>
            </button>
            <input
              type="text"
              className="cw-input"
              placeholder="Message…"
              value={msgText}
              onChange={e => setMsgText(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage()}
              disabled={sending}
            />
            <button className="btn-primary sm" onClick={sendMessage} disabled={sending || !msgText.trim()}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
