"""Import unique du classeur RIA31 (V2) et des données du site actuel (V1).

Usage : python scripts/importer.py CLASSEUR.xlsx data_FR.json

Le script lit seulement les onglets de ONGLETS. Il s'arrête sur une valeur
inconnue au lieu de la deviner. Il réécrit les fiches : ne plus le lancer
une fois que le GT modifie les fiches dans le dépôt.
"""
import json
import re
import shutil
import sys
from pathlib import Path

import openpyxl

RACINE = Path(__file__).resolve().parent.parent
V2, V3, GLOSSAIRE = ONGLETS = ("RIA V2 - Work in Progress", "RIA31-Stable - V3-2", "Glossaire")
CODE = re.compile(r"(STR|CAD|UX|FRT|BCK)[-\d._ ]+")

FAMILLES = {"STRATEGIE": "strategie", "CADRAGE PROJET": "cadrage", "EXPERIENCE UTILISATEUR": "experience",
            "INTERFACE UTILISATEUR": "interface", "SOCLE TECHNOLOGIQUE": "socle"}
THEMES = {"utilite": "utilite", "green it": "green-it", "securite": "securite", "explicabilite": "explicabilite",
          "socio-éthique": "socio-ethique", "socio-ethique": "socio-ethique", "sociétal": "socio-ethique",
          "conformite reglementaire": "conformite", "apprentissage": "apprentissage",
          "conformite reglementaire jpm conformite reglementaire et data act": "conformite"}
LIBELLES = {"utilite": "Utilité", "green-it": "Green IT", "securite": "Sécurité", "explicabilite": "Explicabilité",
            "socio-ethique": "Socio-éthique", "conformite": "Conformité réglementaire", "apprentissage": "Apprentissage"}
RECURRENCES = {"unitaire": "unitaire", "once": "unitaire", "update": "mise-a-jour", "mise à jour": "mise-a-jour",
               "periodic": "periodique", "périodique": "periodique"}
DIFFICULTES = ("simple", "moyen", "difficile")
ACTEURS = {"dev": "dev", "designer": "designer", "projectmanager": "chef-projet", "projectmngr": "chef-projet",
           "productowner": "product-owner", "productmanager": "product-manager", "productmngr": "product-manager",
           "manager": "manager", "rse/nr": "rse-nr", "hr": "rh", "itmngr": "dsi", "staff": "equipe-projet",
           "datascientist": "data-scientist", "dataengineer": "data-engineer", "cdo": "cdo", "ciso": "rssi",
           "legal": "juridique", "légal": "juridique", "ethicist": "ethique", "ethiciste": "ethique",
           "metier": "metier", "métier": "metier", "iaref": "referent-ia", "iareferent": "referent-ia",
           "iareférent": "referent-ia", "lareferent": "referent-ia", "référentaccessibilité": "referent-accessibilite"}
VIDES = {"", "-", "n/a", "na", "non défini", "none"}

ecarts: dict[str, list[str]] = {}


def noter(rubrique, texte):
    ecarts.setdefault(rubrique, []).append(texte)


def brut(v):
    s = "" if v is None else str(v).replace("\xa0", " ").replace("\r\n", "\n").strip()
    return "" if s.lower() in VIDES else s


def ligne(v):
    return re.sub(r"\s+", " ", brut(v))


def choisir(table, valeur, quoi, ou):
    if valeur not in table:
        sys.exit(f"{ou} : {quoi} inconnu : {valeur!r}")
    return table[valeur]


def code_v2(c):
    """STR3-01 -> STR-3.01, STR-1.03-4 -> STR-1.03.4, CAD-4.4 -> CAD-4.04"""
    famille, reste = re.fullmatch(r"([A-Z]+)-?(.*)", c.strip()).groups()
    n = re.split(r"[-._ ]+", reste)
    return f"{famille}-" + ".".join([n[0]] + [x.zfill(2) if i == 0 else x for i, x in enumerate(n[1:])])


def slug(code):
    return re.sub(r"[._]", "-", code.lower())


def est_reco(code):
    return bool(re.fullmatch(r"[A-Z]+-\d+", code))


def reco_de(code):
    return re.match(r"[A-Z]+-\d+", code).group()


def md(v):
    """Texte d'une cellule vers Markdown : coupures de ligne réparées, signes spéciaux protégés."""
    blocs = []
    for l in brut(v).split("\n"):
        l = re.sub(r"[ \t]+", " ", l).strip()
        if not l:
            continue
        puce = re.match(r"[-*•–] ?(?=\S)", l)
        t = l[puce.end():] if puce else l
        t = re.sub(r"([\\*_\[\]<>|`#])", r"\\\1", t)
        t = re.sub(r"^(\d+)([.)]) ", r"\1\\\2 ", t)
        if puce:
            blocs.append(["- ", t])
        elif blocs and t[0].islower():
            blocs[-1][1] += " " + t
        else:
            blocs.append(["", t])
    s = ""
    for i, (p, t) in enumerate(blocs):
        s += ("" if i == 0 else "\n" if p and blocs[i - 1][0] else "\n\n") + p + t
    return s


