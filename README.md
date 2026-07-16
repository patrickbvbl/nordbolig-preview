# NordBolig — website preview

Eksklusivt, moderne preview-site til ejendomsmæglervirksomheden **NordBolig**. Bygget som et statisk site (ren HTML/CSS/JS, ingen build-step) så det kører lynhurtigt og hostes direkte på GitHub Pages.

## Live preview
👉 **https://patrickbvbl.github.io/nordbolig-preview/**

## Se det i bevægelse 🎬

**Loading-skærm** — elegant animeret hus-logo mens siden loader
![Loading-skærm](media/preview-loader.gif)

**Scroll-oplevelsen** — sektioner fader/glider ind, tal-tællerne animerer op
![Scroll](media/preview-scroll.gif)

**3D-tilt på boligkort** — kortet vipper efter musens position ved hover
![Hover 3D-tilt](media/preview-hover.gif)

**Roterbart 3D-hus** — træk for at rotere
![3D-hus](media/preview-3dhouse.gif)

**Mobilvisning** — fuldt responsivt, 3D-hus og kort er finger-venlige

<p>
<img src="media/mobile-house.png" width="250" alt="3D-hus på mobil">
&nbsp;
<img src="media/mobile-map.png" width="250" alt="Danmarkskort på mobil">
</p>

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
