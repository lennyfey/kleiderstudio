KLEIDERSTUDIO
Version 1.4.0

LOKAL STARTEN
Den ganzen Ordner entpacken und index.html in einem aktuellen Desktop-Browser
öffnen. HTML, CSS, JavaScript und Bilder liegen im selben Ordner. Die App
benötigt weder einen Server noch eine Internetverbindung für diesen Start.
Ob eine Datei-Adresse ihre Daten dauerhaft speichern darf, hängt vom Browser
ab. Wenn der Browser lokalen Speicher blockiert, kannst du im aktuellen Tab
weiterarbeiten und die Änderungen als JSON sichern. Für die dauerhafte
Speicherung nutze GitHub Pages oder starte einen lokalen Webserver.

Mit installiertem Python kannst du im Ordner der App diesen Befehl ausführen:
  python -m http.server 8000 --bind 127.0.0.1
Dann http://localhost:8000/ öffnen.

ÜBER HTTPS AUF DEM HANDY (GITHUB PAGES)
1. Erstelle ein GitHub-Repository und lade den Inhalt dieses Ordners inklusive
   icons/ in die oberste Ebene des Hauptbranches (typischerweise main).
   index.html muss auf derselben Ebene liegen wie style.css und sw.js.
2. In Settings → Pages wähle als Source „Deploy from a branch“, danach main
   und / (root). Klicke auf Save. Aktiviere „Enforce HTTPS“, falls auswählbar.
3. Öffne die in Settings → Pages angezeigte HTTPS-Adresse auf dem Handy.
   Warte beim ersten Online-Aufruf, bis unter „Profile & Daten“ steht, dass
   die App für die Offline-Nutzung vorbereitet ist.
4. Optional im Browsermenü „App installieren“ oder „Zum Home-Bildschirm“
   wählen. Die Bezeichnung hängt von Gerät und Browser ab.

GitHub-Anleitung zur Veröffentlichung:
https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

GitHub-Anleitung zu HTTPS:
https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https

PROFILE UND SICHERUNGEN
Person 1 und Person 2 haben eigene Kleiderschränke, Looks und Studio-
Einstellungen. Unter „Profile & Daten“ kannst du Namen, Frisuren, Farben und
Körpermaße ändern, Beispielteile entfernen und beide Profile als JSON sichern.
Änderungen liegen im lokalen Speicher des jeweiligen Browsers für die
jeweilige Adresse. Für den Wechsel von der Datei-Adresse zu GitHub Pages,
einen Browserwechsel oder ein zweites Handy exportiere und importiere die
Sicherung. Der bestätigte Import ersetzt beide Profile.
Sicherungen der Versionen 1 bis 7 werden übernommen. Alte Pullover und
Cardigans ziehen in die Kategorie „Pullover“ um, auch in gespeicherten
Looks. War in einem Look bereits ein Pullover unter einem Cardigan
angezogen, behält der Look den Pullover. Der Cardigan bleibt im Schrank.
Vor einem Import kannst du die bisherigen Daten aus dem Bestätigungsdialog
herunterladen.

APP-UPDATES
Unter „Profile & Daten“ siehst du die installierte Version. „Nach Updates
suchen“ prüft online, ob die veröffentlichte App aktualisiert wurde. Sobald
die Dateien geladen sind, zeigt „App-Updates“ die verfügbare Version an.
„Update laden“ wendet den Download an und lädt die App neu.

KLEIDUNG AUS EXCEL IMPORTIEREN
Öffne „Schrank“ und wähle „Excel importieren“. Die .xlsx-Vorlage enthält
das leere Eingabeblatt „Kleidung“, Beispiele und die zulässigen Angaben.
In Zeile 1 brauchst du Name, Kategorie, Schnitt und Grundfarbe. Jede
weitere befüllte Zeile steht für ein Kleidungsstück. Grundfarbe akzeptiert
Farbnamen aus der App oder Hex-Farben wie #6B344C. Weitere Spalten sind
optional, etwa Stil, Ärmel, Passform, Muster, Sohlenfarbe und Wetterschutz.
Mehrere Stile trennst du in derselben Zelle mit einem Komma, etwa
Smart Casual, Elegant. Die Ärmelspalte gilt für Kleider und Cardigans.
Die Stoffzusammensetzung gibst du etwa als 95 % Baumwolle + 5 % Elasthan ein.
Wert und Zustand sind optional.
Die Vorschau listet neue Teile, Duplikate und Zeilenfehler. Erst „Teile
übernehmen“ ergänzt den Schrank des aktiven Profils. Doppelte und
fehlerhafte Zeilen überspringt die App. Die Datei bleibt auf deinem Gerät.

