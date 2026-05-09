'use client';

import { useRouter } from 'next/navigation';

export default function CategoriesPage() {
  const router = useRouter();
  const open = (slug: string) => router.push('/categories/' + slug);
  return (
    <div className="screen on" id="s-categories">
      <div className="pg-title au" id="t-cat-title">Catégories de Services</div>
      <div className="pg-sub au" id="t-cat-sub">32 métiers artisanaux · Algérie</div>
      <div className="cat-masonry">
        <div className="cat-item au" onClick={() => open('plomb')} role="button" tabIndex={0}>
          <div className="cat-bg" style={{ background: 'linear-gradient(135deg,#e8f7ff,#9adaff)', height: '148px' }}>🔧</div>
          <div className="cat-overlay"></div>
          <div className="cat-lbl"><div className="cat-name" id="t-cat-plomb">Plomberie</div><div className="cat-count">1 247</div></div>
          <button className="cat-follow" id="t-follow-btn">Suivre</button>
        </div>
        {/* Source has TWO onclick attrs here (openCategory('gros') and openCategory('paint')). Browser keeps the first; we do the same. */}
        <div className="cat-item au" onClick={() => open('gros')} role="button" tabIndex={0}>
          <div className="cat-bg" style={{ background: 'linear-gradient(135deg,#d1fae5,#6ee7b7)', height: '108px' }}>🎨</div>
          <div className="cat-overlay"></div>
          <div className="cat-lbl"><div className="cat-name" id="t-cat-paint">Peinture & Déco</div><div className="cat-count">892</div></div>
          <button className="cat-follow">Suivre</button>
        </div>
        <div className="cat-item au" onClick={() => open('elec')} role="button" tabIndex={0}>
          <div className="cat-bg" style={{ background: 'linear-gradient(135deg,#e8f7ff,#0072b0)', height: '175px' }}>🏗️</div>
          <div className="cat-overlay"></div>
          <div className="cat-lbl"><div className="cat-name" id="t-cat-gros">Gros Œuvre</div><div className="cat-count">438</div></div>
          <button className="cat-follow">Suivre</button>
        </div>
        <div className="cat-item au1" onClick={() => open('menu')} role="button" tabIndex={0}>
          <div className="cat-bg" style={{ background: 'linear-gradient(135deg,#fef3c7,#fbbf24)', height: '132px' }}>⚡</div>
          <div className="cat-overlay"></div>
          <div className="cat-lbl"><div className="cat-name" id="t-cat-elec">Électricité</div><div className="cat-count">2 108</div></div>
          <button className="cat-follow">Suivre</button>
        </div>
        <div className="cat-item au1" onClick={() => open('macon')} role="button" tabIndex={0}>
          <div className="cat-bg" style={{ background: 'linear-gradient(135deg,#ffedd5,#ea580c)', height: '156px' }}>🪚</div>
          <div className="cat-overlay"></div>
          <div className="cat-lbl"><div className="cat-name" id="t-cat-menu">Menuiserie</div><div className="cat-count">671</div></div>
          <button className="cat-follow">Suivre</button>
        </div>
        <div className="cat-item au2" onClick={() => open('carrel')} role="button" tabIndex={0}>
          <div className="cat-bg" style={{ background: 'linear-gradient(135deg,#e8f7ff,#29b5f6)', height: '115px' }}>🧱</div>
          <div className="cat-overlay"></div>
          <div className="cat-lbl"><div className="cat-name" id="t-cat-macon">Maçonnerie</div><div className="cat-count">543</div></div>
          <button className="cat-follow">Suivre</button>
        </div>
        <div className="cat-item au2" onClick={() => open('clim')} role="button" tabIndex={0}>
          <div className="cat-bg" style={{ background: 'linear-gradient(135deg,#ede9fe,#7c3aed)', height: '140px' }}>🏠</div>
          <div className="cat-overlay"></div>
          <div className="cat-lbl"><div className="cat-name" id="t-cat-carrel">Carrelage</div><div className="cat-count">784</div></div>
          <button className="cat-follow">Suivre</button>
        </div>
        <div className="cat-item au3" onClick={() => open('jard')} role="button" tabIndex={0}>
          <div className="cat-bg" style={{ background: 'linear-gradient(135deg,#cffafe,#0891b2)', height: '148px' }}>❄️</div>
          <div className="cat-overlay"></div>
          <div className="cat-lbl"><div className="cat-name" id="t-cat-clim">Climatisation</div><div className="cat-count">329</div></div>
          <button className="cat-follow">Suivre</button>
        </div>
        <div className="cat-item au3" onClick={() => open('serr')} role="button" tabIndex={0}>
          <div className="cat-bg" style={{ background: 'linear-gradient(135deg,#d1fae5,#059669)', height: '122px' }}>🌿</div>
          <div className="cat-overlay"></div>
          <div className="cat-lbl"><div className="cat-name" id="t-cat-jard">Jardinage</div><div className="cat-count">215</div></div>
          <button className="cat-follow">Suivre</button>
        </div>
        <div className="cat-item au4" onClick={() => open('toit')} role="button" tabIndex={0}>
          <div className="cat-bg" style={{ background: 'linear-gradient(135deg,#e0f2fe,#0284c7)', height: '136px' }}>🚪</div>
          <div className="cat-overlay"></div>
          <div className="cat-lbl"><div className="cat-name" id="t-cat-serr">Serrurerie</div><div className="cat-count">188</div></div>
          <button className="cat-follow">Suivre</button>
        </div>
        <div className="cat-item au4" onClick={() => open('ferr')} role="button" tabIndex={0}>
          <div className="cat-bg" style={{ background: 'linear-gradient(135deg,#fce7f3,#ec4899)', height: '150px' }}>🏚️</div>
          <div className="cat-overlay"></div>
          <div className="cat-lbl"><div className="cat-name" id="t-cat-toit">Toiture</div><div className="cat-count">267</div></div>
          <button className="cat-follow">Suivre</button>
        </div>
        <div className="cat-item au5">
          <div className="cat-bg" style={{ background: 'linear-gradient(135deg,#f1f5f9,#64748b)', height: '118px' }}>🔩</div>
          <div className="cat-overlay"></div>
          <div className="cat-lbl"><div className="cat-name" id="t-cat-ferr">Ferronnerie</div><div className="cat-count">142</div></div>
          <button className="cat-follow">Suivre</button>
        </div>
      </div>
    </div>
  );
}
