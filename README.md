# 16-Wochen Recomp App – Deployment Anleitung

## Schritt 1: GitHub Account erstellen
1. Gehe zu **github.com**
2. Klicke auf „Sign up"
3. E-Mail, Passwort, Benutzername eingeben
4. Kostenlosen Plan wählen
5. E-Mail bestätigen

## Schritt 2: Neues Repository erstellen
1. Nach dem Login auf **„New"** klicken (grüner Button oben links)
2. Repository Name: `recomp-app`
3. Auf **„Create repository"** klicken

## Schritt 3: Dateien hochladen
1. Im neuen Repository auf **„uploading an existing file"** klicken
2. Den gesamten Inhalt des `recomp-app` Ordners hochladen
   - Wichtig: Die Ordnerstruktur muss erhalten bleiben:
     ```
     recomp-app/
     ├── package.json
     ├── public/
     │   └── index.html
     └── src/
         ├── index.js
         └── App.js
     ```
3. Unten auf **„Commit changes"** klicken

## Schritt 4: Vercel Account erstellen & App deployen
1. Gehe zu **vercel.com**
2. Klicke auf **„Sign Up"** → **„Continue with GitHub"**
3. GitHub-Account verbinden (Berechtigungen erlauben)
4. Klicke auf **„Add New Project"**
5. Wähle dein `recomp-app` Repository aus
6. Alles auf Standard lassen → **„Deploy"** klicken
7. Nach ~1 Minute bekommst du deine URL 🎉

## Deine App ist online!
- URL sieht aus wie: `recomp-app.vercel.app`
- Funktioniert auf jedem Handy im Browser
- Kostenlos, dauerhaft, kein Abo

## Auf dem iPhone als App speichern (optional)
1. URL im Safari öffnen
2. Teilen-Button tippen (Quadrat mit Pfeil)
3. **„Zum Home-Bildschirm"** wählen
4. Die App erscheint wie eine native App auf deinem Homescreen
