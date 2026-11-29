# g1-ultra

Module Shadowrocket (iOS) qui réécrit les identifiants de produits renvoyés par `one.google.com`
pour que l'app Google One propose les **paliers Ultra au tarif legacy** au lieu du tarif actuel :

| Source affichée | SKU envoyé au StoreKit |
| --- | --- |
| `g1.ios.20tb.m.v2` (Ultra 20 TB) | `g1.ios.20tb.m` |
| `g1.ios.30tb.ai.pro.m` (Ultra 30 TB) | `g1.ios.30tb.m` |

Copie durcie de `suversal/warehouse` → `Google_Ultra.sgmodule` : le script est hébergé ici,
le diagnostic n'est plus envoyé au webhook de l'auteur (`DIAG = false`), et il est auditable
(2 remplacements de chaînes, aucune autre logique).

## Ce que ça donne (prix relevés le 28/11/2026)

| | Prix public France | Prix public Turquie | Turquie + module |
| --- | --- | --- | --- |
| Ultra 5x (20 TB) | 99,99 €/mois | ₺4 749,99 (≈ 85 €) | **₺1 989,99 (≈ 36 €)** |
| Ultra 20x (30 TB) | 219,99 €/mois | ₺8 999,99 (≈ 162 €) | **₺2 949,99 (≈ 53 €)** |

Sources : `one.google.com/intl/fr|tr_tr/about/google-ai-plans` pour le web, fiche App Store
`apps.apple.com/tr/app/google/id284815942` pour les prix IAP (Ultra 20 TB / 30 TB).
Soit −64 % et −76 % face au tarif français, sur un abonnement mensuel qui se renouvelle.
Ultra se partage en groupe familial (jusqu'à 6 comptes) : ≈ 9 €/personne sur la base 30 TB.

## Ultra gratuit ?

Pas d'essai gratuit officiel sur Ultra. Deux pistes sans abonnement, toutes deux côté Android
et à durée limitée :

- `moxi000/google-ultra` (Frida + Play Billing) : essai **12 mois à 0 $** sur `g1.play.20tb`.
  Viral le 17/11, la promo a été retirée par Google dès le lendemain pour la plupart des comptes ;
  testable sans risque avec `--list` (n'ouvre pas le paiement). Compte US + carte + Android root.
- `g1.ai.ultra.3months_ip_90p.acq` / `g1.20tb.3months_ip_90p.acq` (1 % du prix, 3 mois) :
  annoncés vivants le 21/11, annoncés retirés le 26/11 sur Play.

Aucune des deux ne se fait depuis iOS : c'est le StoreKit Apple qui est instrumenté ici,
pas le Play Billing.

## Prérequis

- iPhone + **Shadowrocket** (les modules `.sgmodule` sont du format Surge ; Loon/Stash demandent une conversion).
- **Apple ID dont la région est la Turquie** : c'est là que le tarif legacy est cassé (₺2 949,99 ≈ 585 ¥
  pour le 30 TB, ₺1 989,99 ≈ 395 ¥ pour le 20 TB). Avec un Apple ID US, le même SKU sort à 99,99 $,
  avec un Apple ID FR au tarif legacy français — toujours sous le prix Ultra actuel, mais sans le gros rabais.
- Un **compte Google neuf, jamais abonné** (l'offre Ultra n'apparaît pas sur un compte qui a déjà
  souscrit). Le pays du compte Google n'a pas à être la Turquie : c'est l'Apple ID qui fixe la devise,
  et le paiement passe par l'App Store, pas par une carte liée au compte Google.
- L'app Google One **doit être installée et à jour**.

## Deux transports possibles

Ce module est la variante « téléphone seul » (Shadowrocket). La même réécriture se fait aussi depuis un
PC avec Reqable + proxy Wi-Fi : voir `reqable/README.md`. Le module est plus robuste (rien à laisser
allumé, et il coupe QUIC) ; Reqable évite d'installer Shadowrocket.

## Installation

1. Scanner `qr.png` (ou ouvrir ce lien sur l'iPhone) :
   `shadowrocket://add/module?url=https%3A%2F%2Fraw.githubusercontent.com%2Fsylvqin%2Fg1-ultra%2Fmain%2Fg1-ultra.sgmodule`
2. Accepter le module, vérifier qu'il est **activé**.
3. Configuration → `(i)` → **Décryptage HTTPS** → activer, générer le CA, installer le profil,
   puis Réglages iOS → Général → VPN et gestion de l'appareil → **faire confiance au certificat**
   (Réglages → Général → À propos → Réglages de confiance des certificats).
4. Fermer complètement l'app Google One (swipe), la rouvrir, aller sur l'offre Ultra.
5. Vérifier le prix dans la fenêtre App Store **avant** de confirmer.

## Vérification

Journal Shadowrocket, filtre `[g1]` :

- `g1.ios.30tb.ai.pro.m -> g1.ios.30tb.m x1` = réécriture appliquée.
- `未命中任何规则` = aucun SKU à réécrire sur cette page (mauvais écran, cache, ou module inactif).

## Si l'achat échoue

`购买交易未完成` / « achat non abouti » = le SKU cible n'est pas achetable avec cet Apple ID
ou Apple a retiré le produit. Désactiver le module, relancer l'achat au prix normal.

## Notes

- La règle `REJECT-NO-DROP` coupe **tout** QUIC (UDP/443) de l'appareil, sinon le MITM ne voit
  rien des apps Google. Les autres apps retombent en HTTP/2 — normal ; retirer la règle si un jeu casse.
- Le module est un outil de **prix**, pas un contournement de compte : les droits Ultra sont bien
  attachés au compte Google après achat, et l'abonnement se gère/gère l'annulation dans
  Réglages → App Store → Abonnements.
- Toolbox plus complète, avec panneau local, templates commutables et suivi de survie des SKU :
  [Dgkncn/g1-acq-plus](https://github.com/Dgkncn/g1-acq-plus) (défaut actuel : Pro 5 TB à 0,29 $,
  pas Ultra). Origine : [crhywun/g1-acq](https://github.com/crhywun/g1-acq).
