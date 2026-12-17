> Archiv der Version 10. Diese Messdaten gelten nicht für Version 11. Der aktuelle Test nutzt die höhere Fensterauflösung der Version 11.

# Zürich RC 10 Final · Messprotokoll

**60 FPS sind nicht nachgewiesen.** Zielgerät für die Abnahme ist ein Windows-11-Laptop mit Core i5-1135G7, Iris Xe, 16 GB Dual-Channel-RAM, Chrome mit WebGL 2 und Hardwarebeschleunigung, 1280 × 720 bei 60 Hz im Netzbetrieb. Ziel sind höchstens 16,67 ms je Bild, einschliesslich der Kartenwechsel. Dieses Gerät stand nicht zur Verfügung.

## Testumgebung

Linux-Container, AMD EPYC 9V74, Chromium Headless über ANGLE und SwiftShader. Keine physische GPU. Die GPU-Zeiten betreffen die Ausführung auf dem Software-Renderer und sind keine Prognose für Iris Xe. Alle Streckenläufe verwenden ein Fenster von 860 × 540 und eine interne Auflösung von 473 × 297. Dieselbe Skalierung 0,55 gilt für beide Fassungen. Im normalen Spiel bleibt die adaptive Auflösung aktiv.

Die Kamera folgt einem vorgegebenen Weg über Zürich ab der TBZ um etwa 380 m nach Osten auf 560 m Höhe. Das Testskript ersetzt die Bewegung zur Vergleichbarkeit. Es misst den Renderer einschliesslich Szenenaufbau pro Bild, keinen kompletten Physikbenchmark. Pro Ansicht 15 Aufwärmbilder und 100 Messintervalle. Die Cockpitmessung folgt im selben Tab. Je Variante eine kurze Stichprobe, daher sind Streuung und besonders die 1%-Lows vorsichtig zu interpretieren.

| Lauf | FPS Ø | 1% Low | P95 ms | Submit ms | GPU ms | Draws | Dreiecke | RSS MiB | JS MiB |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| controlchase | 9.62 | 5.56 | 137.0 | 1.84 | 91.8 | 27.8 | 269150 | 1666 | 104.0 |
| tilechase | 10.33 | 7.26 | 125.7 | 2.38 | 85.7 | 43.3 | 229931 | 1586 | 98.2 |
| clipchase | 9.95 | 6.75 | 131.7 | 2.16 | 89.7 | 42.4 | 227138 | 1622 | 110.6 |
| memorychase | 10.79 | 6.40 | 114.3 | 2.19 | 81.2 | 43.5 | 231392 | 1467 | 92.9 |
| lodchase | 10.35 | 6.77 | 125.9 | 2.38 | 83.7 | 43.4 | 222292 | 1586 | 98.2 |
| finalchase | 10.73 | 5.55 | 126.2 | 2.31 | 81.1 | 43.4 | 222294 | 1525 | 104.0 |
| shorechase | 11.26 | 6.19 | 136.8 | 2.20 | 77.4 | 43.4 | 222292 | 1435 | 104.0 |
| controlcockpit | 8.44 | 5.86 | 161.7 | 1.72 | 107.1 | 28.6 | 269858 | 1632 | 104.0 |
| shorecockpit | 8.93 | 5.22 | 175.4 | 2.02 | 100.1 | 49.7 | 235821 | 1384 | 104.0 |

- **control** bezeichnet V10 Ausgangsversion, **shore** die ausgelieferte V10 Final. **chase** steht für Aussenansicht.
- **tile** teilt die unveränderten Stadtflächen räumlich neu auf, verwendet kleinere UV- und Indexdaten. **clip** ergänzt eine weitere CPU-Sichtprüfung. Sie wurde wegen des geringen Nutzens verworfen.
- **memory** kombiniert angepasste Blockgrössen, indizierte Bodendaten, begrenzte Online-Caches und sortierte Transparenz. **lod** ergänzt das zweite Flugzeugnetz. **final** lädt beide lokalen Bezirke parallel und verlagert die Dachbildaufbereitung in einen Worker. **shore** trennt die Uferdaten der Stadt vom Kantonsatlas.
- In der Aussenansicht dauerte der Start bis zur Messbereitschaft einschliesslich beider Bezirke, Flugzeug, Bodenindex und zwei Tasteneingaben 7.34 s gegenüber 6.73 s. Der Bodenindex belegt 22.55 gegenüber 20.85 MiB.
- 1% Low ist der Kehrwert des langsamsten Intervalls der 100er-Stichprobe. Submit misst die Zeit im synchronen Renderaufruf mit Messinstrumentierung. CPU-Gesamtzeit aller Threads lässt sich daraus nicht ableiten. WebGL-Timer werden asynchron ausgelesen. CPU- und GPU-Zeiten überlappen. Draws zählen die WebGL-Aufrufe. Dreiecke zählen eingereichte TRIANGLES einschliesslich wiederholter Pässe, keine sichtbaren Pixel.
- RSS summiert die Arbeitssätze der erkannten Headless-Prozesse zu einem Messzeitpunkt. Gemeinsame Seiten können mehrfach enthalten sein. Der JS-Heap stammt aus performance.memory. Beides sind Näherungen. Die Werte in results.json enthalten die einzelnen Bildzeiten in ms, Submit-Zeit, Draws und Dreiecke je Bild.

