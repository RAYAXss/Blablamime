# Blablamime 🎮

Jeu de soirée en équipes, sur un seul téléphone : fais deviner un maximum de mots, avec de moins en moins d'indices.

## 🎮 Comment jouer

1. **Qui joue ?** Saisis les prénoms (« Léa, Tom, Inès » en une fois, ou colle une liste) : ils se répartissent entre les équipes. Les joueurs des parties précédentes sont proposés, et des surnoms peuvent remplir les places vides.
2. **Réglages** : difficulté, durée d'un tour, nombre de cartes et thèmes.
3. **Jouer** : une personne tient le téléphone, son équipe cherche. Glisser à droite (ou →) = trouvé, à gauche (ou ←) = passer.
4. **Trois manches avec les mêmes cartes** :
   - **Raconte** : tous les indices sont bons, sans dire le mot écrit ;
   - **Un seul mot** : un indice, un mot ;
   - **Mime** : uniquement des gestes.
5. Chaque mot trouvé rapporte un point. Le plus gros total l'emporte.

## ✨ Fonctionnalités

- 👥 2 à 4 équipes, de tailles libres, modifiables par glisser-déposer
- 🎯 3 niveaux de difficulté, 11 thèmes, plus de 800 mots
- ⏱️ Tours de 30, 45 ou 60 s, parties de 20, 40 ou 60 cartes
- ✅ Correction des erreurs à la fin du tour, reprise d'une partie interrompue
- 🔊 Sons synthétisés, vibration et fond animé, désactivables
- 🔒 Aucun compte ni pistage : les données restent sur l'appareil et s'effacent d'un bouton

## 🚀 Développement

```bash
git clone https://github.com/RAYAXss/Blablamime.git
cd Blablamime
npm install
npm run dev        # http://localhost:5173
npm run build      # build de production
npm run preview    # prévisualiser le build
npm test           # tests
npm run lint
npm run typecheck
```

Technologies : React 18, TypeScript, Vite, Tailwind CSS, Three.js, Web Audio API.

## 🎨 Personnalisation

Les mots sont dans `src/data/cards.ts`, dans les listes `facile`, `moyen` et `difficile` de chaque thème. `npm test` vérifie qu'aucun n'est en double.

L'icône source est `public/icon.svg` ; les PNG de `public/` en sont des exports.

Toute nouvelle donnée enregistrée sur l'appareil doit être ajoutée à la page Confidentialité (`src/components/Legal.tsx`).

## 📄 Droits

© 2026 RAYAXss tous droits réservés
