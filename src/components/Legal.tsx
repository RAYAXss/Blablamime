import { useEffect, useState } from 'react';
import { ArrowLeft, Check, Trash2 } from 'lucide-react';

export type LegalPage = 'legal' | 'privacy';

export const LEGAL_PATHS: Record<LegalPage, string> = { legal: '/mentions-legales', privacy: '/confidentialite' };
const TITLES: Record<LegalPage, string> = { legal: 'Mentions légales', privacy: 'Confidentialité' };
const CONTACT_URL = 'https://github.com/RAYAXss/Blablamime/issues';
const UPDATED = '29 décembre 2026';

export function LegalLinks({ onOpen, className = '' }: { onOpen: (page: LegalPage) => void; className?: string }) {
  return (
    <nav aria-label="Informations légales" className={`flex justify-center gap-2 text-sm font-semibold ${className}`}>
      {(Object.keys(TITLES) as LegalPage[]).map((page) => (
        <a
          key={page}
          href={LEGAL_PATHS[page]}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey) return; // let the browser open a new tab
            e.preventDefault();
            onOpen(page);
          }}
          className="underline px-2 py-2"
        >
          {TITLES[page]}
        </a>
      ))}
    </nav>
  );
}

export function EraseDataButton({ onErase }: { onErase: () => void }) {
  const [step, setStep] = useState<'idle' | 'confirm' | 'done'>('idle');

  if (step === 'done')
    return (
      <p role="status" className="flex items-center justify-center gap-2 bg-green-100 text-green-900 rounded-2xl px-4 py-3.5 font-semibold">
        <Check size={20} /> Tes données sont effacées de cet appareil.
      </p>
    );

  if (step === 'confirm')
    return (
      <div role="group" aria-label="Confirmer l'effacement" className="bg-red-50 border border-red-200 rounded-2xl p-4">
        <p className="text-sm text-red-900 mb-3">
          Prénoms, réglages, mots déjà joués et partie en cours seront supprimés de cet appareil. C'est définitif.
        </p>
        <div className="flex gap-3">
          <button autoFocus onClick={() => setStep('idle')} className="flex-1 py-3 rounded-xl font-bold bg-white text-gray-700">
            Annuler
          </button>
          <button
            onClick={() => {
              onErase();
              setStep('done');
            }}
            className="flex-1 py-3 rounded-xl font-bold bg-red-600 text-white"
          >
            Tout effacer
          </button>
        </div>
      </div>
    );

  return (
    <button
      onClick={() => setStep('confirm')}
      className="w-full flex items-center justify-center gap-2 bg-white text-red-700 border border-red-200 rounded-2xl px-4 py-3.5 font-bold active:scale-[0.98] transition-transform"
    >
      <Trash2 size={20} /> Effacer mes données
    </button>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-2">
      <h2 className="text-lg font-black text-gray-900">{title}</h2>
      {children}
    </section>
  );
}

function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline break-words">
      {children}
    </a>
  );
}

function Contact() {
  return (
    <p>
      Écris à l'éditeur en ouvrant un message sur <Ext href={CONTACT_URL}>la page GitHub du projet</Ext> (compte GitHub
      nécessaire). Ces messages sont publics : n'y mets aucune information personnelle.
    </p>
  );
}

function LegalNotice() {
  return (
    <>
      <Block title="Éditeur">
        <p>
          Blablamime est un jeu gratuit, édité à titre non professionnel par un particulier, sous le pseudonyme RAYAXss.
        </p>
        <p>
          Comme le permet l'<Ext href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049568614">article 1-1 de la
          loi n° 2004-575 du 21 juin 2004</Ext>, l'éditeur a choisi de rester anonyme. Ses éléments d'identification sont
          détenus par l'hébergeur, qui peut les transmettre à l'autorité judiciaire.
        </p>
      </Block>
      <Block title="Hébergeur">
        <address className="not-italic">
          Vercel Inc.
          <br />
          440 N Barranca Avenue #4133
          <br />
          Covina, CA 91723, États-Unis
          <br />
          <Ext href="https://vercel.com">vercel.com</Ext>
        </address>
      </Block>
      <Block title="Contact et droit de réponse">
        <Contact />
        <p>Une demande de droit de réponse peut aussi être adressée à l'hébergeur, qui la transmet à l'éditeur.</p>
      </Block>
      <Block title="Propriété intellectuelle">
        <p>© 2026 RAYAXss tous droits réservés. Les bibliothèques libres utilisées par le jeu gardent leur propre licence.</p>
        <p>
          Les noms de personnes, d'œuvres et de marques présents sur les cartes sont seulement des mots à deviner. Ils
          appartiennent à leurs titulaires, qui n'ont aucun lien avec Blablamime.
        </p>
      </Block>
    </>
  );
}

