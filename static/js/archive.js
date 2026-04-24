const DTS_CONTEXT_URL = "https://dtsapi.org/context/v1.0.json";
const BASE_IRI = "https://example.org/base/";
const RDF_TYPE = "http://www.w3.org/1999/02/22-rdf-syntax-ns#type";
const DTS_NS = "https://dtsapi.org/v1.0#";
const DCT_NS = "http://purl.org/dc/terms/";
const SCHEMA_NS = "https://schema.org/";
const DTS_CONTEXT_DOCUMENT = {
    "@context": {
        "dts": "https://dtsapi.org/v1.0#",
        "dct": "http://purl.org/dc/terms/",

        "CitableUnit": "dts:CitableUnit",
        "CitationTree": "dts:CitationTree",
        "CiteStructure": "dts:CiteStructure",
        "Collection": "dts:Collection",
        "EntryPoint": "dts:EntryPoint",
        "MetadataObject": "dts:MetadataObject",
        "Navigation": "dts:Navigation",
        "Pagination": "dts:Pagination",
        "Resource": "dts:Resource",

        "citationTrees": "dts:citationTrees",
        "citeStructure": "dts:citeStructure",
        "description": "dts:description",

        "lang": "@language",
        "value": "@value",
        "dublinCore": {
            "@id": "@nest",
            "@context": {
                "@vocab": "http://purl.org/dc/terms/",
                "description": {
                    "@id": "dct:description"
                },
                "identifier": {
                    "@id": "dct:identifier"
                },
                "title": {
                    "@id": "dct:title"
                }
            }
        },
        "end": "dts:end",
        "extensions": {
            "@id": "@nest",
            "@context": {
                "@vocab": null
            }
        },
        "first": "dts:first",
        "last": "dts:last",
        "member": "dts:member",
        "next": "dts:next",
        "previous": "dts:previous",
        "ref": "dts:ref",
        "resource": "dts:resource",
        "start": "dts:start",
        "title": "dts:title",
        "view": "dts:view",

        "citeType": "dts:citeType",
        "collection": "dts:collection",
        "document": "dts:document",
        "download": "dts:download",
        "dtsVersion": "dts:dtsVersion",
        "identifier": "dts:identifier",
        "level": "dts:level",
        "mediaTypes": "dts:mediaTypes",
        "navigation": "dts:navigation",
        "parent": "dts:parent",
        "totalChildren": "dts:totalChildren",
        "totalParents": "dts:totalParents"

    }
};
const defaultLoader = jsonld.documentLoaders.xhr();

async function customDocumentLoader(url) {
    if (url === DTS_CONTEXT_URL) {
        return {
            contextUrl: null,
            documentUrl: url,
            document: DTS_CONTEXT_DOCUMENT
        };
    }

    return defaultLoader(url);
}

