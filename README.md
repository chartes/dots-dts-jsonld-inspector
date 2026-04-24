# Inspecteur JSON-LD DTS

Page web pour **valider, analyser et inspecter des documents JSON-LD conformes à la spécification [DTS 1.0](https://dtsapi.org/specifications/versions/v1.0/) (Distributed Text Services)**.

## Fonctionnalités

- Validation JSON et JSON-LD
- Expansion et analyse RDF (via [jsonld.js](https://github.com/digitalbazaar/jsonld.js/) / N-Quads)
- Vérification des règles DTS (tests unitaires)
- Inspection des mappings :
  - DTS
  - Dublin Core
  - extensions (schema.org, etc.)
- Détection d’alertes et collisions de contexte
- Visualisation :
  - table des triples RDF
  - graphe dépliable