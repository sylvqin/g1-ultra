# Variante Reqable (PC)

Même réécriture que `../g1-ultra.sgmodule`, mais faite depuis le Mac : Reqable en proxy système,
l'iPhone passe par le Wi-Fi avec un proxy manuel vers l'IP du Mac, certificat Reqable installé et
approuvé, puis deux règles de remplacement sur `https://one.google.com/ai?*` :

```
30tb.ai.pro.m -> 30tb.m
20tb.m.v2     -> 20tb.m
```

Les deux règles s'appliquent avec l'action « modifier le corps » (substitution de chaîne), URL en
`ANY`, et le wildcard `*?` doit être actif sur le motif.

## Ordre exact

1. Reqable → démarrer le proxy ; relever `IP:port`.
2. iPhone → Wi-Fi → `(i)` → Proxy → Manuel → IP + port du Mac.
3. `http://cert.reqable.com/ca` sur l'iPhone → installer le profil → **Réglages → Général → À propos
   → Réglages de confiance des certificats → activer Reqable Proxy CA**.
4. Règles ci-dessus, cochées, puis `Debug → Rewrite` : cocher la règle **et** « Activer la
   réécriture ».
5. Proxy de second niveau vers le VPN local (Clash Verge `127.0.0.1:7897`, mode « autoriser »).
6. Google One → compte neuf → l'offre Ultra apparaît → vérifier le prix dans la fenêtre App Store.

## Après l'achat

Wi-Fi → Proxy → Désactivé. Sinon, Reqable fermé = téléphone sans réseau.

## Différences avec le module

- Un proxy HTTP ne voit que le TCP : si l'app tente du QUIC, la page peut rester vide. Le module
  Shadowrocket règle ça avec `REJECT-NO-DROP` sur UDP/443.
- Le Mac doit rester allumé et Reqable actif pendant toute l'opération.
- Tout le trafic HTTPS du téléphone transite et est déchiffré par le Mac : à faire sur le Wi-Fi de la
  maison, pas sur un réseau public.
- Reqable gratuit suffit (règles illimitées, 1 proxy de second niveau).