const sample = {
    "@context": [
        "https://dtsapi.org/context/v1.0.json",
        {
            "dots": "https://github.com/chartes/dots/"
        }
    ],
    "dtsVersion": "1-alpha",
    "@id": "eneide_B",
    "@type": "Resource",
    "title": "Traduction de l'Énéide par Octovien de Saint-Gelais",
    "description": "Édition par Lucien Dugaz de la traduction par Octovien de Saint-Gelais de l’Énéide de Virgile d’après les manuscrits Fr. 861 (Paris, BnF) et Ms. Codex 9094 (Philadelphia, University of Pennsylvania).",
    "totalItems": 0,
    "totalChildren": 0,
    "totalParents": 1,
    "document": "http://dev.chartes.psl.eu/dots/api/dts/document?resource=eneide_B{?ref,start,end,tree,mediaType}",
    "navigation": "http://dev.chartes.psl.eu/dots/api/dts/navigation?resource=eneide_B{?ref,start,end,tree,down}",
    "download": {
        "application/tei+xml": "https://dev.chartes.psl.eu/dots/api/dts/document?resource=eneide_B"
    },
    "citationTrees": {
        "@type": "CitationTree",
        "maxCiteDepth": 2,
        "citeStructure": {
            "@type": "CiteStructure",
            "citeType": null,
            "citeStructure": {
                "@type": "CiteStructure",
                "citeType": null
            }
        }
    },
    "dublinCore": {
        "identifier": "https://dev.chartes.psl.eu/dots/api/dts/collection?id=eneide_B",
        "title": "Traduction de l'Énéide par Octovien de Saint-Gelais",
        "isVersionOf": [
            "https://www.wikidata.org/wiki/Q60220",
            "https://portail.biblissima.fr/fr/ark:/43093/oedatadbf26c09b11cfd8be1763b8ad0d847ecb82abd1e",
            "https://data.bnf.fr/fr/ark:/12148/cb12008287t"
        ],
        "creator": [
            "Virgile",
            "Octovien de Saint-Gelais (traducteur)"
        ],
        "contributor": [
            "Frédéric Duval",
            "Lucien Dugaz"
        ],
        "created": "1500",
        "language": [
            "la",
            "fr"
        ],
        "coverage": "1914/1944",
        "source": [
            "Paris, Bibliothèque nationale de France, Fr. 861",
            "Philadelphia, University of Pennsylvania, Ms. Codex 9094"
        ],
        "description": "Édition par Lucien Dugaz de la traduction par Octovien de Saint-Gelais de l’Énéide de Virgile d’après les manuscrits Fr. 861 (Paris, BnF) et Ms. Codex 9094 (Philadelphia, University of Pennsylvania).",
        "publisher": "École nationale des chartes – PSL",
        "issued": "2026",
        "license": "https://creativecommons.org/licenses/by-nc-nd/3.0/fr/",
        "rights": "© École nationale des chartes – PSL",
        "bibliographicalCitation": "Lucien Dugaz (éd.), Traduction de l'Énéide par Octovien de Saint-Gelais, École nationale des chartes - PSL, Paris, 2026.",
        "relation": [
            "https://dev.chartes.psl.eu/elec/cjc/document/justinien_codex_notice?refId=françaises#française_1"
        ]
    },
    "extensions": {
        "@context": {
            "schema": "https://schema.org/",
            "Book": "schema:Book",
            "Organization": "schema:Organization",
            "Person": "schema:Person",
            "contributor": "schema:contributor",
            "creator": "schema:creator",
            "dateCreated": "schema:dateCreated",
            "datePublished": "schema:datePublished",
            "inLanguage": "schema:inLanguage",
            "isBasedOn": "schema:isBasedOn",
            "isVersionOf": "schema:isVersionOf",
            "name": "schema:name",
            "publisher": "schema:publisher",
            "relatedLink": "schema:relatedLink",
            "license": "schema:license",
            "citation": "schema:citation",
            "roleName": "schema:roleName",
            "sameAs": "schema:sameAs",
            "temporalCoverage": "schema:temporalCoverage"
        },
        "@type": "Book",
        "name": "Traduction de l'Énéide par Octovien de Saint-Gelais",
        "isVersionOf": {
            "@type": "CreativeWork",
            "@id": "https://www.wikidata.org/wiki/Q60220",
            "name": "Énéide",
            "sameAs": [
                "https://portail.biblissima.fr/fr/ark:/43093/oedatadbf26c09b11cfd8be1763b8ad0d847ecb82abd1e",
                "https://data.bnf.fr/fr/ark:/12148/cb12008287t"
            ]
        },
        "creator": [
            {
                "@id": "https://www.wikidata.org/wiki/Q1398",
                "@type": "Person",
                "name": "Virgile",
                "sameAs": "https://data.bnf.fr/fr/ark:/12148/cb11887823w"
            },
            {
                "@id": "https://www.wikidata.org/wiki/Q714562",
                "@type": "Person",
                "name": "Octovien de Saint-Gelais",
                "roleName": "translator",
                "sameAs": "https://data.bnf.fr/fr/ark:/12148/cb12014303g"
            }
        ],
        "contributor": [
            {
                "@id": "https://www.wikidata.org/wiki/Q28777003",
                "@type": "Person",
                "name": "Frédéric Duval",
                "roleName": "editor",
                "sameAs": [
                    "https://www.idref.fr/096268247",
                    "http://data.bnf.fr/ark:/12148/cb136157348"
                ]
            },
            {
                "@id": "#dugaz",
                "@type": "Person",
                "name": "Lucien Dugaz"
            }
        ],
        "dateCreated": "1500",
        "inLanguage": [
            "la",
            "fr"
        ],
        "temporalCoverage": "1500/1550",
        "isBasedOn": [
            {
                "@type": "CreativeWork",
                "@id": "https://archivesetmanuscrits.bnf.fr/ark:/12148/cc511105",
                "name": "Paris, Bibliothèque nationale de France, Fr. 861",
                "sameAs": [
                    "https://gallica.bnf.fr/ark:/12148/btv1b8470048t",
                    "https://portail.biblissima.fr/fr/43093/mdata00969165e802ddde4e8a52c9df2e8c4b946297c2"
                ]
            },
            {
                "@type": "CreativeWork",
                "@id": "https://portail.biblissima.fr/fr/43093/mdatac766688ef23ebc8f6c0a058d5ad9c014395907f2",
                "name": "Philadelphia, University of Pennsylvania, Ms. Codex 9094"
            }
        ],
        "publisher": {
            "@type": "Organization",
            "@id": "https://www.chartes.psl.eu/",
            "name": "École nationale des chartes – PSL"
        },
        "datePublished": "2026",
        "license": {
            "@type": "CreativeWork",
            "@id": "https://creativecommons.org/licenses/by-nc-nd/3.0/fr/",
            "name": "CC BY-NC-ND 3.0 FR"
        },
        "citation": "Lucien Dugaz (éd.), Traduction de l'Énéide par Octovien de Saint-Gelais, École nationale des chartes - PSL, Paris, 2026.",
        "relatedLink": [
            "https://dev.chartes.psl.eu/elec/cjc/document/justinien_codex_notice?refId=françaises#française_1"
        ]
    }
};
const jsonInput = document.getElementById("jsonInput");
const statusBox = document.getElementById("status");
const validationMode = document.getElementById("validationMode");
const tripleCount = document.getElementById("tripleCount");
const resolvedCount = document.getElementById("resolvedCount");
const collisionCount = document.getElementById("collisionCount");
const resolvedBody = document.getElementById("resolvedBody");
const vocabFilter = document.getElementById("vocabFilter");
let currentMappingRows = [];
const collisionBody = document.getElementById("collisionBody");
const contextBody = document.getElementById("contextBody");
const tripleBody = document.getElementById("tripleBody");
const graphTree = document.getElementById("graphTree");
const sampleBtn = document.getElementById("sampleBtn");
const formatBtn = document.getElementById("formatBtn");
const clearBtn = document.getElementById("clearBtn");
const expandAllTreeBtn = document.getElementById("expandAllTreeBtn");
const collapseAllTreeBtn = document.getElementById("collapseAllTreeBtn");

