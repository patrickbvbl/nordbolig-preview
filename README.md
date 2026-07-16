# NordBolig — website preview

Eksklusivt, moderne preview-site til ejendomsmæglervirksomheden **NordBolig**. Bygget som et statisk site (ren HTML/CSS/JS, ingen build-step) så det kører lynhurtigt og hostes direkte på GitHub Pages.

## Live preview
👉 Se `Settings → Pages` for den offentlige URL (typisk `https://<bruger>.github.io/nordbolig-preview/`).

## Funktioner
- **Loading-skærm** med elegant, animeret hus-logo
- **Hero** med fuldskærmsbillede, blød fade-in, langsom zoom og pulserende scroll-indikator
- **Parallax-scroll** på hero-billedet
- **Scroll-reveals** — elementer fader ind og glider op (IntersectionObserver)
- **Tal-tællere** der animerer op (500+ solgte boliger, 98 % tilfredse kunder …)
- **Roterbart 3D-hus** på forsiden (træk med musen — ren CSS 3D, ingen dependency)
- **3D-tilt** på boligkort ved hover (kortet vipper efter musens position)
- **Boligvisning** med hover-zoom, info-overlay og filtrering (område, værelser, pris) med bløde animationer
- **Blød "side"-overgang** til boligdetaljer (fade/slide-overlay, ingen hårde skift)
- **Interaktivt Danmarkskort** — klik på områder og se antal boliger
- **Lånberegner** med live-graf der reagerer på skydeknapper
- **Kontaktformular** med micro-animationer (flydende labels, feedback)
- **Fuldt responsivt** — lige så flot på mobil som på computer
- Respekterer `prefers-reduced-motion`

## Farver
Mørkeblå · hvid · guld — minimalistisk og luftigt.

## Teknik
Ingen frameworks, ingen dependencies → hurtig indlæsning. Boligbilleder hentes via Unsplash (placeholder til preview — udskiftes med rigtige boligbilleder ved lancering).

## Kør lokalt
```bash
python3 -m http.server 8000
# åbn http://localhost:8000
```

---
*Demo-preview. Indhold, priser og billeder er pladsholdere.*
