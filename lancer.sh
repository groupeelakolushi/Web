#!/bin/sh
# Atelier CNDCI : lancement du projet. Dans un terminal ouvert dans ce dossier : sh lancer.sh
cd "$(dirname "$0")" || exit 1
open "index.html" 2>/dev/null || xdg-open "index.html"