function debounce(fn, delay = 300) {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), delay);
    };
}

function escapeHtml(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

function setStatus(kind, html) {
    statusBox.className = `status ${kind}`;
    statusBox.innerHTML = html;
}

function normalizeInputForControlledContexts(json) {
    const cloned = structuredClone(json);
    if (Array.isArray(cloned["@context"])) {
        cloned["@context"] = cloned["@context"].map(ctx => {
            if (ctx === DTS_CONTEXT_URL) return DTS_CONTEXT_DOCUMENT["@context"];
            return ctx;
        });
    } else if (cloned["@context"] === DTS_CONTEXT_URL) {
        cloned["@context"] = DTS_CONTEXT_DOCUMENT["@context"];
    }
    return cloned;
}

function termToString(term) {
    if (!term) return "";
    if (term.termType === "Literal") {
        const datatype = term.datatype?.value ? `^^${term.datatype.value}` : "";
        const language = term.language ? `@${term.language}` : "";
        return `"${term.value}"${language}${datatype}`;
    }
    if (term.termType === "BlankNode") return `_:${term.value}`;
    return term.value;
}

function objectComparableValues(term) {
    if (!term) return [];
    const values = [String(term.value)];
    if (term.termType === "NamedNode") {
        values.push(term.value.replace(BASE_IRI, ""));
    }
    return values;
}

async function parseJsonLdWithJsonLdJs(jsonText) {
    const json = JSON.parse(jsonText);

    const nquads = await jsonld.toRDF(json, {
        format: "application/n-quads",
        base: BASE_IRI,
        documentLoader: customDocumentLoader
    });

    return parseNQuads(nquads);
}

function parseNQuads(nquads) {
    return nquads
        .split("\n")
        .map(line => line.trim())
        .filter(Boolean)
        .map(line => {
            const match = line.match(/^(\S+)\s+(\S+)\s+(.+)\s+\.$/);

            if (!match) {
                return null;
            }

            const [, subjectRaw, predicateRaw, objectRaw] = match;

            return {
                subject: parseNQuadTerm(subjectRaw),
                predicate: parseNQuadTerm(predicateRaw),
                object: parseNQuadTerm(objectRaw)
            };
        })
        .filter(Boolean);
}

function parseNQuadTerm(raw) {
    if (raw.startsWith("<") && raw.endsWith(">")) {
        return {
            termType: "NamedNode",
            value: raw.slice(1, -1)
        };
    }

    if (raw.startsWith("_:")) {
        return {
            termType: "BlankNode",
            value: raw.slice(2)
        };
    }

    if (raw.startsWith('"')) {
        const literalMatch = raw.match(/^"((?:\\"|[^"])*)"(?:@([a-zA-Z-]+)|\^\^<([^>]+)>)?$/);

        return {
            termType: "Literal",
            value: literalMatch ? literalMatch[1].replace(/\\"/g, '"') : raw,
            language: literalMatch?.[2] || "",
            datatype: {
                value: literalMatch?.[3] || "http://www.w3.org/2001/XMLSchema#string"
            }
        };
    }

    return {
        termType: "Unknown",
        value: raw
    };
}

function collectSectionEntries(value, path, section, entries = []) {
    if (!value || typeof value !== "object") return entries;
    if (Array.isArray(value)) {
        value.forEach((item, index) => {
            collectSectionEntries(item, `${path}[${index}]`, section, entries);
        });
        return entries;
    }
    for (const [key, child] of Object.entries(value)) {
        if (key === "@context") continue;
        const currentPath = `${path}.${key}`;
        if (key !== "@context") {
            entries.push({
                section,
                path: currentPath,
                property: key,
                value: child,
                valueLabel: valuePreview(child)
            });
        }
        if (child && typeof child === "object") {
            collectSectionEntries(child, currentPath, section, entries);
        }
    }
    return entries;
}

function valuePreview(value) {
    if (value === null) return "null";
    if (Array.isArray(value)) return value.map(valuePreview).join(" | ");
    if (typeof value === "object") {
        if (value["@id"]) return value["@id"];
        if (value["@value"]) return value["@value"];
        if (value["@type"]) return `Objet @type=${Array.isArray(value["@type"]) ? value["@type"].join(", ") : value["@type"]}`;
        return "Objet imbriqué";
    }
    return String(value);
}

function entryExpectedNamespace(entry) {
    if (entry.section === "dublinCore") {
        if (entry.property.startsWith("@")) return null;
        return DCT_NS;
    }
    if (entry.section === "extensions") {
        if (entry.property.startsWith("@")) return null;
        return SCHEMA_NS;
    }
    return null;
}

function entryCandidateValues(entry) {
    const value = entry.value;
    const values = [];
    if (value === null) {
        values.push("null");
    } else if (Array.isArray(value)) {
        for (const item of value) {
            values.push(...entryCandidateValues({...entry, value: item}));
        }
    } else if (typeof value === "object") {
        if (value["@id"]) values.push(String(value["@id"]));
        if (value["@value"]) values.push(String(value["@value"]));
        if (value["@type"]) {
            if (Array.isArray(value["@type"])) values.push(...value["@type"].map(String));
            else values.push(String(value["@type"]));
        }
    } else {
        values.push(String(value));
    }
    return values.filter(Boolean);
}

function findMatchingQuads(entry, quads) {
    if (entry.property === "@context") return [];
    if (entry.property === "@type") {
        const values = entryCandidateValues(entry);
        return quads.filter(q => {
            if (q.predicate.value !== RDF_TYPE) return false;
            return values.some(v =>
                q.object.value === v ||
                q.object.value.endsWith(`#${v}`) ||
                q.object.value.endsWith(`/${v}`)
            );
        });
    }
    if (entry.property === "@id") {
        return [];
    }
    const candidateValues = entryCandidateValues(entry);
    if (!candidateValues.length && typeof entry.value === "object") {
        return [];
    }
    return quads.filter(q => {
        const objectValues = objectComparableValues(q.object);
        return candidateValues.some(v => objectValues.includes(v));
    });
}

async function expandJsonLd(json) {
    return await jsonld.expand(json, {
        base: BASE_IRI,
        documentLoader: customDocumentLoader
    });
}

function extractExpandedRoot(expanded) {
    if (Array.isArray(expanded)) return expanded[0] || {};
    return expanded || {};
}

function expandedValuePreview(values) {
    if (!Array.isArray(values)) return "";

    return values.map(item => {
        if (item["@value"] !== undefined) return String(item["@value"]);
        if (item["@id"] !== undefined) return String(item["@id"]);
        if (item["@list"]) return expandedValuePreview(item["@list"]);
        return JSON.stringify(item);
    }).join(" | ");
}

function inspectExpandedObject(originalObj, expandedObj, path, expectedNs, rows, alerts) {
    if (!originalObj || typeof originalObj !== "object") return;

    for (const [key, value] of Object.entries(originalObj)) {
        if (key === "@context") continue;

        const currentPath = `${path}.${key}`;

        if (key === "@id") {
            rows.push({
                path: currentPath,
                property: key,
                predicate: "@id",
                value: String(value),
                ok: true,
                status: "Identifiant JSON-LD"
            });
            continue;
        }

        if (key === "@type") {
            rows.push({
                path: currentPath,
                property: key,
                predicate: RDF_TYPE,
                value: Array.isArray(value) ? value.join(" | ") : String(value),
                ok: true,
                status: "Type JSON-LD"
            });
            continue;
        }

        const candidatePredicates = Object.keys(expandedObj || {}).filter(k => !k.startsWith("@"));

        let matchedPredicate = null;
        let matchedValues = null;

        for (const predicate of candidatePredicates) {
            const expandedValues = expandedObj[predicate];

            const valueLabel = valuePreview(value);
            const expandedLabel = expandedValuePreview(expandedValues);

            if (
                expandedLabel === valueLabel ||
                expandedLabel.includes(valueLabel) ||
                valueLabel.includes(expandedLabel)
            ) {
                matchedPredicate = predicate;
                matchedValues = expandedValues;
                break;
            }
        }

        if (!matchedPredicate) {
            alerts.push({
                level: "error",
                path: currentPath,
                detail: `Impossible de retrouver la propriété "${key}" dans l'expansion JSON-LD.`
            });

            rows.push({
                path: currentPath,
                property: key,
                predicate: "NON RÉSOLU",
                value: valuePreview(value),
                ok: false,
                status: "Non résolu"
            });
        } else {
            const ok = !expectedNs || matchedPredicate.startsWith(expectedNs);

            if (!ok) {
                alerts.push({
                    level: "warn",
                    path: currentPath,
                    detail: `"${key}" est résolu vers "${matchedPredicate}", hors du namespace attendu "${expectedNs}".`
                });
            }

            rows.push({
                path: currentPath,
                property: key,
                predicate: matchedPredicate,
                value: expandedValuePreview(matchedValues),
                ok,
                status: ok ? "OK" : "Namespace inattendu"
            });
        }

        if (value && typeof value === "object" && !Array.isArray(value)) {
            const nestedExpanded = matchedPredicate && expandedObj?.[matchedPredicate]?.[0]
                ? expandedObj[matchedPredicate][0]
                : {};

            inspectExpandedObject(value, nestedExpanded, currentPath, expectedNs, rows, alerts);
        }

        if (Array.isArray(value)) {
            value.forEach((item, index) => {
                if (item && typeof item === "object") {
                    const nestedExpanded = matchedPredicate && expandedObj?.[matchedPredicate]?.[index]
                        ? expandedObj[matchedPredicate][index]
                        : {};

                    inspectExpandedObject(item, nestedExpanded, `${currentPath}[${index}]`, expectedNs, rows, alerts);
                }
            });
        }
    }
}

function resolveDublinCoreKey(key) {
    if (key.startsWith("@")) return key;
    if (key.includes(":")) {
        const [prefix, local] = key.split(":");
        if (prefix === "dct") return `${DCT_NS}${local}`;
    }
    return `${DCT_NS}${key}`;
}

const contextCache = new Map();

async function loadContextDocument(url) {
    if (url === DTS_CONTEXT_URL) return DTS_CONTEXT_DOCUMENT["@context"];

    if (contextCache.has(url)) return contextCache.get(url);

    const promise = (async () => {
        const loaded = await customDocumentLoader(url);
        const doc = loaded.document;
        return doc["@context"] || doc;
    })();

    contextCache.set(url, promise);
    return promise;
}

function expandTerm(term, context) {
    if (!term || term.startsWith("@")) return term;

    if (term.includes(":")) {
        const [prefix, ...rest] = term.split(":");
        const local = rest.join(":");
        const prefixIri = context[prefix];

        if (typeof prefixIri === "string") {
            return prefixIri + local;
        }

        return term;
    }

    const def = context[term];

    if (typeof def === "string") {
        return expandTerm(def, context);
    }

    if (def && typeof def === "object" && typeof def["@id"] === "string") {
        return expandTerm(def["@id"], context);
    }

    if (context["@vocab"]) {
        return context["@vocab"] + term;
    }

    return null;
}

async function resolveContext(contextInput, inherited = {}, alerts = [], path = "$.@context") {
    let context = {...inherited};

    if (!contextInput) return context;

    const entries = Array.isArray(contextInput) ? contextInput : [contextInput];

    for (const entry of entries) {
        if (typeof entry === "string") {
            try {
                const remoteContext = await loadContextDocument(entry);
                context = await resolveContext(remoteContext, context, alerts, `${path} -> ${entry}`);
            } catch (error) {
                alerts.push({
                    level: "error",
                    path,
                    detail: `Impossible de charger le contexte distant ${entry} : ${error.message || error}`
                });
            }
            continue;
        }

        if (!entry || typeof entry !== "object") continue;

        for (const [key, value] of Object.entries(entry)) {
            if (key === "@context") continue;

            const oldValue = context[key];

            let newValue = value;

            if (value && typeof value === "object") {

                if (value["@context"]) {

                    newValue = value; // garder le contexte imbriqué

                } else if (typeof value["@id"] === "string") {

                    newValue = value["@id"];

                }

            }

            if (
                oldValue !== undefined &&
                JSON.stringify(oldValue) !== JSON.stringify(newValue)
            ) {
                alerts.push({
                    level: "warn",
                    path,
                    detail: `Collision de contexte : "${key}" redéfini de ${JSON.stringify(oldValue)} vers ${JSON.stringify(newValue)}`
                });
            }

            context[key] = newValue;
        }
    }

    return context;
}

function resolveExtensionsKey(key, context = {}) {
    if (key.startsWith("@")) return key;

    if (key.includes(":")) {
        const [prefix, local] = key.split(":");
        const prefixIri = context[prefix];

        if (typeof prefixIri === "string") {
            return prefixIri + local;
        }
    }

    const def = context[key];

    if (typeof def === "string") {
        if (def.includes(":")) {
            const [prefix, local] = def.split(":");
            const prefixIri = context[prefix];

            if (typeof prefixIri === "string") {
                return prefixIri + local;
            }
        }

        if (def.startsWith("http://") || def.startsWith("https://")) {
            return def;
        }
    }

    if (context["@vocab"]) {
        return context["@vocab"] + key;
    }

    return null;
}

function collectMappingRowsFromJson(obj, path, section, rows, alerts, extensionsContext = {}) {
    if (!obj || typeof obj !== "object") return;

    for (const [key, value] of Object.entries(obj)) {
        if (key === "@context") continue;

        const currentPath = `${path}.${key}`;

        let predicate = null;
        let expectedNs = null;

        if (section === "dublinCore") {
            predicate = resolveDublinCoreKey(key);
            expectedNs = DCT_NS;
        }

        if (section === "extensions") {
            predicate = resolveExtensionsKey(key, extensionsContext);
            expectedNs = SCHEMA_NS;
        }

        const ok = predicate && (!expectedNs || predicate.startsWith(expectedNs));

        rows.push({
            path: currentPath,
            property: key,
            predicate: predicate || "NON RÉSOLU",
            value: valuePreview(value),
            ok,
            status: ok ? "OK" : "Non résolu"
        });

        if (!ok) {
            alerts.push({
                level: "warn",
                path: currentPath,
                detail: `"${key}" n'est pas résolu dans le contexte ${section}.`
            });
        }

        if (value && typeof value === "object" && !Array.isArray(value)) {
            collectMappingRowsFromJson(value, currentPath, section, rows, alerts, extensionsContext);
        }

        if (Array.isArray(value)) {
            value.forEach((item, index) => {
                if (item && typeof item === "object") {
                    collectMappingRowsFromJson(item, `${currentPath}[${index}]`, section, rows, alerts, extensionsContext);
                }
            });
        }
    }
}

async function buildMappingRows(json, alerts) {
    const rows = [];
    const rootContext = await resolveContext(json["@context"], {}, alerts, "$.@context");

    const dtsOnly = {};
    for (const [key, value] of Object.entries(json)) {
        if (key === "@context") continue;
        if (key === "dublinCore") continue;
        if (key === "extensions") continue;
        dtsOnly[key] = value;
    }

    collectMappingRowsFromJsonWithContext(
        dtsOnly,
        "$",
        "dts",
        rows,
        alerts,
        rootContext,
        DTS_NS
    );

    if (json.dublinCore) {
        const dublinContextDef = rootContext.dublinCore;
        let dublinContext = {...rootContext};

        if (dublinContextDef && typeof dublinContextDef === "object" && dublinContextDef["@context"]) {
            dublinContext = await resolveContext(
                dublinContextDef["@context"],
                rootContext,
                alerts,
                "$.dublinCore.@context"
            );
        }

        collectMappingRowsFromJsonWithContext(
            json.dublinCore,
            "$.dublinCore",
            "dublinCore",
            rows,
            alerts,
            dublinContext,
            DCT_NS
        );
    }

    if (json.extensions) {
        let extensionsContext = {...rootContext};

        if (json.extensions["@context"]) {
            extensionsContext = await resolveContext(
                json.extensions["@context"],
                rootContext,
                alerts,
                "$.extensions.@context"
            );
        }

        collectMappingRowsFromJsonWithContext(
            json.extensions,
            "$.extensions",
            "extensions",
            rows,
            alerts,
            extensionsContext,
            null
        );
    }

    return rows;
}

function collectMappingRowsFromJsonWithContext(
    obj,
    path,
    section,
    rows,
    alerts,
    context,
    expectedNs = null
) {
    if (!obj || typeof obj !== "object") return;

    for (const [key, value] of Object.entries(obj)) {
        if (key === "@context") continue;

        const currentPath = `${path}.${key}`;

        let predicate = null;
        let status = "OK";

        if (key === "@id") {
            predicate = "@id";
            status = "Identifiant JSON-LD";
        } else if (key === "@type") {
            predicate = RDF_TYPE;
            status = "Type JSON-LD";
        } else {
            predicate = expandTerm(key, context);
        }

        let ok = Boolean(predicate);

        const isJsonLdKeyword =
            key.startsWith("@") ||
            predicate === RDF_TYPE ||
            predicate === "@id";

        if (
            expectedNs &&
            predicate &&
            !isJsonLdKeyword &&
            !predicate.startsWith(expectedNs)
        ) {
            ok = false;
            status = "Namespace inattendu";
            alerts.push({
                level: "warn",
                path: currentPath,
                detail: `"${key}" est résolu vers "${predicate}", hors du namespace attendu "${expectedNs}".`
            });
        }

        if (!predicate) {
            status = "Non résolu";
            alerts.push({
                level: "warn",
                path: currentPath,
                detail: `"${key}" n'est pas résolu dans le contexte actif.`
            });
        }

        rows.push({
            section,
            vocab: vocabFromIri(predicate || "NON RÉSOLU"),
            path: currentPath,
            property: key,
            predicate: predicate || "NON RÉSOLU",
            value: valuePreview(value),
            ok,
            status
        });

        if (value && typeof value === "object" && !Array.isArray(value)) {
            collectMappingRowsFromJsonWithContext(
                value,
                currentPath,
                section,
                rows,
                alerts,
                context,
                expectedNs
            );
        }

        if (Array.isArray(value)) {
            value.forEach((item, index) => {
                if (item && typeof item === "object") {
                    collectMappingRowsFromJsonWithContext(
                        item,
                        `${currentPath}[${index}]`,
                        section,
                        rows,
                        alerts,
                        context,
                        expectedNs
                    );
                }
            });
        }
    }
}

function validateDts(json, quads) {
    const rules = [];

    function add(rule, ok, detail) {
        rules.push({rule, ok, detail});
    }

    const ctx = json["@context"];
    const hasDtsContext = Array.isArray(ctx)
        ? ctx.includes(DTS_CONTEXT_URL) || ctx.some(item => item && typeof item === "object" && item.dts === DTS_NS)
        : ctx === DTS_CONTEXT_URL || (ctx && typeof ctx === "object" && ctx.dts === DTS_NS);
    add("JSON-LD : @context", Boolean(ctx), "Le document doit contenir @context.");
    add("DTS : contexte DTS", hasDtsContext, `Le contexte DTS attendu est ${DTS_CONTEXT_URL}.`);
    add("DTS : @id", typeof json["@id"] === "string", "Un identifiant @id est attendu.");
    const dtsTypes = Array.isArray(json["@type"])
        ? json["@type"]
        : json["@type"] !== undefined
            ? [json["@type"]]
            : [];

    const allowedDtsTypes = ["Resource", "Collection"];

    add(
        "DTS : @type",
        dtsTypes.some(type => allowedDtsTypes.includes(type)),
        'Le type @type DTS doit contenir "Resource" ou "Collection".'
    );
    add("DTS : dtsVersion", typeof json.dtsVersion === "string", "La propriété dtsVersion est attendue.");
    add("DTS : title", typeof json.title === "string", "La propriété title est attendue.");
    add(
        "DTS : totalChildren",
        Number.isInteger(json.totalChildren) && json.totalChildren >= 0,
        "La propriété totalChildren doit être un entier positif ou nul."
    );

    add(
        "DTS : totalParents",
        Number.isInteger(json.totalParents) && json.totalParents >= 0,
        "La propriété totalParents doit être un entier positif ou nul."
    );

    add(
        "DTS : totalItems",
        json.totalItems === undefined || (Number.isInteger(json.totalItems) && json.totalItems >= 0),
        "La propriété totalItems, si présente, doit être un entier positif ou nul."
    );

    add(
        "DTS : document",
        typeof json.document === "string" && json.document.length > 0,
        "La propriété document doit être une chaîne non vide."
    );

    add(
        "DTS : navigation",
        typeof json.navigation === "string" && json.navigation.length > 0,
        "La propriété navigation doit être une chaîne non vide."
    );

    add(
        "DTS : citationTrees",
        json.citationTrees === undefined || typeof json.citationTrees === "object",
        "La propriété citationTrees, si présente, doit être un objet."
    );
    add("DTS : dublinCore", json.dublinCore && typeof json.dublinCore === "object", "La propriété dublinCore devrait être un objet.");
    add(
        "DTS : extensions",
        json.extensions === undefined ||
        (json.extensions !== null && typeof json.extensions === "object" && !Array.isArray(json.extensions)),
        "La propriété extensions est optionnelle, mais si elle est présente, elle doit être un objet."
    );
    const hasAllowedDtsType = quads.some(q =>
        q.predicate.value === RDF_TYPE &&
        [`${DTS_NS}Resource`, `${DTS_NS}Collection`].includes(q.object.value)
    );

    add(
        "RDF : @type Resource ou Collection",
        hasAllowedDtsType,
        `Le parseur doit produire rdf:type ${DTS_NS}Resource ou ${DTS_NS}Collection.`
    );

    return rules;

}

function dtsRulesToAlerts(rules) {
    return rules
        .filter(rule => !rule.ok)
        .map(rule => ({
            level: "error",
            path: "$",
            detail: `${rule.rule} : ${rule.detail}`
        }));
}

function vocabFromIri(iri) {
    if (!iri) return "unknown";
    if (iri === "@id") return "jsonld";
    if (iri === RDF_TYPE) return "rdf";
    if (iri.startsWith(DTS_NS)) return "dts";
    if (iri.startsWith(DCT_NS)) return "dcterms";
    if (iri.startsWith(SCHEMA_NS)) return "schema";
    if (iri.startsWith("http://purl.org/ontology/bibo/")) return "bibo";
    if (iri.startsWith("http://www.w3.org/2004/02/skos/core#")) return "skos";
    if (iri.startsWith("http://xmlns.com/foaf/0.1/")) return "foaf";
    if (iri === "NON RÉSOLU") return "unresolved";
    return "other";
}

function refreshVocabFilter(rows) {
    const selected = vocabFilter.value || "all";
    const vocabs = [...new Set(rows.map(row => row.vocab || vocabFromIri(row.predicate)))].sort();

    vocabFilter.innerHTML = [
        `<option value="all">Tous</option>`,
        ...vocabs.map(vocab => `<option value="${escapeHtml(vocab)}">${escapeHtml(vocab)}</option>`)
    ].join("");

    vocabFilter.value = vocabs.includes(selected) ? selected : "all";
}

function renderFilteredMappingRows() {
    const selected = vocabFilter.value || "all";
    const rows = selected === "all"
        ? currentMappingRows
        : currentMappingRows.filter(row => row.vocab === selected);

    renderResolvedRows(rows);
}

function renderResolvedRows(rows) {
    resolvedCount.textContent = String(rows.length);
    if (!rows.length) {
        resolvedBody.innerHTML = `<tr><td colspan="5">Aucun mapping.</td></tr>`;
        return;
    }
    resolvedBody.innerHTML = rows.map(row => `
      <tr>
        <td><code>${escapeHtml(row.path)}</code></td>
        <td><code>${escapeHtml(row.property)}</code></td>
        <td><code>${escapeHtml(row.predicate)}</code></td>
        <td><code>${escapeHtml(row.value)}</code></td>
        <td><span class="pill ${row.ok ? "ok" : "warn"}">${escapeHtml(row.status)}</span></td>
      </tr>
    `).join("");
}

function renderCollisionRows(rows) {
    collisionCount.textContent = String(rows.length);
    if (!rows.length) {
        collisionBody.innerHTML = `<tr><td colspan="3">Aucune alerte.</td></tr>`;
        return;
    }
    collisionBody.innerHTML = rows.map(row => {
        const klass = row.level === "error" ? "err" : "warn";
        return `
        <tr>
          <td><span class="pill ${klass}">${escapeHtml(row.level)}</span></td>
          <td><code>${escapeHtml(row.path)}</code></td>
          <td>${escapeHtml(row.detail)}</td>
        </tr>
      `;
    }).join("");
}

function renderDtsRules(rows) {
    if (!rows.length) {
        contextBody.innerHTML = `<tr><td colspan="3">Aucune règle.</td></tr>`;
        return;
    }
    contextBody.innerHTML = rows.map(row => `
      <tr>
        <td>${escapeHtml(row.rule)}</td>
        <td><span class="pill ${row.ok ? "ok" : "err"}">${row.ok ? "OK" : "Erreur"}</span></td>
        <td>${escapeHtml(row.detail)}</td>
      </tr>
    `).join("");
}

function renderTripleRows(quads) {
    tripleCount.textContent = String(quads.length);
    if (!quads.length) {
        tripleBody.innerHTML = `<tr><td colspan="4">Aucun quad.</td></tr>`;
        return;
    }
    tripleBody.innerHTML = quads.map(q => `
      <tr>
        <td><code>${escapeHtml(termToString(q.subject))}</code></td>
        <td><code>${escapeHtml(termToString(q.predicate))}</code></td>
        <td><code>${escapeHtml(termToString(q.object))}</code></td>
        <td><code>${escapeHtml(q.object.termType)}</code></td>
      </tr>
    `).join("");
}

function buildGraphFromQuads(quads) {
    const bySubject = new Map();
    for (const q of quads) {
        const subject = termToString(q.subject);
        if (!bySubject.has(subject)) bySubject.set(subject, []);
        bySubject.get(subject).push(q);
    }
    const subjects = [...bySubject.keys()].sort();
    return {
        label: "RDFJS graph",
        meta: `${quads.length} quad(s)`,
        children: subjects.map(subject => ({
            label: subject,
            meta: "subject",
            children: bySubject.get(subject).map(q => ({
                label: q.predicate.value,
                meta: q.object.termType,
                value: termToString(q.object),
                children: []
            }))
        }))
    };
}

function buildTreeHtml(node) {
    const title = `<span class="node-title">${escapeHtml(node.label)}</span>`;
    const meta = node.meta ? `<span class="node-meta">${escapeHtml(node.meta)}</span>` : "";
    const value = node.value ? `<span class="node-meta">${escapeHtml(node.value)}</span>` : "";
    if (!node.children || !node.children.length) {
        return `<li><div class="leaf">${title} ${meta} ${value}</div></li>`;
    }
    return `
      <li>
        <details open>
          <summary>${title} ${meta} ${value}</summary>
          <ul>${node.children.map(buildTreeHtml).join("")}</ul>
        </details>
      </li>
    `;
}

function renderGraph(rootNode) {
    graphTree.innerHTML = `<ul class="tree">${buildTreeHtml(rootNode)}</ul>`;
}

function setActiveTab(tabName) {
    document.querySelectorAll(".tab").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.tab === tabName);
    });
    document.querySelectorAll(".tabpanel").forEach(panel => {
        panel.classList.toggle("active", panel.id === tabName);
    });
}