SCHICHTEN UND ACCESSOIRES
Wähle ein Hemd unter „Oberteile“, einen Pullover unter „Pullover“ und eine
Jacke unter „Jacken“. Kurze und lange Cardigans findest du unter „Pullover“.
Beide Schnitte werden an der Figur mit geschlossener Knopfleiste gezeigt.
Bei Oberteilen kannst du „Über einem Shirt tragen“ wählen. Das markierte
Teil nutzt im Studio den Platz „Schicht“, den sich auch Pullover und
Cardigans teilen. Look-Vorschläge kombinieren es mit einem T-Shirt, Top
oder Longsleeve als Basis. Jacken passen darüber in ihren eigenen Platz.
Minikleider, Midikleider und Maxikleider findest du unter „Kleider“. Ein
Kleid ersetzt beim Anziehen das Ober- und Unterteil. Ärmel wählst du beim
Erfassen separat. Unter „Accessoires“ kannst du Tasche, Gürtel, Uhr und
Kette kombinieren und im selben Look speichern. Verwende beim Erfassen die
Passform, Grundfarbe und optional eine zweite Farbe für das Muster. Du
kannst einem Teil mehrere Stile zuordnen und im Studio mehrere Stile für
die Empfehlungen auswählen.
Bei Schuhen gibt es auch Sandalen und Pumps. Unter „Sohlenfarbe“ stellst
du die Sohle unabhängig vom Obermaterial ein.
Im Studio durchsucht das Suchfeld die gewählte Kategorie. „Rückgängig“
stellt das Outfit vor der letzten Outfit-Änderung in diesem Tab wieder her.

TEILE IM SCHRANK ORGANISIEREN
Über das Kopiersymbol öffnet sich ein vorausgefüllter Eintrag. Mit „Kopie
speichern“ legst du ein weiteres Teil an. Der Stern markiert Favoriten.
Über „Favoriten“ filterst du nach markierten Teilen, und „Zuletzt
hinzugefügt“ zeigt neue Einträge zuerst. Erfassungsdaten werden ab
Version 1.2.0 gespeichert.

MATERIAL, ZUSTAND UND WERT
Erfasse unter „Material, Zustand und Wert“ jede Faser mit ihrem Anteil.
Die Anteile ergeben gemeinsam 100 %. Bio-Baumwolle ist separat auswählbar.
Den Euro-Wert und den aktuellen Zustand kannst du optional ergänzen.
Bei Vorschlägen fließt der Stoffmix ein. Unter einem Pullover bevorzugt die
App ein leichtes Shirt gegenüber einem Leinenhemd, wenn beides gut passt.
Bei einem Polyesterteil direkt auf der Haut kann ein Pflegehinweis
erscheinen. Die Untersuchung, auf die sich der Hinweis stützt, vergleicht
Sportshirts aus Polyester und Baumwolle nach körperlicher Belastung.
https://pubmed.ncbi.nlm.nih.gov/25128346/

ANLASS, DRESSCODE UND LOOK BESTÄTIGEN
Wähle oben bei der Figur einen Anlass wie Office, Strand, Gala, Tagung,
Dinner oder Hochzeit. Der Dresscode wird dafür automatisch vorgeschlagen.
Du kannst ihn ändern und bei Bedarf das Wetter ergänzen. „Look vorschlagen“
kombiniert die vorhandenen Teile nach Anlass, Dresscode, Farben und Wetter.
„Neuer Look“ bevorzugt noch nicht gezeigte Kombinationen. Wenn die passenden
Varianten aufgebraucht sind, kann ein früherer Vorschlag wieder erscheinen.
Der Verlauf der letzten 36 Vorschläge und die Einstellungen bleiben pro
Profil gespeichert. Über „Teile fixieren“ behältst du bestimmte angezogene
Teile bei weiteren Vorschlägen. Über „Teile ausschließen“ überspringst du
ausgewählte Kleidungsstücke oder Accessoires bei neuen Vorschlägen.
Unter „Nach Material“ kannst du Faser und Mindestanteil auswählen.
Bei 100 % Polyester werden reine Polyesterteile einschließlich der
recycelten Anteile übersprungen. Ohne Materialregel bewertet die App
Polyesterteile anhand von Anlass, Schnitt, Stil und Wärme.
„Look bestätigen“ öffnet die Übersicht mit den tatsächlich angezogenen
Kleidungsstücken, Schuhen und Accessoires. Das gilt auch für manuell
zusammengestellte Looks. Aus der Übersicht kannst du den Look in „Looks“
speichern und später mit seinem Anlass und Dresscode wieder anziehen.
Tippe in der Übersicht auf ein Teil, um seine Angaben im Schrank zu öffnen.
Unter „Looks“ kannst du über „Bearbeiten“ einzelne Teile austauschen oder
entfernen und die Änderung direkt am gespeicherten Look sichern.

