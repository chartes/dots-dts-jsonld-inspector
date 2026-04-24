(() => {
  "use strict";

  /**
   * Application constants and known vocabularies.
   */
  const CONFIG = {
    DTS_CONTEXT_URL: "https://dtsapi.org/context/v1.0.json",
    BASE_IRI: "https://example.org/base/",
    RDF_TYPE: "http://www.w3.org/1999/02/22-rdf-syntax-ns#type",
    DTS_NS: "https://dtsapi.org/v1.0#",
    DCT_NS: "http://purl.org/dc/terms/",
    SCHEMA_NS: "https://schema.org/"
  };

  /**
   * Local DTS context used to avoid remote loading issues.
   */
  const DTS_CONTEXT_DOCUMENT = {
    "@context": {
      dts: CONFIG.DTS_NS,
      dct: CONFIG.DCT_NS,

      CitableUnit: "dts:CitableUnit",
      CitationTree: "dts:CitationTree",
      CiteStructure: "dts:CiteStructure",
      Collection: "dts:Collection",
      EntryPoint: "dts:EntryPoint",
      MetadataObject: "dts:MetadataObject",
      Navigation: "dts:Navigation",
      Pagination: "dts:Pagination",
      Resource: "dts:Resource",

      citationTrees: "dts:citationTrees",
      citeStructure: "dts:citeStructure",
      description: "dts:description",

      lang: "@language",
      value: "@value",

      dublinCore: {
        "@id": "@nest",
        "@context": {
          "@vocab": CONFIG.DCT_NS,
          description: { "@id": "dct:description" },
          identifier: { "@id": "dct:identifier" },
          title: { "@id": "dct:title" }
        }
      },

      extensions: {
        "@id": "@nest",
        "@context": {
          "@vocab": null
        }
      },

      end: "dts:end",
      first: "dts:first",
      last: "dts:last",
      member: "dts:member",
      next: "dts:next",
      previous: "dts:previous",
      ref: "dts:ref",
      resource: "dts:resource",
      start: "dts:start",
      title: "dts:title",
      view: "dts:view",

      citeType: "dts:citeType",
      collection: "dts:collection",
      document: "dts:document",
      download: "dts:download",
      dtsVersion: "dts:dtsVersion",
      identifier: "dts:identifier",
      level: "dts:level",
      mediaTypes: "dts:mediaTypes",
      navigation: "dts:navigation",
      parent: "dts:parent",
      totalChildren: "dts:totalChildren",
      totalParents: "dts:totalParents"
    }
  };

  /**
   * Default JSON-LD sample loaded in the editor.
   */
  const SAMPLE_DOCUMENT = {
    "@context": [
      CONFIG.DTS_CONTEXT_URL,
      { dots: "https://github.com/chartes/dots/" }
    ],
    dtsVersion: "1-alpha",
    "@id": "eneide_B",
    "@type": "Resource",
    title: "Traduction de l'Énéide par Octovien de Saint-Gelais",
    description:
      "Édition par Lucien Dugaz de la traduction par Octovien de Saint-Gelais de l’Énéide de Virgile d’après les manuscrits Fr. 861 (Paris, BnF) et Ms. Codex 9094 (Philadelphia, University of Pennsylvania).",
    totalItems: 0,
    totalChildren: 0,
    totalParents: 1,
    document:
      "http://dev.chartes.psl.eu/dots/api/dts/document?resource=eneide_B{?ref,start,end,tree,mediaType}",
    navigation:
      "http://dev.chartes.psl.eu/dots/api/dts/navigation?resource=eneide_B{?ref,start,end,tree,down}",
    download: {
      "application/tei+xml":
        "https://dev.chartes.psl.eu/dots/api/dts/document?resource=eneide_B"
    },
    citationTrees: {
      "@type": "CitationTree",
      maxCiteDepth: 2,
      citeStructure: {
        "@type": "CiteStructure",
        citeType: null,
        citeStructure: {
          "@type": "CiteStructure",
          citeType: null
        }
      }
    },
    dublinCore: {
      identifier: "https://dev.chartes.psl.eu/dots/api/dts/collection?id=eneide_B",
      title: "Traduction de l'Énéide par Octovien de Saint-Gelais",
      creator: ["Virgile", "Octovien de Saint-Gelais (traducteur)"],
      contributor: ["Frédéric Duval", "Lucien Dugaz"],
      created: "1500",
      language: ["la", "fr"],
      coverage: "1914/1944",
      publisher: "École nationale des chartes – PSL",
      issued: "2026",
      license: "https://creativecommons.org/licenses/by-nc-nd/3.0/fr/",
      rights: "© École nationale des chartes – PSL"
    },
    extensions: {
      "@context": {
        schema: CONFIG.SCHEMA_NS,
        Book: "schema:Book",
        CreativeWork: "schema:CreativeWork",
        Organization: "schema:Organization",
        Person: "schema:Person",
        contributor: "schema:contributor",
        creator: "schema:creator",
        dateCreated: "schema:dateCreated",
        datePublished: "schema:datePublished",
        inLanguage: "schema:inLanguage",
        isBasedOn: "schema:isBasedOn",
        isVersionOf: "schema:isVersionOf",
        name: "schema:name",
        publisher: "schema:publisher",
        relatedLink: "schema:relatedLink",
        license: "schema:license",
        citation: "schema:citation",
        roleName: "schema:roleName",
        sameAs: "schema:sameAs",
        temporalCoverage: "schema:temporalCoverage"
      },
      "@type": "Book",
      name: "Traduction de l'Énéide par Octovien de Saint-Gelais",
      dateCreated: "1500",
      inLanguage: ["la", "fr"],
      temporalCoverage: "1500/1550"
    }
  };

  const state = {
    currentMappingRows: [],
    contextCache: new Map()
  };

  const dom = getDomReferences();
  const defaultLoader = jsonld.documentLoaders.xhr();

  /**
   * Returns all DOM references used by the application.
   */
  function getDomReferences() {
    return {
      jsonInput: document.getElementById("jsonInput"),
      statusBox: document.getElementById("status"),
      validationMode: document.getElementById("validationMode"),
      tripleCount: document.getElementById("tripleCount"),
      resolvedCount: document.getElementById("resolvedCount"),
      collisionCount: document.getElementById("collisionCount"),
      resolvedBody: document.getElementById("resolvedBody"),
      collisionBody: document.getElementById("collisionBody"),
      contextBody: document.getElementById("contextBody"),
      tripleBody: document.getElementById("tripleBody"),
      graphTree: document.getElementById("graphTree"),
      vocabFilter: document.getElementById("vocabFilter"),
      sampleBtn: document.getElementById("sampleBtn"),
      formatBtn: document.getElementById("formatBtn"),
      clearBtn: document.getElementById("clearBtn"),
      expandAllTreeBtn: document.getElementById("expandAllTreeBtn"),
      collapseAllTreeBtn: document.getElementById("collapseAllTreeBtn")
    };
  }

  /**
   * Escapes HTML-sensitive characters before injecting user-controlled content.
   */
  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  /**
   * Creates a debounced function.
   */
  function debounce(fn, delay = 300) {
    let timer;

    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), delay);
    };
  }

  /**
   * Updates the global status box.
   */
  function setStatus(kind, html) {
    dom.statusBox.className = `status ${kind}`;
    dom.statusBox.innerHTML = html;
  }

  /**
   * Loads remote JSON-LD contexts, with a local override for the DTS context.
   */
  async function customDocumentLoader(url) {
    if (url === CONFIG.DTS_CONTEXT_URL) {
      return {
        contextUrl: null,
        documentUrl: url,
        document: DTS_CONTEXT_DOCUMENT
      };
    }

    return defaultLoader(url);
  }

  /**
   * Replaces known remote contexts by local controlled versions.
   */
  function normalizeInputForControlledContexts(json) {
    const cloned = structuredClone(json);

    if (Array.isArray(cloned["@context"])) {
      cloned["@context"] = cloned["@context"].map((contextEntry) =>
        contextEntry === CONFIG.DTS_CONTEXT_URL
          ? DTS_CONTEXT_DOCUMENT["@context"]
          : contextEntry
      );
    } else if (cloned["@context"] === CONFIG.DTS_CONTEXT_URL) {
      cloned["@context"] = DTS_CONTEXT_DOCUMENT["@context"];
    }

    return cloned;
  }

  /**
   * Converts a JSON-LD document to RDF quads using jsonld.js.
   */
  async function parseJsonLdToQuads(jsonText) {
    const json = JSON.parse(jsonText);

    const nquads = await jsonld.toRDF(json, {
      format: "application/n-quads",
      base: CONFIG.BASE_IRI,
      documentLoader: customDocumentLoader
    });

    return parseNQuads(nquads);
  }

  /**
   * Parses N-Quads text into a lightweight quad representation.
   */
  function parseNQuads(nquads) {
    return nquads
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map(parseNQuadLine)
      .filter(Boolean);
  }

  /**
   * Parses one N-Quad line.
   */
  function parseNQuadLine(line) {
    const match = line.match(/^(\S+)\s+(\S+)\s+(.+)\s+\.$/);

    if (!match) return null;

    const [, subjectRaw, predicateRaw, objectRaw] = match;

    return {
      subject: parseNQuadTerm(subjectRaw),
      predicate: parseNQuadTerm(predicateRaw),
      object: parseNQuadTerm(objectRaw)
    };
  }

  /**
   * Parses one N-Quad term.
   */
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
      const literalMatch = raw.match(
        /^"((?:\\"|[^"])*)"(?:@([a-zA-Z-]+)|\^\^<([^>]+)>)?$/
      );

      return {
        termType: "Literal",
        value: literalMatch ? literalMatch[1].replace(/\\"/g, '"') : raw,
        language: literalMatch?.[2] || "",
        datatype: {
          value:
            literalMatch?.[3] ||
            "http://www.w3.org/2001/XMLSchema#string"
        }
      };
    }

    return {
      termType: "Unknown",
      value: raw
    };
  }

  /**
   * Converts an RDF term to a readable string.
   */
  function termToString(term) {
    if (!term) return "";

    if (term.termType === "Literal") {
      const datatype = term.datatype?.value ? `^^${term.datatype.value}` : "";
      const language = term.language ? `@${term.language}` : "";
      return `"${term.value}"${language}${datatype}`;
    }

    if (term.termType === "BlankNode") {
      return `_:${term.value}`;
    }

    return term.value;
  }

  /**
   * Loads and resolves a JSON-LD context into a flat term map.
   */
  async function resolveContext(contextInput, inherited = {}, alerts = [], path = "$.@context") {
    let context = { ...inherited };

    if (!contextInput) return context;

    const entries = Array.isArray(contextInput) ? contextInput : [contextInput];

    for (const entry of entries) {
      if (typeof entry === "string") {
        try {
          const remoteContext = await loadContextDocument(entry);
          context = await resolveContext(
            remoteContext,
            context,
            alerts,
            `${path} -> ${entry}`
          );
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
        const newValue = normalizeContextValue(value);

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

  /**
   * Normalizes a JSON-LD context value while preserving nested contexts.
   */
  function normalizeContextValue(value) {
    if (!value || typeof value !== "object") return value;

    if (value["@context"]) return value;

    if (typeof value["@id"] === "string") {
      return value["@id"];
    }

    return value;
  }

  /**
   * Loads a context document and caches it.
   */
  async function loadContextDocument(url) {
    if (url === CONFIG.DTS_CONTEXT_URL) {
      return DTS_CONTEXT_DOCUMENT["@context"];
    }

    if (state.contextCache.has(url)) {
      return state.contextCache.get(url);
    }

    const promise = (async () => {
      const loaded = await customDocumentLoader(url);
      const document = loaded.document;
      return document["@context"] || document;
    })();

    state.contextCache.set(url, promise);
    return promise;
  }

  /**
   * Expands a compact JSON-LD term using a resolved context.
   */
  function expandTerm(term, context) {
    if (!term || term.startsWith("@")) return term;

    if (term.includes(":")) {
      const [prefix, ...rest] = term.split(":");
      const local = rest.join(":");
      const prefixIri = context[prefix];

      return typeof prefixIri === "string" ? prefixIri + local : term;
    }

    const definition = context[term];

    if (typeof definition === "string") {
      return expandTerm(definition, context);
    }

    if (definition && typeof definition === "object" && typeof definition["@id"] === "string") {
      return expandTerm(definition["@id"], context);
    }

    if (context["@vocab"]) {
      return context["@vocab"] + term;
    }

    return null;
  }

  /**
   * Returns a short display value for a JSON value.
   */
  function valuePreview(value) {
    if (value === null) return "null";

    if (Array.isArray(value)) {
      return value.map(valuePreview).join(" | ");
    }

    if (typeof value === "object") {
      if (value["@id"]) return value["@id"];
      if (value["@value"]) return value["@value"];
      if (value["@type"]) {
        return `Objet @type=${Array.isArray(value["@type"]) ? value["@type"].join(", ") : value["@type"]}`;
      }

      return "Objet imbriqué";
    }

    return String(value);
  }

  /**
   * Builds all mapping rows for DTS, Dublin Core, and extensions sections.
   */
  async function buildMappingRows(json, alerts) {
    const rows = [];
    const rootContext = await resolveContext(json["@context"], {}, alerts, "$.@context");

    collectDtsMappingRows(json, rootContext, rows, alerts);
    await collectDublinCoreMappingRows(json, rootContext, rows, alerts);
    await collectExtensionsMappingRows(json, rootContext, rows, alerts);

    return rows;
  }

  /**
   * Collects mapping rows for top-level DTS properties.
   */
  function collectDtsMappingRows(json, rootContext, rows, alerts) {
    const dtsOnly = {};

    for (const [key, value] of Object.entries(json)) {
      if (key === "@context") continue;
      if (key === "dublinCore") continue;
      if (key === "extensions") continue;

      dtsOnly[key] = value;
    }

    collectMappingRowsFromObject({
      obj: dtsOnly,
      path: "$",
      section: "dts",
      rows,
      alerts,
      context: rootContext,
      expectedNamespace: CONFIG.DTS_NS
    });
  }

  /**
   * Collects mapping rows for the dublinCore nested section.
   */
  async function collectDublinCoreMappingRows(json, rootContext, rows, alerts) {
    if (!json.dublinCore) return;

    const dublinContextDefinition = rootContext.dublinCore;
    let dublinContext = { ...rootContext };

    if (
      dublinContextDefinition &&
      typeof dublinContextDefinition === "object" &&
      dublinContextDefinition["@context"]
    ) {
      dublinContext = await resolveContext(
        dublinContextDefinition["@context"],
        rootContext,
        alerts,
        "$.dublinCore.@context"
      );
    }

    collectMappingRowsFromObject({
      obj: json.dublinCore,
      path: "$.dublinCore",
      section: "dublinCore",
      rows,
      alerts,
      context: dublinContext,
      expectedNamespace: CONFIG.DCT_NS
    });
  }

  /**
   * Collects mapping rows for the extensions nested section.
   */
  async function collectExtensionsMappingRows(json, rootContext, rows, alerts) {
    if (!json.extensions) return;

    let extensionsContext = { ...rootContext };

    if (json.extensions["@context"]) {
      extensionsContext = await resolveContext(
        json.extensions["@context"],
        rootContext,
        alerts,
        "$.extensions.@context"
      );
    }

    collectMappingRowsFromObject({
      obj: json.extensions,
      path: "$.extensions",
      section: "extensions",
      rows,
      alerts,
      context: extensionsContext,
      expectedNamespace: null
    });
  }

  /**
   * Recursively collects mapping rows from an object.
   */
  function collectMappingRowsFromObject({
    obj,
    path,
    section,
    rows,
    alerts,
    context,
    expectedNamespace = null
  }) {
    if (!obj || typeof obj !== "object") return;

    for (const [key, value] of Object.entries(obj)) {
      if (key === "@context") continue;

      const currentPath = `${path}.${key}`;
      const predicate = resolvePredicate(key, context);
      let status = "OK";
      let ok = Boolean(predicate);

      const isJsonLdKeyword = isJsonLdKeywordPredicate(key, predicate);

      if (
        expectedNamespace &&
        predicate &&
        !isJsonLdKeyword &&
        !predicate.startsWith(expectedNamespace)
      ) {
        ok = false;
        status = "Namespace inattendu";
        alerts.push({
          level: "warn",
          path: currentPath,
          detail: `"${key}" est résolu vers "${predicate}", hors du namespace attendu "${expectedNamespace}".`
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
        status: keywordStatus(key, status)
      });

      collectNestedMappingRows({
        value,
        currentPath,
        section,
        rows,
        alerts,
        context,
        expectedNamespace
      });
    }
  }

  /**
   * Resolves a JSON key to a JSON-LD predicate.
   */
  function resolvePredicate(key, context) {
    if (key === "@id") return "@id";
    if (key === "@type") return CONFIG.RDF_TYPE;
    return expandTerm(key, context);
  }

  /**
   * Returns true when the row is a JSON-LD keyword rather than a vocabulary term.
   */
  function isJsonLdKeywordPredicate(key, predicate) {
    return key.startsWith("@") || predicate === "@id" || predicate === CONFIG.RDF_TYPE;
  }

  /**
   * Gives clearer labels for JSON-LD keyword rows.
   */
  function keywordStatus(key, fallbackStatus) {
    if (key === "@id") return "Identifiant JSON-LD";
    if (key === "@type") return "Type JSON-LD";
    return fallbackStatus;
  }

  /**
   * Recursively visits nested objects and arrays.
   */
  function collectNestedMappingRows({
    value,
    currentPath,
    section,
    rows,
    alerts,
    context,
    expectedNamespace
  }) {
    if (value && typeof value === "object" && !Array.isArray(value)) {
      collectMappingRowsFromObject({
        obj: value,
        path: currentPath,
        section,
        rows,
        alerts,
        context,
        expectedNamespace
      });
    }

    if (Array.isArray(value)) {
      value.forEach((item, index) => {
        if (item && typeof item === "object") {
          collectMappingRowsFromObject({
            obj: item,
            path: `${currentPath}[${index}]`,
            section,
            rows,
            alerts,
            context,
            expectedNamespace
          });
        }
      });
    }
  }

  /**
   * Identifies the vocabulary family from an IRI.
   */
  function vocabFromIri(iri) {
    if (!iri) return "unknown";
    if (iri === "@id") return "jsonld";
    if (iri === CONFIG.RDF_TYPE) return "rdf";
    if (iri.startsWith(CONFIG.DTS_NS)) return "dts";
    if (iri.startsWith(CONFIG.DCT_NS)) return "dcterms";
    if (iri.startsWith(CONFIG.SCHEMA_NS)) return "schema";
    if (iri.startsWith("http://purl.org/ontology/bibo/")) return "bibo";
    if (iri.startsWith("http://www.w3.org/2004/02/skos/core#")) return "skos";
    if (iri.startsWith("http://xmlns.com/foaf/0.1/")) return "foaf";
    if (iri === "NON RÉSOLU") return "unresolved";
    return "other";
  }

  /**
   * Runs DTS-specific validation rules.
   */
  function validateDts(json, quads) {
    const rules = [];

    const add = (rule, ok, detail) => {
      rules.push({ rule, ok, detail });
    };

    const dtsTypes = normalizeArray(json["@type"]);
    const allowedDtsTypes = ["Resource", "Collection"];
    const hasAllowedDtsType = quads.some(
      (quad) =>
        quad.predicate.value === CONFIG.RDF_TYPE &&
        [`${CONFIG.DTS_NS}Resource`, `${CONFIG.DTS_NS}Collection`].includes(quad.object.value)
    );

    add("JSON-LD : @context", Boolean(json["@context"]), "Le document doit contenir @context.");
    add(
      "DTS : contexte DTS",
      hasDtsContext(json["@context"]),
      `Le contexte DTS attendu est ${CONFIG.DTS_CONTEXT_URL}.`
    );
    add("DTS : @id", typeof json["@id"] === "string", "Un identifiant @id est attendu.");
    add(
      "DTS : @type",
      dtsTypes.some((type) => allowedDtsTypes.includes(type)),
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
      json.totalItems === undefined ||
        (Number.isInteger(json.totalItems) && json.totalItems >= 0),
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
      json.citationTrees === undefined ||
        (json.citationTrees !== null &&
          typeof json.citationTrees === "object" &&
          !Array.isArray(json.citationTrees)),
      "La propriété citationTrees, si présente, doit être un objet."
    );
    add(
      "DTS : dublinCore",
      json.dublinCore !== null &&
        typeof json.dublinCore === "object" &&
        !Array.isArray(json.dublinCore),
      "La propriété dublinCore devrait être un objet."
    );
    add(
      "DTS : extensions",
      json.extensions === undefined ||
        (json.extensions !== null &&
          typeof json.extensions === "object" &&
          !Array.isArray(json.extensions)),
      "La propriété extensions est optionnelle, mais si elle est présente, elle doit être un objet."
    );
    add(
      "RDF : @type Resource ou Collection",
      hasAllowedDtsType,
      `Le parseur doit produire rdf:type ${CONFIG.DTS_NS}Resource ou ${CONFIG.DTS_NS}Collection.`
    );

    return rules;
  }

  /**
   * Normalizes a scalar or array into an array.
   */
  function normalizeArray(value) {
    if (Array.isArray(value)) return value;
    return value === undefined ? [] : [value];
  }

  /**
   * Checks whether the DTS context is present.
   */
  function hasDtsContext(context) {
    if (Array.isArray(context)) {
      return context.includes(CONFIG.DTS_CONTEXT_URL) ||
        context.some((entry) => entry && typeof entry === "object" && entry.dts === CONFIG.DTS_NS);
    }

    return context === CONFIG.DTS_CONTEXT_URL ||
      (context && typeof context === "object" && context.dts === CONFIG.DTS_NS);
  }

  /**
   * Converts failed DTS rules to alert rows.
   */
  function dtsRulesToAlerts(rules) {
    return rules
      .filter((rule) => !rule.ok)
      .map((rule) => ({
        level: "error",
        path: "$",
        detail: `${rule.rule} : ${rule.detail}`
      }));
  }

  /**
   * Updates the vocabulary filter options.
   */
  function refreshVocabFilter(rows) {
    const selected = dom.vocabFilter.value || "all";
    const vocabs = [...new Set(rows.map((row) => row.vocab || vocabFromIri(row.predicate)))].sort();

    dom.vocabFilter.innerHTML = [
      '<option value="all">Tous</option>',
      ...vocabs.map((vocab) => `<option value="${escapeHtml(vocab)}">${escapeHtml(vocab)}</option>`)
    ].join("");

    dom.vocabFilter.value = vocabs.includes(selected) ? selected : "all";
  }

  /**
   * Renders mapping rows according to the active vocabulary filter.
   */
  function renderFilteredMappingRows() {
    const selected = dom.vocabFilter.value || "all";
    const rows =
      selected === "all"
        ? state.currentMappingRows
        : state.currentMappingRows.filter((row) => row.vocab === selected);

    renderResolvedRows(rows);
  }

  /**
   * Renders resolved mapping rows.
   */
  function renderResolvedRows(rows) {
    dom.resolvedCount.textContent = String(rows.length);

    if (!rows.length) {
      dom.resolvedBody.innerHTML = '<tr><td colspan="5">Aucun mapping.</td></tr>';
      return;
    }

    dom.resolvedBody.innerHTML = rows
      .map(
        (row) => `
          <tr>
            <td><code>${escapeHtml(row.path)}</code></td>
            <td><code>${escapeHtml(row.property)}</code></td>
            <td><code>${escapeHtml(row.predicate)}</code></td>
            <td><code>${escapeHtml(row.value)}</code></td>
            <td><span class="pill ${row.ok ? "ok" : "warn"}">${escapeHtml(row.status)}</span></td>
          </tr>
        `
      )
      .join("");
  }

  /**
   * Renders warning and error rows.
   */
  function renderCollisionRows(rows) {
    dom.collisionCount.textContent = String(rows.length);

    if (!rows.length) {
      dom.collisionBody.innerHTML = '<tr><td colspan="3">Aucune alerte.</td></tr>';
      return;
    }

    dom.collisionBody.innerHTML = rows
      .map((row) => {
        const klass = row.level === "error" ? "err" : "warn";

        return `
          <tr>
            <td><span class="pill ${klass}">${escapeHtml(row.level)}</span></td>
            <td><code>${escapeHtml(row.path)}</code></td>
            <td>${escapeHtml(row.detail)}</td>
          </tr>
        `;
      })
      .join("");
  }

  /**
   * Renders DTS validation rules.
   */
  function renderDtsRules(rows) {
    if (!rows.length) {
      dom.contextBody.innerHTML = '<tr><td colspan="3">Aucune règle.</td></tr>';
      return;
    }

    dom.contextBody.innerHTML = rows
      .map(
        (row) => `
          <tr>
            <td>${escapeHtml(row.rule)}</td>
            <td><span class="pill ${row.ok ? "ok" : "err"}">${row.ok ? "OK" : "Erreur"}</span></td>
            <td>${escapeHtml(row.detail)}</td>
          </tr>
        `
      )
      .join("");
  }

  /**
   * Renders RDF quads.
   */
  function renderTripleRows(quads) {
    dom.tripleCount.textContent = String(quads.length);

    if (!quads.length) {
      dom.tripleBody.innerHTML = '<tr><td colspan="4">Aucun quad.</td></tr>';
      return;
    }

    dom.tripleBody.innerHTML = quads
      .map(
        (quad) => `
          <tr>
            <td><code>${escapeHtml(termToString(quad.subject))}</code></td>
            <td><code>${escapeHtml(termToString(quad.predicate))}</code></td>
            <td><code>${escapeHtml(termToString(quad.object))}</code></td>
            <td><code>${escapeHtml(quad.object.termType)}</code></td>
          </tr>
        `
      )
      .join("");
  }

  /**
   * Builds a nested tree from RDF quads.
   */
  function buildGraphFromQuads(quads) {
    const bySubject = new Map();

    for (const quad of quads) {
      const subject = termToString(quad.subject);

      if (!bySubject.has(subject)) {
        bySubject.set(subject, []);
      }

      bySubject.get(subject).push(quad);
    }

    return {
      label: "RDFJS graph",
      meta: `${quads.length} quad(s)`,
      children: [...bySubject.keys()].sort().map((subject) => ({
        label: subject,
        meta: "subject",
        children: bySubject.get(subject).map((quad) => ({
          label: quad.predicate.value,
          meta: quad.object.termType,
          value: termToString(quad.object),
          children: []
        }))
      }))
    };
  }

  /**
   * Converts a tree node to HTML.
   */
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

  /**
   * Renders the RDF graph tree.
   */
  function renderGraph(rootNode) {
    dom.graphTree.innerHTML = `<ul class="tree">${buildTreeHtml(rootNode)}</ul>`;
  }

  /**
   * Activates one analysis tab.
   */
  function setActiveTab(tabName) {
    document.querySelectorAll(".tab").forEach((button) => {
      button.classList.toggle("active", button.dataset.tab === tabName);
    });

    document.querySelectorAll(".tabpanel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === tabName);
    });
  }

  /**
   * Clears all analysis views.
   */
  function resetAnalysisViews() {
    dom.validationMode.textContent = "—";
    dom.tripleCount.textContent = "0";
    dom.resolvedCount.textContent = "0";
    dom.collisionCount.textContent = "0";

    renderResolvedRows([]);
    renderCollisionRows([]);
    renderDtsRules([]);
    renderTripleRows([]);

    dom.graphTree.innerHTML = '<div class="legend">Le graphe apparaîtra ici.</div>';
  }

  /**
   * Runs the full JSON, JSON-LD, RDF, DTS, and mapping analysis pipeline.
   */
  async function analyze() {
    const raw = dom.jsonInput.value.trim();

    resetCounters();

    if (!raw) {
      resetAnalysisViews();
      setStatus("warn", "En attente de contenu.");
      return;
    }

    const parsed = parseJsonInput(raw);
    if (!parsed) return;

    const alerts = [];
    const controlledJsonText = prepareControlledJsonText(parsed, alerts);
    if (!controlledJsonText) return;

    const quads = await parseControlledJsonLd(controlledJsonText);
    if (!quads) return;

    const dtsRules = validateDts(parsed, quads);
    alerts.push(...dtsRulesToAlerts(dtsRules));

    const mappingRows = await buildMappingRows(parsed, alerts);
    state.currentMappingRows = mappingRows;

    refreshVocabFilter(mappingRows);
    renderFilteredMappingRows();
    renderCollisionRows(alerts);
    renderDtsRules(dtsRules);
    renderTripleRows(quads);
    renderGraph(buildGraphFromQuads(quads));

    updateFinalStatus(alerts, quads.length);
  }

  /**
   * Resets only metric counters before a new analysis run.
   */
  function resetCounters() {
    dom.validationMode.textContent = "—";
    dom.tripleCount.textContent = "0";
    dom.resolvedCount.textContent = "0";
    dom.collisionCount.textContent = "0";
  }

  /**
   * Parses raw JSON input and reports syntax errors.
   */
  function parseJsonInput(raw) {
    try {
      return JSON.parse(raw);
    } catch (error) {
      dom.validationMode.textContent = "JSON invalide";
      renderResolvedRows([]);
      renderCollisionRows([{ level: "error", path: "$", detail: error.message }]);
      renderDtsRules([]);
      renderTripleRows([]);
      dom.graphTree.innerHTML = '<div class="legend">Le graphe apparaîtra ici.</div>';
      setStatus("error", `<strong>JSON invalide.</strong><br>${escapeHtml(error.message)}`);
      return null;
    }
  }

  /**
   * Replaces controlled contexts and serializes the prepared JSON document.
   */
  function prepareControlledJsonText(parsed, alerts) {
    try {
      const controlledJson = normalizeInputForControlledContexts(parsed);
      return JSON.stringify(controlledJson);
    } catch (error) {
      renderCollisionRows([{ level: "error", path: "$.@context", detail: error.message }]);
      setStatus(
        "error",
        `<strong>Erreur de préparation des contextes.</strong><br>${escapeHtml(error.message)}`
      );
      return null;
    }
  }

  /**
   * Parses the controlled JSON-LD document and reports JSON-LD errors.
   */
  async function parseControlledJsonLd(controlledJsonText) {
    try {
      return await parseJsonLdToQuads(controlledJsonText);
    } catch (error) {
      dom.validationMode.textContent = "JSON-LD invalide";
      renderResolvedRows([]);
      renderCollisionRows([{ level: "error", path: "$", detail: error.message || String(error) }]);
      renderDtsRules([]);
      renderTripleRows([]);
      dom.graphTree.innerHTML = '<div class="legend">Le graphe RDFJS n’a pas pu être produit.</div>';
      setStatus(
        "error",
        `<strong>Échec du parsing JSON-LD.</strong><br>${escapeHtml(error.message || String(error))}`
      );
      return null;
    }
  }

  /**
   * Updates the global validation status after all checks.
   */
  function updateFinalStatus(alerts, quadCount) {
    const hasErrors = alerts.some((alert) => alert.level === "error");
    const hasWarnings = alerts.some((alert) => alert.level === "warn");

    if (hasErrors) {
      dom.validationMode.textContent = "À corriger";
      setStatus(
        "error",
        `<strong>JSON valide, mais erreurs JSON-LD / DTS détectées.</strong><br>Le parseur RDFJS a produit ${quadCount} quad(s), mais certains mappings ou contrôles DTS échouent.`
      );
      return;
    }

    if (hasWarnings) {
      dom.validationMode.textContent = "Valide avec alertes";
      setStatus(
        "warn",
        `<strong>JSON-LD parsé en RDFJS.</strong><br>${quadCount} quad(s) généré(s). Des alertes de namespace ou de conformité sont à vérifier.`
      );
      return;
    }

    dom.validationMode.textContent = "Valide";
    setStatus(
      "ok",
      `<strong>JSON-LD DTS valide selon les contrôles locaux.</strong><br>${quadCount} quad(s) RDFJS généré(s). Les mappings dublinCore et extensions sont cohérents.`
    );
  }

  /**
   * Registers all UI event listeners.
   */
  function bindEvents() {
    document.querySelectorAll(".tab").forEach((button) => {
      button.addEventListener("click", () => setActiveTab(button.dataset.tab));
    });

    dom.expandAllTreeBtn.addEventListener("click", () => {
      dom.graphTree.querySelectorAll("details").forEach((details) => {
        details.open = true;
      });
      setActiveTab("graph");
    });

    dom.collapseAllTreeBtn.addEventListener("click", () => {
      dom.graphTree.querySelectorAll("details").forEach((details) => {
        details.open = false;
      });
      setActiveTab("graph");
    });

    dom.sampleBtn.addEventListener("click", () => {
      dom.jsonInput.value = JSON.stringify(SAMPLE_DOCUMENT, null, 2);
      analyze();
    });

    dom.formatBtn.addEventListener("click", () => {
      try {
        dom.jsonInput.value = JSON.stringify(JSON.parse(dom.jsonInput.value), null, 2);
        analyze();
      } catch (error) {
        setStatus(
          "error",
          `<strong>Impossible de formatter.</strong><br>${escapeHtml(error.message)}`
        );
      }
    });

    dom.clearBtn.addEventListener("click", () => {
      dom.jsonInput.value = "";
      analyze();
    });

    dom.vocabFilter.addEventListener("change", renderFilteredMappingRows);
    dom.jsonInput.addEventListener("input", debounce(analyze, 300));
  }

  /**
   * Initializes the application.
   */
  function init() {
    bindEvents();
    dom.jsonInput.value = JSON.stringify(SAMPLE_DOCUMENT, null, 2);
    analyze();
  }

  init();
})();