const STORED = [
  ['Équipes et réglages de partie', 'Prénoms ou surnoms saisis, équipes, difficulté, durée, nombre de cartes, thèmes.', "Jusqu'à l'effacement."],
  ['Joueurs récents', 'Les 16 derniers prénoms utilisés, pour les proposer à nouveau.', "Jusqu'à l'effacement."],
  ['Partie en cours', 'Prénoms, équipes, scores et cartes, pour reprendre après une fermeture.', 'Supprimée quand la partie est finie ou abandonnée.'],
  ['Mots déjà joués', 'Pour éviter de retomber sur les mêmes cartes.', "Jusqu'à l'effacement."],
  ['Son et animations', 'Son, volume, vibration, animations.', "Jusqu'à l'effacement."],
];

function Privacy({ onErase }: { onErase: () => void }) {
  return (
    <>
      <Block title="En bref">
        <ul className="list-disc pl-5 space-y-1">
          <li>Pas de compte, pas de publicité, pas de mesure d'audience, pas de cookie.</li>
          <li>Les prénoms restent dans ton navigateur : le jeu ne les envoie à personne.</li>
          <li>L'hébergeur du site traite des données techniques de connexion, dont l'adresse IP.</li>
        </ul>
      </Block>
      <Block title="Ce qui est enregistré sur ton appareil">
        <p>Le jeu utilise le stockage local du navigateur (localStorage) :</p>
        <dl className="space-y-2">
          {STORED.map(([name, what, how]) => (
            <div key={name} className="bg-sky-50 rounded-xl px-4 py-3">
              <dt className="font-bold text-gray-900">{name}</dt>
              <dd>{what}</dd>
              <dd className="text-sm text-gray-600">{how}</dd>
            </div>
          ))}
        </dl>
        <p>
          Ces données servent uniquement au fonctionnement du jeu que tu demandes, c'est pourquoi aucun bandeau de
          consentement ne s'affiche. Tu peux jouer avec des surnoms ou laisser les prénoms vides.
        </p>
      </Block>
      <Block title="Effacer mes données">
        <EraseDataButton onErase={onErase} />
        <p className="text-sm text-gray-600">
          L'effacement concerne ce navigateur, sur cet appareil. Il n'agit pas sur les journaux de l'hébergeur.
        </p>
      </Block>
      <Block title="Les journaux de l'hébergeur">
        <p>
          Comme tout site, Blablamime ne peut s'afficher sans que ton appareil contacte son hébergeur, Vercel Inc. Celui-ci
          traite alors ton adresse IP, la localisation approximative (ville, pays) qui en est déduite et des informations sur
          ton appareil et ta visite.
        </p>
        <p>
          Finalité : fournir et sécuriser le site. Base légale : intérêt légitime. Destinataires : Vercel, et l'éditeur pour les
          journaux techniques visibles dans son espace d'hébergement.
        </p>
        <p>
          Durée : selon l'offre d'hébergement, Vercel annonce de 1 heure à 3 jours pour les journaux d'exécution visibles par
          l'éditeur (30 jours avec une option payante). Pour les données que Vercel conserve de son côté, consulte{' '}
          <Ext href="https://vercel.com/legal/privacy-notice">sa politique de confidentialité</Ext>.
        </p>
        <p>
          Vercel est une société américaine : ces données peuvent être traitées aux États-Unis. Elle déclare être certifiée au
          titre du cadre de protection des données UE–États-Unis (Data Privacy Framework).
        </p>
      </Block>
      <Block title="Tes droits">
        <p>
          Le responsable du traitement est l'éditeur du site, un particulier sous le pseudonyme RAYAXss. Tu peux demander l'accès,
          la rectification, l'effacement ou la limitation des données te concernant, ou t'opposer à leur traitement. L'éditeur
          n'a aucun accès à ce qui est enregistré sur ton appareil : pour ces données, utilise le bouton ci-dessus.
        </p>
        <Contact />
        <p>
          Tu peux aussi adresser une réclamation à la <Ext href="https://www.cnil.fr/fr/plaintes">CNIL</Ext>.
        </p>
      </Block>
    </>
  );
}

export function LegalScreen({
  page,
  onOpen,
  onBack,
  onErase,
}: {
  page: LegalPage;
  onOpen: (page: LegalPage) => void;
  onBack: () => void;
  onErase: () => void;
}) {
  useEffect(() => {
    const previous = document.title;
    document.title = `${TITLES[page]} · Blablamime`;
    return () => {
      document.title = previous;
    };
  }, [page]);

  return (
    <div className="min-h-screen p-4 md:py-8">
      <main className="max-w-2xl mx-auto bg-white rounded-3xl shadow-2xl p-5 md:p-8 space-y-7 text-gray-700 leading-relaxed">
        <header>
          <button onClick={onBack} className="flex items-center gap-2 py-2 mb-2 font-bold text-blue-700">
            <ArrowLeft size={20} /> Retour au jeu
          </button>
          <h1 className="text-3xl font-black text-gray-900">{TITLES[page]}</h1>
          <p className="text-sm text-gray-600 mt-1">Mise à jour : {UPDATED}</p>
        </header>
        {page === 'legal' ? <LegalNotice /> : <Privacy onErase={onErase} />}
        <LegalLinks onOpen={onOpen} className="text-gray-600 border-t border-gray-200 pt-4" />
      </main>
    </div>
  );
}