KLEIDUNG AUS FOTOS ERFASSEN
Wähle im Studio oder im Schrank „Aus Foto“. Fotografiere ein einzelnes Teil
möglichst von vorn, gleichmäßig beleuchtet und vor einem ruhigen Hintergrund.
JPEG, PNG und WebP sind bis 10 MB möglich. Der Browser wertet das Bild lokal
aus und schlägt eine grobe Art, einen Farbton und gegebenenfalls eine zweite
Farbe oder gut erkennbare Streifen vor. Prüfe Schnitt und Farbe und ergänze
bei Bedarf Muster, Stil, Passform und Wetterschutz. Erst „Teil speichern“
legt den Eintrag an. Bei unklaren Fotos kannst du die Angaben selbst wählen.
Lass „Foto beim Kleidungsstück behalten“ aktiviert, um eine komprimierte
Vorschau mit bis zu 240 Pixeln im Browser zu speichern. Sie erscheint im
Studio und im Schrank und ist in der JSON-Sicherung enthalten. Das Foto wird
in IndexedDB gespeichert. Beim Bearbeiten kannst du es wieder entfernen.
Sicherungen mit Fotos dürfen bis zu 12 MB groß sein. Das Kleidungsmodell
und die Farbprobe funktionieren nach dem ersten Seitenaufruf auch offline.
Die Erkennung unterscheidet grobe Gruppen wie T-Shirt/Top, Hemd/Bluse,
Pullover, Hose, Kleid, Jacke/Mantel, Sandale, Sneaker, Boots und Tasche. Feine Schnitte,
Material, Maße und Wetterschutz sind manuell.

WETTER IM STUDIO
Unter der Figur kannst du Temperatur, Himmel, Niederschlag und Wind manuell
eintragen. Die Angaben gelten für das aktive Profil und bleiben gespeichert.
„Look vorschlagen“ ergänzt passend zum Wetter Schichten und kann deutlich
unpassende Teile austauschen. Unter „Teil hinzufügen“ bzw. beim Bearbeiten
kannst du Wärme und Wetterschutz angeben. Bei Regen werden als wasserabweisend
markierte Jacken und Schuhe bevorzugt. Die App lädt keine Wetterdaten.

VIRTUELLE ANPROBE
Die Anprobe verwendet das aktuelle Outfit und die Maße des aktiven Profils.
Hinterlege unter „Schrank“, „Bearbeiten“ und „Kleidungsmaße“ die Maße eines
Teils, das dir gut passt. Du kannst Umfänge oder flach gemessene Breiten
eingeben. Wähle dieses Teil in der Anprobe als „Vergleichsteil aus dem
Schrank“, um Maßunterschiede zum Fundstück zu sehen.
Wähle eine Schnittvorlage und optional ein lokales JPEG, PNG oder WebP.
Wähle mit einem Tipp ins Bild oder den Reglern einen Stoffausschnitt und
aktiviere „Bildmuster verwenden“, um ihn auf der 2D-Figur zu sehen. Schnitt,
Stofffall und Sitz sind vereinfacht.
Gib die Shopmaße als Umfang oder flache Breite ein. Die Länge einer
Jacke oder eines Kleids beeinflusst mit eingetragener Körpergröße den Saum.
Referenzbilder bleiben bis zum Neuladen im Browser-Tab. Beim Speichern
eines Teils werden Schnittdaten, Farbton und Maße übernommen. Die Einstellungen
und Maße der Anprobe bleiben während der Sitzung je Profil und Kategorie
erhalten.

ERWEITERN
index.html und style.css enthalten Oberfläche und Layout. data.js verwaltet
Kategorien, Schnitte, Farben, Beispieldaten, Stile und Bewertungsregeln.
weather.js bewertet Wärme und Wetterschutz für die manuell erfasste Lage.
look-planner.js kombiniert Anlass, Dresscode, Wetter und Vorschlagsverlauf.
drawing.js zeichnet Figuren und Kleidungsstücke mit Canvas. fitting.js
steuert die virtuelle Anprobe und den Maßvergleich. reference-image.js
prüft und verkleinert lokale Bilder. photo-recognition.js wertet Kleidungsfotos
mit photo-weights.js aus. photo-store.js verwaltet die Fotovorschauen in der
Browser-Datenbank. Modellherkunft und MIT-Lizenzen stehen in
LICENSE-FOTOERKENNUNG.txt. excel-import.js liest Excel-Tabellen mit der
lokal eingebundenen SheetJS Community Edition 0.20.3. Ihre Apache-2.0-Lizenz
liegt unter vendor/LICENSE-SHEETJS.txt. app.js steuert
Ansichten, Interaktionen, Speicherung und Import/Export. manifest.webmanifest
und sw.js machen die gehostete Version installierbar und offline nutzbar.
Erhöhe nach einer Änderung an App-Dateien die Version in release.js
und ergänze neue App-Dateien in assets in sw.js. Geöffnete Tabs zeigen danach
„Update laden“ an. Aus älteren Versionen ohne Update-Knopf wechselst du,
indem du alle App-Tabs schließt und Kleiderstudio online erneut öffnest.