async function analyze() {
    const raw = jsonInput.value.trim();
    validationMode.textContent = "—";
    tripleCount.textContent = "0";
    resolvedCount.textContent = "0";
    collisionCount.textContent = "0";
    if (!raw) {
        renderResolvedRows([]);
        renderCollisionRows([]);
        renderDtsRules([]);
        renderTripleRows([]);
        graphTree.innerHTML = `<div class="legend">Le graphe apparaîtra ici.</div>`;
        setStatus("warn", "En attente de contenu.");
        return;
    }
    let parsed;
    try {
        parsed = JSON.parse(raw);
    } catch (error) {
        validationMode.textContent = "JSON invalide";
        renderResolvedRows([]);
        renderCollisionRows([{level: "error", path: "$", detail: error.message}]);
        renderDtsRules([]);
        renderTripleRows([]);
        graphTree.innerHTML = `<div class="legend">Le graphe apparaîtra ici.</div>`;
        setStatus("error", `<strong>JSON invalide.</strong><br>${escapeHtml(error.message)}`);
        return;
    }
    const alerts = [];
    let controlledJsonText;
    try {
        const controlledJson = normalizeInputForControlledContexts(parsed);
        controlledJsonText = JSON.stringify(controlledJson);
    } catch (error) {
        renderCollisionRows([{level: "error", path: "$.@context", detail: error.message}]);
        setStatus("error", `<strong>Erreur de préparation des contextes.</strong><br>${escapeHtml(error.message)}`);
        return;
    }
    let quads;
    try {
        quads = await parseJsonLdWithJsonLdJs(controlledJsonText);
    } catch (error) {
        validationMode.textContent = "JSON-LD invalide";
        renderResolvedRows([]);
        renderCollisionRows([{level: "error", path: "$", detail: error.message || String(error)}]);
        renderDtsRules([]);
        renderTripleRows([]);
        graphTree.innerHTML = `<div class="legend">Le graphe RDFJS n’a pas pu être produit.</div>`;
        setStatus("error", `<strong>Échec du parsing JSON-LD.</strong><br>${escapeHtml(error.message || String(error))}`);
        return;
    }
    const dtsRules = validateDts(parsed, quads);
    alerts.push(...dtsRulesToAlerts(dtsRules));
    const mappingRows = await buildMappingRows(parsed, alerts);
    currentMappingRows = mappingRows;
    refreshVocabFilter(mappingRows);
    renderFilteredMappingRows();
    renderCollisionRows(alerts);
    renderDtsRules(dtsRules);
    renderTripleRows(quads);
    renderGraph(buildGraphFromQuads(quads));
    const hasErrors = alerts.some(a => a.level === "error");
    const hasWarnings = alerts.some(a => a.level === "warn");
    if (hasErrors) {
        validationMode.textContent = "À corriger";
        setStatus("error", `<strong>JSON valide, mais erreurs JSON-LD / DTS détectées.</strong><br>Le parseur RDFJS a produit ${quads.length} quad(s), mais certains mappings ou contrôles DTS échouent.`);
    } else if (hasWarnings) {
        validationMode.textContent = "Valide avec alertes";
        setStatus("warn", `<strong>JSON-LD parsé en RDFJS.</strong><br>${quads.length} quad(s) généré(s). Des alertes de namespace ou de conformité sont à vérifier.`);
    } else {
        validationMode.textContent = "Valide";
        setStatus("ok", `<strong>JSON-LD DTS valide selon les contrôles locaux.</strong><br>${quads.length} quad(s) RDFJS généré(s). Les mappings dublinCore et extensions sont cohérents.`);
    }
}

document.querySelectorAll(".tab").forEach(btn => {
    btn.addEventListener("click", () => setActiveTab(btn.dataset.tab));
});
expandAllTreeBtn.addEventListener("click", () => {
    graphTree.querySelectorAll("details").forEach(d => d.open = true);
    setActiveTab("graph");
});
collapseAllTreeBtn.addEventListener("click", () => {
    graphTree.querySelectorAll("details").forEach(d => d.open = false);
    setActiveTab("graph");
});
sampleBtn.addEventListener("click", () => {
    jsonInput.value = JSON.stringify(sample, null, 2);
    analyze();
});
formatBtn.addEventListener("click", () => {
    try {
        jsonInput.value = JSON.stringify(JSON.parse(jsonInput.value), null, 2);
        analyze();
    } catch (error) {
        setStatus("error", `<strong>Impossible de formatter.</strong><br>${escapeHtml(error.message)}`);
    }
});
clearBtn.addEventListener("click", () => {
    jsonInput.value = "";
    analyze();
});
vocabFilter.addEventListener("change", renderFilteredMappingRows);
jsonInput.addEventListener("input", debounce(analyze, 300));
jsonInput.value = JSON.stringify(sample, null, 2);
analyze();