# Cebu-Bohol Trip Journal (Nov 19-22, 2025)

This is a small static site for your educational trip journal. It includes a landing page, a Cebu page and a Bohol page. Clicking thumbnails opens a modal viewer that supports grouped images (Prev/Next) plus a description panel on the right.

How to use
- Open `index.html` in your browser (double-click or serve with a static server).

Image placement and naming
- Place your images under `images/cebu/` and `images/bohol/`.
- The pages assume certain filenames for grouped galleries. Rename your photos to the patterns below, or update the `src` attributes in the HTML to your existing filenames.

Suggested filenames used in the markup (examples):
- `images/cebu/davao_airport_1.jpg` ... `davao_airport_5.jpg` (5 pics)
- `images/cebu/arrival_1.jpg`
- `images/cebu/mactan_1.jpg` ... `mactan_4.jpg` (4 pics)
- `images/cebu/worldtech_1.jpg`, `worldtech_2.jpg`
- `images/cebu/rivan_1.jpg` ... `rivan_4.jpg`
- `images/cebu/buffet_101_1.jpg` ... `buffet_101_3.jpg`
- `images/cebu/codechum_1.jpg` ... `codechum_4.jpg`
- `images/cebu/magellans_1.jpg`, `images/cebu/santo_nino_1.jpg`
- `images/cebu/mata_1.jpg` ... `mata_4.jpg`
- `images/bohol/vista_suite.jpg`, `images/bohol/alona_1.jpg`, `alona_2.jpg`
- `images/bohol/tagbilaran_1.jpg`, `tagbilaran_2.jpg`
- `images/bohol/chocolate_1.jpg`, `chocolate_2.jpg`
- `images/bohol/tarsier_1.jpg` ... `tarsier_4.jpg`
- `images/bohol/man_made_forest.jpg`
- `images/bohol/loboc_1.jpg`, `loboc_2.jpg`
- `images/bohol/sikatuna_1.jpg` ... `sikatuna_6.jpg`
- `images/bohol/baclayon_1.jpg`

Tips
- For the landing background, add `images/landing_bg.jpg` and for the circular profile photo add `images/profile_circle.jpg`.
- If your files have different names, open `cebu.html` and `bohol.html` and change the `src` attributes for thumbnails to match.
- To run a local server (Windows PowerShell):

```powershell
# Serve current folder on port 8000 (Python must be installed)
python -m http.server 8000; Start-Process "http://localhost:8000"
```

If you want, I can:
- Update the HTML to match your exact filenames (if you give me the list)
- Add more styling or export a single-file offline version
