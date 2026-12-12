import React, { useEffect, useState } from 'react';
import { Arrow } from '../util.jsx';
import './maquette3d.css';

// Page /3d/ : offre de maquettes 3D de rénovation (architectes, ingénieurs, communes, privés).
// Branchée sur le site depuis src/main.jsx, sans modifier pages/site.jsx.
const EXT = { target: '_blank', rel: 'noopener noreferrer' };

function Steps({ items }) {
  return (
    <div className="coprod-steps" style={{ gridTemplateColumns: 'repeat(' + items.length + ', 1fr)' }}>
      {items.map((s, i) => <div className="cs" key={i}><div className="n">0{i + 1}</div><h5 className="disp">{s.k}</h5><p>{s.p}</p></div>)}
    </div>
  );
}

/* ───────────── MAQUETTE 3D · OFFRE PROFESSIONNELS ET COMMUNES ───────────── */
// Offre de maquettes 3D de projets de rénovation (architectes, ingénieurs, communes, privés).
// Les exemples réutilisent les maquettes déjà publiées dans public/.
const MAQ_EXAMPLES = [
  { id: 'renomize', name: 'Renomize', place: 'La Tour-de-Peilz', kind: 'Immeuble résidentiel', src: '/renomize/maquette-3d.html', page: '/renomize/',
    d: 'Rénovation énergétique globale : toiture entièrement solaire, façade préfabriquée active et isolation périphérique.' },
  { id: 'landeron', name: 'Le Landeron', place: 'Le Landeron', kind: 'Toiture et CEL', src: '/landeron/maquette-3dl.html', page: '/landeron/',
    d: 'Maquette de la toiture solaire accompagnée de la carte des adresses de la communauté électrique locale et du budget par variante.' },
  { id: 'cure', name: 'Rue de la Cure', place: 'Crissier', kind: 'Bâtiment existant', src: '/cure/maquette-3d.html', page: '/cure/',
    d: 'Le bâtiment dans son contexte réel, avec terrain, bâtiments voisins et ensoleillement selon la date et l’heure.' },
];
const MAQ_BASE = 250;
const MAQ_VARIANT = 100;
const MAQ_OPTIONS = [
  { id: 'budget', price: 250, h: 'Budget de la rénovation', p: 'Estimation des coûts par poste et par variante : toiture, façades, isolation, installation solaire.' },
  { id: 'cel', price: 250, h: 'Rentabilité et carte CEL', p: 'Production, autoconsommation, temps de retour et carte des participants potentiels à une communauté électrique locale.' },
  { id: 'thermique', price: 250, h: 'Bilan thermique et gain d’énergie', p: 'Comparaison de l’existant et du projet : besoins de chaleur, pertes par l’enveloppe et énergie économisée.' },
];
const MAQ_AUDIENCES = [
  { h: 'Architectes', p: 'Présentez le projet au maître d’ouvrage et comparez les variantes de façade et de toiture dans le contexte réel.' },
  { h: 'Ingénieurs', p: 'Partagez une base commune avec le bureau d’études : géométrie, orientation, ombrages et surfaces utiles.' },
  { h: 'Communes', p: 'Rendez un projet public lisible pour le conseil et la population, en ligne, sans logiciel à installer.' },
  { h: 'Propriétaires', p: 'Visualisez votre rénovation avant de vous engager et décidez en connaissant le budget et les gains.' },
];
const MAQ_INCLUDED = [
  'Bâtiment existant et projet, dans le terrain et le bâti voisin (données swisstopo)',
  'Comparaison avant / après en un clic',
  'Ensoleillement selon la date et l’heure',
  'Mise en ligne sur une adresse web à partager, consultable sur ordinateur, tablette et téléphone',
];
const MAQ_EXPERTISE = [
  { h: 'Expertise CECB', price: '1’000 CHF', p: 'Certificat énergétique cantonal des bâtiments : la classe énergétique de l’enveloppe et de l’efficacité globale du bâtiment.' },
  { h: 'CECB Plus', price: '3’000 CHF', p: 'Le CECB complété d’un rapport de conseil avec des variantes de rénovation chiffrées, souvent demandé pour obtenir les subventions.' },
  { h: 'Audit Chauffez renouvelable', price: 'Selon les conditions du programme', p: 'Conseil pour remplacer un chauffage fossile ou électrique par une solution renouvelable, dans le cadre du programme Chauffez renouvelable.' },
];
const MAQ_STEPS = [
  { k: 'Vous nous envoyez', p: 'L’adresse, des photos de l’extérieur du bâtiment et les plans s’ils existent, avec les variantes à étudier.' },
  { k: 'Nous modélisons', p: 'Le bâtiment est construit dans son contexte réel, avec les options choisies.' },
  { k: 'En moins de 48 h', p: 'La maquette est mise en ligne et vous recevez le lien à partager.' },
  { k: 'Vous ajustez', p: 'Vos remarques sont intégrées pour finaliser la présentation.' },
];
const chf = (n) => n.toLocaleString('fr-CH').replace(/[  \s]/g, '’') + ' CHF';

