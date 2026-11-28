# g1-ultra

Copie durcie du module `suversal/warehouse` (`Google_Ultra.sgmodule`) : même rewrite de SKU,
sans l'upload de diagnostic vers le webhook de l'auteur (`DIAG = false`), script hébergé ici pour
que le module reste valable si le dépôt d'origine disparaît.

- Module : `g1-ultra.sgmodule`
- Script : `g1.js` (remplacements : `g1.ios.20tb.m.v2` → `g1.ios.20tb.m`, `g1.ios.30tb.ai.pro.m` → `g1.ios.30tb.m`)

## Installation (Shadowrocket, iOS)

Scanne le QR : `qr.png`

1. `gh`/navigateur : ouvrir
   `shadowrocket://add/module?url=https%3A%2F%2Fraw.githubusercontent.com%2Fsylvqin%2Fg1-ultra%2Fmain%2Fg1-ultra.sgmodule`
2. Accepter l'ajout du module, vérifier qu'il est activé.
3. Réglages → certificat : installer + approuver le CA Shadowrocket (Réglages iOS → Général → VPN et gestion de l'appareil → Profil téléchargé).
4. Activer le MITM et laisser le module actif.
5. Ouvrir l'app Google One, aller sur l'offre Google AI Ultra : le prix doit être celui du palier sans suffixe.

## Vérification

Journal Shadowrocket, filtre `[g1]` : lignes `-> ... x1` = rewrite appliqué.
`[g1] 未命中任何规则` = rien à réécrire sur cette page.

## Si l'achat échoue

Désactiver le module, relancer l'achat. Le rewrite ne touche qu'aux identifiants affichés ;
si le StoreKit renvoie une erreur, c'est que le SKU cible n'est pas achetable dans la région/compte.

## Note

La règle `REJECT-NO-DROP` coupe **tout** QUIC (UDP/443) de l'appareil ; les autres apps
retombent en HTTP/2, comportement normal. Retirer la règle si un jeu ou une app casse.
