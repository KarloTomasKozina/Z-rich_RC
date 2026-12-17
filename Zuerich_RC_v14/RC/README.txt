ZÜRICH RC   /   165
VERSION 14   /   Kollisionen und Kartendaten
Start und Steuerung wie in V13.md. N startet nach einem Absturz neu.
Details und Grenzen stehen in V14.md.

VERSION 13   /   Flugsetup und Atmosphäre
Start, Bedienung, Messungen und Grenzen stehen in V13.md.
Die folgenden Hinweise dokumentieren frühere Versionen.

VERSION 12   /   80 Fassaden und Verfolgerkamera
Der 2,7 m lange Jet bewegt sich unabhängig vom Horizont. Die Aussenkamera
zieht in Kurven und beim Abfangen nach. C wechselt ins Cockpit.
Bei Vollgas wurden im horizontalen Simulatortest nach 5 Sekunden 542 km/h
und nach 20 Sekunden etwa 595 km/h erreicht. Spielwerte, keine realen Flugdaten.
Die Kantonskarte hat 80 prozedurale Fassadenvarianten aus 16 Familien.
Die Zuweisung nutzt Gebäude-IDs oder, wo sie fehlen, eine räumliche Näherung.
Das lokale Fotomodell von Zürich behält seine originalen Fassaden.
Das Bild wird mit FXAA in CSS-Fensterauflösung bis etwa 4,15 Megapixeln
gerendert. Ein langsames Gerät reduziert nur noch Kartendetails.
Dadurch kann die Bildrate gegenüber V10 sinken. 60 FPS sind nicht garantiert.

LEISTUNG
I schaltet während des Flugs das Messfenster ein und aus. Es zeigt die interne
Auflösung, den Mittelwert und P95 der Bildzeiten sowie ab 100 Frames die
1%-Lows. Die letzten 300 Frames werden berücksichtigt.
V10-Messwerte stehen in PERFORMANCE.md. Der Ordner bench ist optional.

 
VERSION 10   /   Abendlicht
C Cockpit oder Verfolger. Im Cockpit mit der Maus umsehen, V zentriert.
M Ton umschalten. H Anzeigen ausblenden. K Fotopause und zurück.
Für das Abendlicht oben auf Tag klicken. Die Beispielansicht zeigt den Blick über
den Zürichsee Richtung Westnordwest, im Fotomodus mit voller Auflösung.
Wind und Triebwerk entstehen im Browser und reagieren auf Flug und Blickmodus.
Bei der Fotopause
steht die Physik still. Die Kantonskarte benötigt Internet.


Das gesamte ZIP entpacken. Ordnerstruktur beibehalten.
Windows x64  – Start.exe
Mac          – Start.command
Alternativ mit Python 3 unter Windows, macOS oder Linux – python Start.py
Bei blockierten oder unsignierten Startern die Python-Variante verwenden.
Das Terminal bleibt beim Fliegen offen. Strg+C beendet den lokalen Server.
Für Webhosting den Ordnerinhalt mit index.html als Startseite bereitstellen.
Auf dem iPhone die gehostete Seite in Safari aufrufen.

STADT  ·  Start an der TBZ, lokales Stadtmodell mit fotografischen Texturen.
KANTON ·  Streaming über Internet. Der Knopf zeigt das nächste Ziel an.
Orte ausserhalb des lokalen Bereichs und Flüge über dessen Rand wechseln
automatisch zum Kanton. Stadt bringt dich zur TBZ zurück.

P Pause · N zurück zum Startort · C Cockpitkamera / Verfolger
Tag wechselt zu Abend und Früh. Das Stadtmodell enthält bereits fotografierte Schatten.

Stadt Zürich, Geomatik + Vermessung · 3D-Mesh 2025, CC0, aufbereitete Detailstufen
https://data.stadt-zuerich.ch/dataset/geo_3d_mesh_2025_stadt_zuerich
Kanton und Suche © swisstopo, geo.admin.ch. Suchbegriffe werden beim Absenden
an den Suchdienst geschickt. CesiumJS siehe vendor/LICENSE.md.


VERSION 5   /   Steuerung
← → Rollen (halten für ganze Rollen), ↑ ↓ Nase hoch und runter
A D lenken, Q E seitlich driften. Für eine Fassrolle Ziehen und Rollen kombinieren.
F Cobra ab 65 km/h, L waagrecht ausrichten. W S Schub, X Motor aus.
B Luft- und Radbremse. Mit niedriger Sinkrate und waagrechten Flügeln auf
einer flachen Fläche unter 155 km/h aufsetzen. Dann rollen, bremsen oder
mit Schub und Pfeil hoch wieder abheben. N Neustart. C Cockpit. P Pause.
Mit Touch den Stick und die eingeblendeten Tasten kombinieren.

Zürich Stadt nutzt die Oberfläche des Fotomodells. Bäume, Brücken, Autos
und unebene Strassen können darin miteinander verschmelzen. Kanton nutzt
nur die Geländehöhe. Die Flugphysik und die Cobra sind spielerisch angenähert.

VERSION 6   /   Bildrate
Ziel 60 FPS im Flug, 8 FPS im Pausenmenü. Die Anzeige misst gerenderte
Bilder pro Sekunde im laufenden Spiel. Für die beste Leistung WebGL 2
mit Hardwarebeschleunigung verwenden.

VERSION 7   /   Wasser
Orte → Zürichsee · Wasserflug startet in der lokalen Karte über dem See.
In Bodennähe über Wasser reagiert die Oberfläche bis ca. 14 m Höhe auf
die Bewegung des Flugzeugs. Der Effekt ist visuell und ändert die Physik
nicht. Wasser ist keine Landebahn. Spiegelungen sind angenähert.
Die Gewässermaske stammt aus 99 SWISS Map Vector Tiles (Zoom 12,
ch.swisstopo.base.vt, water, waterway, transportation) © swisstopo.
https://vectortiles.geo.admin.ch/tiles/ch.swisstopo.base.vt/v1.0.0/tiles.json
Kleine Bäche, Ufer und Brücken können von der Fototextur abweichen.
Das Stadtmodell und die Maske sind lokal enthalten. Die Kantonsansicht
nutzt weiterhin Online-Geländedaten.

VERSION 8   /   Ufer und Licht
Bei hohem Schub erscheint in der Aussenansicht der Nachbrenner.
Kanton benötigt Internet. Dachprojektion aus SWISSIMAGE in der Nähe,
Ersatzfarben bei fehlenden Kacheln. Fenster und Lichtreflexe sind simuliert.
Stadtmodell gegenüber der Gewässermaske neu ausgerichtet. Lokale
Abweichungen an Brücken, Ufern und am Kartenrand bleiben möglich.
60 FPS sind ein Ziel und hängen von Hardware, Browser und Szene ab.

VERSION 9   /   Flug und Darstellung
Ab 68 % Motorschub wird in der Aussenansicht ein transparentes 3D-Modell
mit drei Schichten eingeblendet. Länge, Breite und Helligkeit folgen dem Schub.
Der Effekt ist visuell und verändert die Flugphysik nicht.
Zusatzbäume entfernt. Abgebildete Vegetation bleibt Teil der Luftbilder.
Entfernte Stadtblöcke werden ausgeblendet. 
Die Farbstimmung entsteht durch Dunst, kühle Schatten und eine leichte Vignette.
Bei sehr niedrigen Bildraten unter chrome://gpu oder edge://gpu prüfen,
ob WebGL per Hardware beschleunigt wird. Bei SwiftShader rendert die CPU.
