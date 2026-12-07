#!/usr/bin/env python3
"""Redirections des adresses de l'ancien site Jekyll vers le site Quartz.

Pour chaque ancienne adresse, écrit racine/<ancienne-adresse>/index.html :
une page de redirection immédiate, avec lien canonique vers la nouvelle page
(utile pour le référencement). Le dossier racine/ est copié tel quel à la
racine du site publié (voir .github/workflows/deploy.yml).

Pour ajouter une redirection : ajouter une ligne au tableau, puis relancer
    python3 scripts/redirections.py

Ne jamais faire pointer une ancienne adresse vers une page non listée.
"""
from pathlib import Path
from html import escape

SITE = "https://folankagne.github.io"

# ancienne adresse -> nouvelle adresse (sans / initial ; "" = accueil)
REDIRECTIONS = {
    "now": "",
    "cv": "",
    "working-projects": "research/",
    # Pas de "teaching" : l'ancienne page était le contenu d'exemple du modèle, et un
    # dossier teaching/ risquerait de masquer la nouvelle page /teaching sur GitHub Pages.
    "year-archive": "marginalia/",
    "drafts": "marginalia/",
    "africana-philosophy": "marginalia/introduction-to-africana-philosophy",
    "posts/2024/07/blog-post-6": "marginalia/introduction-to-africana-philosophy",
    "econometrics-resources": "marginalia/econometrics-and-causal-inference-resources",
    "econometrics-resources-old": "marginalia/econometrics-and-causal-inference-resources",
    "posts/2026/02/econometrics-resources": "marginalia/econometrics-and-causal-inference-resources",
    "posts/2025/12/entite-primaire-photos": "marginalia/entite-primaire-fragments-de-voyages",
    "posts/2023/12/blog-post-2": "marginalia/le-rap-entre-gentrification-fascisation-et-prises-de-position",
    "posts/2024/07/blog-post-3": "marginalia/ceremonie-des-jo-2024-une-france-vertueuse-en-trompe-loeil",
    "posts/2025/03/blog-post-4": "marginalia/alienation-en-pedalant-ou-trajectoires-negres-sous-la-pluie",
    # Ancienne V1 de « Colonialité du savoir » : vers la liste, jamais vers la page non listée.
    "posts/2025/12/extractivisme-savoir-carceral": "marginalia/",
}

PAGE = """<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<title>Redirection</title>
<link rel="canonical" href="{url}">
<meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0; url={url}">
</head>
<body>
<p>Cette page a déménagé : <a href="{url}">{url}</a></p>
</body>
</html>
"""


def main() -> None:
    racine = Path(__file__).resolve().parent.parent / "racine"
    for ancienne, nouvelle in REDIRECTIONS.items():
        url = escape(f"{SITE}/{nouvelle}", quote=True)
        cible = racine / ancienne / "index.html"
        cible.parent.mkdir(parents=True, exist_ok=True)
        cible.write_text(PAGE.format(url=url), encoding="utf-8")
        print(f"/{ancienne}/ -> /{nouvelle}")


if __name__ == "__main__":
    main()
