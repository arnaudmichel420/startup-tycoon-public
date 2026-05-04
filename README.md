# Startup Tycoon Public

## Commandes

- `npm install` : installe les dependances du projet.
- `npm run dev` : lance le serveur de developpement Next.js.
- `npm run build` : genere la version de production.
- `npm run start` : lance la version de production apres un build.
- `npm run lint` : verifie le code avec ESLint.

## Structure

- `app/page.tsx` : contient la page publique qui charge `public-stats.json`.
- `app/layout.tsx` : contient le layout racine de l'application.
- `app/globals.css` : contient les styles globaux et l'import Tailwind.
- `public/public-stats.json` : contient les statistiques publiques basees sur le store Zustand du jeu.
- `public` : contient les fichiers statiques servis depuis la racine du site.
- `next.config.ts` : contient la configuration Next.js.
- `tsconfig.json` : contient la configuration TypeScript.
- `eslint.config.mjs` : contient la configuration ESLint.

## SSR et hydration

1. Le HTML est visible avant le JavaScript parce que Next.js peut generer une premiere version HTML de la page cote serveur. Le navigateur recoit donc deja une structure lisible et affichable, meme si le bundle JavaScript React n'a pas encore ete telecharge, parse et execute.

2. L'hydration est l'etape ou React reprend ce HTML deja present dans la page et le relie a la logique JavaScript de l'application. Apres l'hydration, les composants deviennent interactifs : les hooks comme `useEffect`, les events comme `onClick`, les states et les mises a jour React peuvent fonctionner.

3. SSR ne veut pas dire "pas de JS". Le SSR sert surtout a envoyer du HTML initial plus tot, pour l'affichage, le SEO et la performance percue. Mais si la page contient des composants interactifs, comme le chargement de `public-stats.json` dans `app/page.tsx`, le JavaScript reste necessaire cote navigateur pour hydrater React et executer cette logique.

## Comparaison CSR vs SSR/SSG

`/stats` est en CSR. `/public-stats` est en SSR/SSG.

Lighthouse :

- `/stats` : performance 100, FCP 0.4 s, LCP 0.5 s, TBT 0 ms, CLS 0, Speed Index 0.4 s.
- `/public-stats` : performance 100, FCP 0.2 s, LCP 0.5 s, TBT 80 ms, CLS 0, Speed Index 0.2 s.

HTML initial :

- `/stats` contient surtout `<div id="root"></div>`. Le contenu arrive apres execution du JavaScript.
- `/public-stats` contient deja du HTML genere par Next.js, avec du contenu visible avant l'hydration.

SEO : SSR/SSG est meilleur, car le contenu est directement present dans le HTML. En CSR, les robots doivent executer le JavaScript pour voir la page. C'est moins fiable pour l'indexation, surtout si le bot ne lance pas tout le JS. Pour une page publique de stats, avoir le titre et les donnees dans le HTML aide donc le referencement.

FCP/LCP : SSR/SSG affiche plus vite le premier contenu ici (`0.2 s` contre `0.4 s`). Le LCP reste identique (`0.5 s`) car les pages sont simples. La difference se voit surtout au debut du chargement : le navigateur a deja du HTML a peindre. En CSR, il doit attendre que JavaScript construise l'interface.

Cout serveur : CSR coute moins cher au serveur, car il sert surtout des fichiers statiques. SSR coute plus cher, car le serveur genere le HTML a la demande. SSG limite ce cout en generant le HTML au build. Le serveur travaille donc moins a chaque visite, mais les donnees peuvent etre moins fraiches si elles ne sont pas regenerees. Pour des stats publiques, SSG est adapte si on accepte une mise a jour periodique.