def odd(v, ou):
    s = brut(v)
    n = sorted({int(x) for x in re.findall(r"\d+", s)})
    if s and not n:
        noter("ODD sans numéro, laissés vides", f"{ou} : « {s} »")
    if any(not 1 <= x <= 17 for x in n):
        sys.exit(f"{ou} : ODD hors limites {n}")
    return n


def acteurs(v, ou):
    r = [choisir(ACTEURS, re.sub(r"\s+", "", a).lower(), "acteur", ou) for a in re.split("[;,]", brut(v)) if a.strip()]
    return list(dict.fromkeys(r))


def difficulte(v, ou):
    s = ligne(v).lower()
    if s and s not in DIFFICULTES:
        sys.exit(f"{ou} : difficulté inconnue : {s!r}")
    return s or None


def meta(ou, diff, prosperite, personnes, planete, odds, acts, recurrence, ia_act, afnor=None):
    r = ligne(recurrence).lower()
    return {"difficulte": difficulte(diff, ou), "recurrence": choisir(RECURRENCES, r, "récurrence", ou) if r else None,
            "acteurs": acteurs(acts, ou), "odd": odd(odds, ou),
            "impacts": [n for n, v in (("prosperite", prosperite), ("personnes", personnes), ("planete", planete))
                        if ligne(v).lower() == "x"],
            "ia_act": True if ligne(ia_act).lower() == "x" else None, "afnor_spec": ligne(afnor) or None}


VIDE = {"difficulte": None, "recurrence": None, "acteurs": [], "odd": [], "impacts": [], "ia_act": None, "afnor_spec": None}


def ecrire(version, identifiant, code, famille, statut, themes, m, question, sections):
    donnees = {"code": code, "version": version, "famille": famille, "recommandation": reco_de(code),
               "statut": statut, "themes": themes, **m}
    f = RACINE / "src/content/criteres" / version / f"{identifiant}.yaml"
    f.write_text("".join(f"{k}: {json.dumps(v, ensure_ascii=False)}\n" for k, v in donnees.items() if v is not None))
    tete = f"---\ntitle: {json.dumps(question, ensure_ascii=False)}\n" + ("editUrl: false\n" if version == "v1" else "") + "---\n"
    corps = "".join(f"\n## {t}\n\n{c}\n" for t, c in sections if c)
    (RACINE / "src/content/docs" / version / f"{identifiant}.md").write_text(tete + corps)


def mots(s):
    return set(re.findall(r"\w{4,}", s.lower()))


def proche(a, b):
    a, b = mots(a), mots(b)
    return len(a & b) / max(1, len(a | b))


def importer_v2(classeur):
    stable = {}
    for r in classeur[V3].iter_rows(values_only=True):
        if r[0] and CODE.fullmatch(str(r[0]).strip()) and r[3]:
            stable[code_v2(str(r[0]))] = r
    recos, criteres, courant = {}, [], None
    for r in classeur[V2].iter_rows(min_row=4, values_only=True):
        if r[1] and CODE.fullmatch(str(r[1]).strip()):
            code = code_v2(str(r[1]))
            famille = choisir(FAMILLES, ligne(r[2]), "famille", code)
            if est_reco(code):
                recos[code] = {"famille": famille, "titre": ligne(r[3])}
                courant = None
                continue
            courant = {"code": code, "famille": famille, "r": r, "questions": []}
            criteres.append(courant)
        elif ligne(r[2]):
            if courant is None:
                sys.exit(f"Question sans critère : {ligne(r[3])!r}")
            theme = choisir(THEMES, ligne(r[2]).lower(), "thème", courant["code"])
            if ligne(r[2]).lower() == "sociétal":
                noter("Thèmes à confirmer", f"{courant['code']} : « Sociétal » classé en socio-éthique")
            if brut(r[3]):
                courant["questions"].append((theme, md(r[3]).replace("\n\n", " ")))
            else:
                noter("Questions vides, non reprises", f"{courant['code']} : {LIBELLES[theme]}")
    recopies = {}
    for c in criteres:
        code, r = c["code"], c["r"]
        question = brut(r[4])
        m = re.search(r"\n\s*(MA|DDR)\s*:", question)
        if m:
            question = question[:m.start()]
            noter("Commentaires de travail retirés de la question", f"{code} : voir la cellule d'origine")
        question = ligne(question)
        # Les critères récents ont glissé d'une colonne : justification, test, difficulté.
        if brut(r[5]):
            pourquoi, test, diff = r[5], r[6], r[7]
            noter("Colonnes décalées, remises en place", code)
        else:
            pourquoi, test, diff = r[6], r[7], None
        if ligne(r[3]) and ligne(r[3]) != ligne(pourquoi):
            noter("Texte de la colonne « Recommandation » non repris", f"{code} : « {ligne(r[3])} »")
        s = stable.get(code)
        if s and proche(question, ligne(s[3])) < 0.5:
            s = None
        if s is None:
            candidats = [(proche(question, ligne(x[3])), k) for k, x in stable.items()]
            note, k = max(candidats)
            if note >= 0.8:
                s = stable[k]
                noter("Champs repris d'un autre code, texte identique", f"{code} : V3-2 {k}")
            else:
                noter("Sans correspondance sûre dans la V3-2, champs laissés vides", code)
        if brut(pourquoi):
            recopies.setdefault(ligne(pourquoi), []).append(code)
        champs, indicateurs, limites, cas, cnpen = VIDE, "", "", "", ""
        if s:
            champs = meta(code, s[6], s[7], s[8], s[9], s[10], s[11], s[13], s[17], s[18])
            indicateurs, cas, limites, cnpen = md(s[12]), md(s[14]), md(s[15]), md(s[16])
        champs = {**champs, "difficulte": champs["difficulte"] or difficulte(diff, code)}
        for nom, v in (("argumentaire", pourquoi), ("test", test)):
            if not brut(v):
                noter(f"Sans {nom}", code)
        if not champs["difficulte"]:
            noter("Sans difficulté", code)
        if not champs["acteurs"]:
            noter("Sans acteur", code)
        themes = list(dict.fromkeys(t for t, _ in c["questions"]))
        questions = "\n".join(f"- **{LIBELLES[t]} :** {q}" for t, q in c["questions"])
        ecrire("v2", slug(code), code, c["famille"], "brouillon", themes, champs, question,
               [("Pourquoi", md(pourquoi)), ("Comment tester", md(test)), ("Questions par thème", questions),
                ("Indicateurs", indicateurs), ("Limites", limites), ("Cas d'usage", cas), ("Avis n° 7 du CNPEN", cnpen)])
    for codes in recopies.values():
        if len({reco_de(x) for x in codes}) > 1:
            noter("Argumentaire identique sous plusieurs recommandations, à relire", ", ".join(codes))
    return recos, len(criteres), sum(len(c["questions"]) for c in criteres)