function MaqConfigurator() {
  const [variants, setVariants] = useState(0);
  const [opts, setOpts] = useState({});
  const total = MAQ_BASE + variants * MAQ_VARIANT + MAQ_OPTIONS.reduce((t, o) => t + (opts[o.id] ? o.price : 0), 0);
  const chosen = [
    variants ? `${variants} variante${variants > 1 ? 's' : ''}` : null,
    ...MAQ_OPTIONS.filter((o) => opts[o.id]).map((o) => o.h.toLowerCase()),
  ].filter(Boolean);
  const href = '/contact/?type=professionnel&maquette=1' + (chosen.length ? '&options=' + encodeURIComponent(chosen.join(', ')) : '') + '#formulaire';
  return (
    <div className="maq-config">
      <div className="maq-config-list">
        <div className="maq-row is-base">
          <div><h4 className="disp">Maquette 3D en ligne</h4><p>Existant et projet dans leur contexte, mis en ligne et partageable.</p></div>
          <div className="maq-price disp">{chf(MAQ_BASE)}</div>
        </div>
        <div className="maq-row">
          <div><h4 className="disp">Variantes supplémentaires</h4><p>Chaque variante de projet (matériaux, toiture, façade, implantation) comparable dans la même maquette.</p></div>
          <div className="maq-side">
            <div className="maq-stepper" role="group" aria-label="Nombre de variantes">
              <button type="button" onClick={() => setVariants(Math.max(0, variants - 1))} disabled={!variants} aria-label="Retirer une variante">−</button>
              <output aria-live="polite">{variants}</output>
              <button type="button" onClick={() => setVariants(Math.min(9, variants + 1))} aria-label="Ajouter une variante">+</button>
            </div>
            <div className="maq-price disp">+ {chf(MAQ_VARIANT)}<span>par variante</span></div>
          </div>
        </div>
        {MAQ_OPTIONS.map((o) => (
          <label className={'maq-row is-option' + (opts[o.id] ? ' on' : '')} key={o.id}>
            <input type="checkbox" checked={!!opts[o.id]} onChange={(e) => setOpts({ ...opts, [o.id]: e.target.checked })} />
            <span className="maq-check" aria-hidden="true" />
            <div><h4 className="disp">{o.h}</h4><p>{o.p}</p></div>
            <div className="maq-price disp">+ {chf(o.price)}</div>
          </label>
        ))}
      </div>
      <aside className="maq-total">
        <div className="eyebrow">Votre maquette</div>
        <div className="maq-total-v disp" aria-live="polite">{chf(total)}</div>
        <ul>
          <li>Maquette 3D en ligne</li>
          {chosen.map((c) => <li key={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</li>)}
        </ul>
        <a className="btn btn-lg btnlink" href={href}>Commander ma maquette <Arrow /></a>
        <p>Prix indicatif pour un bâtiment. Livraison en moins de 48 h dès réception des photos de l’extérieur et des plans, s’ils existent.</p>
      </aside>
    </div>
  );
}

// Le site déclare <base href="/"> : un lien « #tarifs » mènerait à l'accueil.
// On fait donc défiler la page nous-mêmes jusqu'à la section des tarifs.
function scrollToTarifs(event) {
  if (event) event.preventDefault();
  document.getElementById('tarifs')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function PageMaquette3D() {
  const [ex, setEx] = useState(MAQ_EXAMPLES[0].id);
  const current = MAQ_EXAMPLES.find((e) => e.id === ex);
  useEffect(() => {
    if (window.location.hash !== '#tarifs') return undefined;
    const timer = setTimeout(() => document.getElementById('tarifs')?.scrollIntoView({ block: 'start' }), 600);
    return () => clearTimeout(timer);
  }, []);
  return (
    <div className="maq-page">
      <section className="pro-intro first maq-hero">
        <div className="eyebrow">Architectes · ingénieurs · communes · propriétaires</div>
        <h1 className="disp site-hero-title">Votre projet de rénovation <span>en maquette 3D.</span></h1>
        <p>Nous modélisons votre bâtiment dans son contexte réel et mettons la maquette en ligne. Vos clients, votre conseil communal ou vos partenaires la font tourner, comparent l’existant et le projet et suivent le soleil, depuis un simple lien.</p>
        <div className="maq-hero-facts">
          <div><strong className="disp">&lt; 48 h</strong><span>délai de réalisation</span></div>
          <div><strong className="disp">Photos + plans</strong><span>photos de l’extérieur, plans si existants</span></div>
        </div>
        <div className="maq-hero-cta">
          <a className="btn btn-lg btnlink" href="/3d/#tarifs" onClick={scrollToTarifs}>Voir les tarifs <Arrow /></a>
          <span className="maq-from">Dès <strong className="disp">{chf(MAQ_BASE)}</strong></span>
        </div>
      </section>

      <section className="maq-examples">
        <div className="eyebrow">Exemples en ligne</div>
        <h2 className="disp">Essayez nos maquettes.</h2>
        <div className="maq-tabs" role="tablist" aria-label="Exemples de maquettes">
          {MAQ_EXAMPLES.map((e) => (
            <button key={e.id} type="button" role="tab" aria-selected={ex === e.id} className={ex === e.id ? 'on' : ''} onClick={() => setEx(e.id)}>
              <strong>{e.name}</strong><span>{e.place} · {e.kind}</span>
            </button>
          ))}
        </div>
        <div className="renomize-model maq-model">
          <iframe key={current.id} src={current.src} title={`Maquette 3D interactive · ${current.name}, ${current.place}`} loading="lazy" allow="fullscreen" />
        </div>
        <p className="renomize-note maq-note">
          {current.d}{' '}<a href={current.page}>Voir le projet</a>{' · '}<a href={current.src} {...EXT}>Plein écran</a>
          <br />Bâtiments, terrain et orthophoto © swisstopo (swissBUILDINGS3D, swissALTI3D, SWISSIMAGE).
        </p>
      </section>

      <section className="pro-support maq-for">
        <div className="eyebrow">Pour qui</div>
        <h2 className="disp">Un outil pour convaincre et décider.</h2>
        <div className="maq-aud">
          {MAQ_AUDIENCES.map((a) => <article key={a.h}><h3 className="disp">{a.h}</h3><p>{a.p}</p></article>)}
        </div>
        <div className="maq-included">
          <h3 className="disp">Inclus dans chaque maquette</h3>
          <ul>{MAQ_INCLUDED.map((i) => <li key={i}>{i}</li>)}</ul>
        </div>
      </section>

      <section className="maq-pricing" id="tarifs">
        <div className="eyebrow">Tarifs</div>
        <h2 className="disp">Composez votre maquette.</h2>
        <p className="maq-lead">Une base à {chf(MAQ_BASE)}, puis seulement les analyses dont votre projet a besoin.</p>
        <MaqConfigurator />
      </section>

      <section className="maq-expert">
        <div className="eyebrow">Services supplémentaires</div>
        <h2 className="disp">Et après la maquette ?</h2>
        <p className="maq-lead">Pour aller plus loin, nos experts partenaires réalisent les expertises énergétiques de votre bâtiment.</p>
        <div className="maq-expert-grid">
          {MAQ_EXPERTISE.map((e) => (
            <article key={e.h}>
              <h3 className="disp">{e.h}</h3>
              <div className={'maq-expert-price disp' + (/CHF$/.test(e.price) ? '' : ' is-text')}>{e.price}</div>
              <p>{e.p}</p>
              <a href={'/contact/?type=professionnel&maquette=1&options=' + encodeURIComponent(e.h.toLowerCase()) + '#formulaire'}>Demander <Arrow /></a>
            </article>
          ))}
        </div>
        <p className="maq-expert-note">Expertises réalisées par des experts CECB partenaires de Climacy.</p>
      </section>

      <section className="maq-process">
        <div className="eyebrow">Comment ça marche</div>
        <h2 className="disp">De vos photos au lien partagé, en moins de 48 h.</h2>
        <Steps items={MAQ_STEPS} />
        <a className="grid-cta" href="/contact/?type=professionnel&maquette=1#formulaire">
          <div>
            <div className="eyebrow">Maquette 3D · rénovation</div>
            <div className="disp gc-title">Parlons de <span>votre projet.</span></div>
          </div>
          <span className="gc-btn">Commander ma maquette<Arrow /></span>
        </a>
      </section>
    </div>
  );
}

export { PageMaquette3D };
