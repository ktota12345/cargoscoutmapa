# Freight Fusion - Dashboard cenowy transportu

Dashboard do wizualizacji i analizy cen transportu z Timocom i Trans.eu.

## Jak uruchomić aplikację?

### Opcja 1: Tylko przeglądanie (minimalne pliki)

Ta opcja pozwala na uruchomienie aplikacji webowej bez możliwości generowania nowych danych.

**Wymagane pliki:**
- `index.html` - główna aplikacja
- Pliki GeoJSON:
  - `voronoi_regions.geojson` (regiony Trans.eu)
  - `voronoi_regions_timo.geojson` (regiony Timocom)
  - `europe_countries.geojson` (granice krajów)
- Pliki JSON z mapowaniem kodów pocztowych:
  - `postal_code_to_region_transeu.json`
  - `postal_code_to_region_timo.json`
- Pliki JSON z cenami (wszystkie `prices_*.json`):
  - Dla Trans.eu: `prices_transeu_lorry_*.json`
  - Dla Timocom: `prices_timo_trailer_*.json`, `prices_timo_vehicle_up_to_3_5_t_*.json`, `prices_timo_vehicle_up_to_12_t_*.json`

**Instrukcje uruchomienia:**
1. Upewnij się, że masz zainstalowany Python 3
2. Umieść wszystkie pliki w jednym folderze
3. Otwórz terminal/wiersz poleceń w tym folderze
4. Uruchom lokalny serwer HTTP:
   ```bash
   python -m http.server
   ```
5. Otwórz przeglądarkę i wejdź na: `http://localhost:8000`

**Uwaga:** Prosty serwer HTTP jest niezbędny, ponieważ przeglądarki blokują wczytywanie lokalnych plików JSON przez JavaScript ze względów bezpieczeństwa (polityka CORS).

---

### Opcja 2: Pełny pakiet (z generowaniem danych)

Ta opcja pozwala na modyfikowanie i ponowne generowanie danych z plików CSV.

**Dodatkowe pliki oprócz Opcji 1:**
- Wszystkie skrypty Python (pliki `.py`)
- Pliki Shapefile:
  - `ne_110m_admin_0_countries.shp`
  - `ne_110m_admin_0_countries.dbf`
  - `ne_110m_admin_0_countries.prj`
  - `ne_110m_admin_0_countries.shx`
  - `ne_110m_admin_0_countries.cpg`
  - `ne_110m_admin_0_countries.README.html`
  - `ne_110m_admin_0_countries.VERSION.txt`
- Pliki CSV z danymi:
  - `timo_centers_cleaned.csv`
  - `transeu_centers_cleaned.csv`
  - `raport_Timo_01092025-06102025.csv` (lub inny plik z raportami)
- `requirements.txt` - lista wymaganych bibliotek Python

**Instrukcje uruchomienia:**
1. Zainstaluj Python 3
2. Umieść wszystkie pliki w jednym folderze
3. Otwórz terminal/wiersz poleceń w tym folderze
4. Utwórz i aktywuj wirtualne środowisko:
   ```bash
   python -m venv .venv
   # Windows:
   .venv\Scripts\activate
   # Linux/Mac:
   source .venv/bin/activate
   ```
5. Zainstaluj wymagane biblioteki:
   ```bash
   pip install -r requirements.txt
   ```
6. Uruchom skrypty do generowania danych (jeśli potrzebujesz):
   ```bash
   # Generowanie regionów Voronoi dla Timocom
   python map_generator.py --input timo_centers_cleaned.csv --output-voronoi voronoi_regions_timo.geojson
   
   # Generowanie regionów Voronoi dla Trans.eu
   python map_generator.py --input transeu_centers_cleaned.csv --output-voronoi voronoi_regions.geojson
   
   # Przetwarzanie danych cenowych z CSV do JSON
   python process_timo_data.py
   ```
7. Uruchom serwer HTTP i otwórz aplikację (jak w Opcji 1)

---

## Struktura plików z cenami

Pliki JSON z cenami mają strukturę:
```json
{
  "starting_id": {
    "destination_id": {
      "avg": 1.25,        // Średnia cena za km
      "median": 1.20,     // Mediana ceny za km
      "count": 45,        // Liczba ofert
      "incomplete": false // Czy dane o liczbie ofert są niekompletne
    }
  }
}
```

Gdy `incomplete: true`, w interfejsie pojawia się symbol ⚠ przy liczbie ofert.

---

## Aktualizacja danych

### Przetwarzanie nowych danych z Timocom

Gdy otrzymasz nowy raport CSV z Timocom:
1. Umieść plik CSV w folderze projektu
2. Edytuj skrypt `process_timo_data.py` i zmień nazwę pliku CSV w linii 11:
   ```python
   df = pd.read_csv('TWOJA_NAZWA_PLIKU.csv', encoding='ascii', sep=',')
   ```
3. Uruchom skrypt:
   ```bash
   python process_timo_data.py
   ```

Skrypt automatycznie wygeneruje pliki JSON dla wszystkich okresów (7 dni, 30 dni, cały okres) i typów pojazdów.

---

## Typy pojazdów

**Timocom:**
- `trailer` - Naczepa
- `vehicle_up_to_3_5_t` - Pojazd do 3.5t
- `vehicle_up_to_12_t` - Pojazd do 12t

**Trans.eu:**
- `lorry` - Ciężarówka
- `bus` - Bus

---

## Notatki techniczne

- Separator w plikach CSV: `,` (przecinek)
- Kodowanie CSV: ASCII / UTF-8
- System CRS dla map: EPSG:4326 (WGS84)
- Minimalna wersja Python: 3.8+

## Kontakt

W przypadku problemów lub pytań skontaktuj się z autorem projektu.