def importer_v1(chemin):
    recos, vus, n = {}, {}, 0
    for r in json.loads(Path(chemin).read_text())[1:]:
        code = r["A"].strip()
        famille = choisir(FAMILLES, ligne(r["B"]), "famille", code)
        if ligne(r["C"]):
            recos[code] = {"famille": famille, "titre": ligne(r["C"])}
            continue
        vus[code] = vus.get(code, 0) + 1
        ecrire("v1", slug(code) + ("-bis" if vus[code] > 1 else ""), code, famille, "valide", [],
               meta(f"V1 {code}", r["G"], r["H"], r["I"], r["J"], r["K"], r["L"], r["N"], r["R"]), ligne(r["D"]),
               [("Pourquoi", md(r["E"])), ("Comment tester", md(r["F"])), ("Indicateurs", md(r["M"])),
                ("Limites", md(r["P"])), ("Cas d'usage", md(r["O"])), ("Avis n° 7 du CNPEN", md(r["Q"]))])
        n += 1
    return recos, n


def importer_glossaire(classeur):
    termes = [(ligne(r[0]), ligne(r[1])) for r in classeur[GLOSSAIRE].iter_rows(min_row=2, max_col=2, values_only=True)]
    corps = ""
    for terme, definition in sorted((t for t in termes if t[0] and t[1]), key=lambda t: t[0].lower()):
        if "Useless" in definition:
            definition = definition.replace("Useless", "Usage")
            noter("Glossaire corrigé", f"{terme} : « Useless » remplacé par « Usage »")
        corps += f"\n## {md(terme)}\n\n{definition if definition.startswith('http') else md(definition)}\n"
    (RACINE / "src/content/docs/glossaire.md").write_text("---\ntitle: Glossaire\n---\n" + corps)
    return corps.count("\n## ")


def principal(classeur, site):
    for d in ("criteres/v1", "criteres/v2", "docs/v1", "docs/v2"):
        d = RACINE / "src/content" / d
        shutil.rmtree(d, ignore_errors=True) if d.parent.name == "criteres" else [f.unlink() for f in d.glob("*.md")]
        d.mkdir(parents=True, exist_ok=True)
    wb = openpyxl.load_workbook(classeur, data_only=True, read_only=True)
    r2, n2, q2 = importer_v2(wb)
    r1, n1 = importer_v1(site)
    g = importer_glossaire(wb)
    (RACINE / "src/data").mkdir(exist_ok=True)
    (RACINE / "src/data/recommandations.json").write_text(json.dumps({"v1": r1, "v2": r2}, ensure_ascii=False, indent=2) + "\n")
    rapport = "# Import du classeur : points à vérifier par le GT\n\n"
    rapport += f"V1 : {len(r1)} recommandations, {n1} critères. V2 : {len(r2)} recommandations, {n2} critères, {q2} questions. Glossaire : {g} termes.\n"
    for t, l in ecarts.items():
        rapport += f"\n## {t} ({len(l)})\n\n" + "".join(f"- {x}\n" for x in l)
    (RACINE / "docs/import-points-a-verifier.md").write_text(rapport)
    print(rapport)


if __name__ == "__main__":
    principal(*sys.argv[1:3])