## Streaming und Speicher

Separater Test mit laufender Physik, dann Ortswechsel nach Winterthur und Rückkehr ins Stadtmodell. Während des Ortswechsels pausiert das Spiel, die Messung läuft 13 Sekunden. Die Zeitpunkte bezeichnen erste verfügbare Objekte bzw. den ersten Dachatlas. Onlinewerte hängen von Netz, Cache und Server ab.

| Fassung | Texturen lokal MiB | Puffer lokal MiB | längster Shader-Aufruf lokal ms | Terrain s | Dächer s | längstes Intervall ms | Gebäude-Spitze MiB |
|---|---:|---:|---:|---:|---:|---:|---:|
| V10 | 395.4 | 19.8 | 1681.2 | 3.41 | 5.99 | 818.4 | 10.2 |
| V10 Final | 342.6 | 17.1 | 1829.2 | 5.27 | 6.21 | 1200.4 | 10.2 |

Die Texturwerte schätzen die Belegung aus beobachteten WebGL-Texturformaten, Dimensionen und Mipmaps. Hardware-VRAM war nicht messbar. Treiberkopien, interne Formate, Renderbuffer und nicht erfasste Speicherpfade können abweichen. Der längste gemessene WebGL-Aufruf rund um Shader-Kompilierung, Linken und Statusabfragen kann auch Wartezeit auf andere GPU-Arbeit enthalten. Die Gebäudespitze stammt aus Cesiums Kachelstatistik im kurzen Test.

Die ersten Dachbilder waren mit vier parallelen Abrufen nach 8,67 s verfügbar. Mit zwei Abrufen nach der Terraininitialisierung kamen sie nach 6,21 s. Der Wechsel bleibt netzabhängig. Das längste Bildintervall beim Wechsel stieg gegenüber der Ausgangsversion von 818 auf 1200 ms. Im Cockpit sank der 1%-Low-Wert. Mehr, kleinere Blöcke reduzieren Dreiecke, erhöhen jedoch die Anzahl der Zeichenaufrufe. Das ist keine durchgängige Verbesserung der Bildzeiten.

## Architekturentscheidung

Das Spiel bleibt eine Browseranwendung. Die gemessene Renderzeit wird im Test vor allem durch die Software-Grafikpipeline bestimmt. Ein Wechsel zu Rust, wgpu und WGSL müsste den Zugriff auf Cesiums Terrain, Fotomodelle und Georeferenzierung ersetzen. Dafür liegt kein gemessener Vorteil vor. Die vorhandene Flugphysik, Web Audio und die Worker für Bodenindex und Dachbilder bleiben im Einsatz. Keine neue Laufzeitabhängigkeit.

Die GLB-Geometrie für die Aussenansicht hat 3188 Dreiecke. Cockpit, Fotomodus und grosse Ansichten verwenden 12264. Beide Netze teilen die Texturen. Die Stadt nutzt die bestehenden Fototexturen und kompaktere UV-Daten. Die lokale Ufermaske verwendet einen Kanal bei 2,5 m Rasterweite. Das kann kleine Uferdetails gegenüber dem bisherigen 2-m-Nahbereich verändern. Der Kantonsatlas bleibt erhalten. Für die Wolken und die Haube wird die Transparenz sortiert. Bei Überschneidungen sind Abweichungen möglich.

Die zwei lokalen Stadtmodelle bleiben geladen. Die Onlinekarte streamt Kacheln mit begrenztem Cache. Schatten der Stadt stammen aus den Fotos. Keine neuen Vegetationsobjekte, kein neuer Normalmap-Bake, keine KTX2-Konvertierung und kein zeitlicher Rekonstruktionspass. Der Fotomodus und die Flugsteuerung bleiben verfügbar.

## Wiederholen

Im entpackten RC-Ordner startet der optionale Test mit Python 3 und Playwright. Für das Spiel selbst ist Playwright entbehrlich.

```sh
python -m pip install playwright
python -m playwright install chromium
python bench/run.py --software --out software.json
python bench/run.py --width 1280 --height 720 --out hardware.json
```

Die Tests starten einen temporären Server auf der lokalen Loopback-Adresse. Der zweite Befehl zum Testen nutzt die Browser-Voreinstellung. Die tatsächliche Grafikeinheit im Feld device prüfen. Die Route beginnt bei 55 % Skalierung, der Regler kann auf schnellerer Hardware nach oben gehen. Für einen direkten Vergleich die gemeldete Breite prüfen. Im normalen Flug zeigt I die laufenden Messwerte. Ergebnisse der vorliegenden Messungen stehen in bench/results.json.
