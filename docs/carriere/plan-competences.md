# « Est-ce que je sais reprendre une app Symfony ? »

Réponse courte : **oui pour le cœur du métier, pas encore pour l'inconnu total.** Et c'est
normal : personne ne te demandera d'être autonome sur une base que tu n'as jamais vue le
premier jour.

## Ce que « reprendre une app » veut vraiment dire

Ce n'est pas réécrire. C'est, dans l'ordre :

1. **La faire tourner en local** (Docker, base de données, variables d'environnement).
2. **Lire et cartographier** : quelles entités, quels services, quel chemin pour une requête.
3. **Trouver le point d'entrée** d'un bug (profiler Symfony, logs, `dump`, tests).
4. **Changer une petite chose sans casser le reste** (une règle métier, un formulaire, un import).
5. **Livrer** : branche, revue, mise en prod, vérification.

Sur les 5, tu sais déjà faire 1, 3 et 5 — tu l'as fait pendant trois ans sur ALM. Ce qui te
manque, c'est l'entraînement sur **du code que tu n'as pas écrit** et un peu d'outillage.

## Où tu en es (auto-évaluation honnête)

| Compétence | Niveau | Commentaire |
|---|---|---|
| PHP 8 / Symfony (routing, services, DI) | Solide | 3 ans dessus, tu peux en parler |
| Doctrine, entités, migrations | Correct | à consolider sur les relations complexes |
| Twig / htmx | Solide | tu as livré avec, c'est rare et ça plaît |
| Lire du code inconnu | À entraîner | le vrai manque, et il se comble vite |
| Tests PHPUnit | Bases | savoir écrire 3 tests sur du code existant suffit au début |
| Docker | Notions | **un week-end**, pas un diplôme |
| CI (GitHub Actions) | À consolider | 2 h pour un workflow propre |
| Déploiement | Correct | tu as déjà mis en prod |
| SQL / debug en prod | Correct | à garder visible en entretien |

## Ce qui n'est PAS demandé

- Être administrateur système.
- Connaître Kubernetes, Terraform, l'architecture hexagonale par cœur.
- Avoir un GitHub à 500 étoiles.
- Avoir 5 ans d'expérience pour un poste qui en demande 2.

Les offres « 5 ans minimum » sur des postes Symfony à 38 k€, c'est du tri automatique. Postule
quand même quand le reste correspond.

## Plan de 3 semaines (2 h par jour)

### Semaine 1 — Docker et faire tourner une app inconnue

Objectif : `docker compose up` sur une app Symfony que tu n'as pas écrite.

```bash
git clone https://github.com/symfony/demo
cd demo
# écrire un docker-compose.yml : php-fpm + nginx + mysql (ou sqlite)
docker compose up -d
```

À savoir expliquer à la fin : différence image / conteneur, volume, réseau, variable
d'environnement, `docker compose logs`, `docker compose exec php bash`.

Livrable : le `docker-compose.yml` et un `README` de 10 lignes dans un de tes repos.

### Semaine 2 — Tests et CI

Objectif : prouver que tu ne casses pas ce que tu touches.

- Ajoute **3 tests PHPUnit** sur une partie existante (un service, une règle métier).
- Ajoute un workflow GitHub Actions : `composer install`, `phpunit`, `phpstan` niveau 5.
- Ajoute un badge dans le README.

C'est exactement ce qu'un recruteur regarde quand il doute d'un profil : « est-ce qu'il
teste ? ». Trois tests bien choisis valent mieux que 60 % de couverture.

### Semaine 3 — Reprendre vraiment

Objectif : corriger deux issues dans un projet que tu n'as pas écrit.

- Prends un projet Symfony open source de taille moyenne (pas Symfony lui-même).
- Choisis deux issues étiquetées `good first issue` ou `bug`.
- Corrige, ouvre une PR, écris un commentaire clair.
- Même si la PR n'est pas mergée : tu as un lien public qui prouve que tu sais entrer dans
  une base inconnue.

C'est ça, la preuve. Pas un certificat de plus.

## Comment en parler en entretien

> « Je n'ai pas encore repris une application que je n'avais pas écrite en production. Ce que
> j'ai fait, c'est m'y préparer : j'ai dockerisé une app Symfony existante, ajouté des tests et
> une CI, et corrigé deux issues dans un projet open source. Sur ALM, j'ai maintenu et fait
> évoluer une app pendant trois ans, donc je connais la partie “ne pas casser ce qui tourne”.
> Ce qui me manque, c'est votre domaine — et ça, ça s'apprend en quelques semaines. »

Cette phrase est vraie, précise, et elle rassure plus qu'un « je suis expert ». Les recruteurs
techniques repèrent le bluff en deux questions ; l'honnêteté calibrée, ils la respectent.

## Et le freelance ?

Reprendre une app inconnue **en freelance**, sans filet, c'est plus risqué : le client attend
un résultat en jours, pas en semaines. C'est une bonne raison de faire le CDI d'abord. Tu
apprends la reprise d'app inconnue avec des collègues, et tu revends cette compétence plus
cher en indépendant ensuite.

## Ce qu'il faut arrêter de dire

- « Je connais à peine Docker. » → « Je sais dockeriser une app PHP simple. »
- « Je ne sais pas reprendre une app. » → « Je n'ai pas encore fait de reprise en prod, mais
  je m'y entraîne concrètement. »
- « Je ne trouve rien parce que je n'ai pas d'expérience. » → « J'ai trois ans de production
  sur une app métier, je dois juste le rendre visible. »
