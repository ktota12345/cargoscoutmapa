# 🚀 Instrukcje wdrożenia na Render

## Przygotowanie aplikacji

Aplikacja została przygotowana do wdrożenia na platformie Render. Wszystkie niezbędne pliki znajdują się w katalogu `public/`.

## Krok 1: Inicjalizacja repozytorium Git

Jeśli jeszcze nie masz repozytorium Git, utwórz je:

```bash
git init
git add .
git commit -m "Initial commit - Freight Fusion Dashboard"
```

## Krok 2: Wypchnięcie do GitHub

1. Utwórz nowe repozytorium na GitHub (bez README, .gitignore, licencji)
2. Połącz lokalne repozytorium z GitHub:

```bash
git remote add origin https://github.com/TWOJA_NAZWA_UŻYTKOWNIKA/NAZWA_REPO.git
git branch -M main
git push -u origin main
```

## Krok 3: Wdrożenie na Render

### Opcja A: Automatyczne wdrożenie (zalecane)

1. Zaloguj się na [Render.com](https://render.com)
2. Kliknij **"New +"** → **"Web Service"**
3. Połącz swoje konto GitHub
4. Wybierz repozytorium z aplikacją
5. Skonfiguruj ustawienia:
   - **Name**: `freight-fusion` (lub dowolna nazwa)
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: `Free` (lub płatna opcja dla lepszej wydajności)

6. Kliknij **"Create Web Service"**

### Opcja B: Ręczna konfiguracja przez render.yaml

Jeśli wolisz użyć pliku konfiguracyjnego, dodaj plik `render.yaml` (już dołączony) i połącz repozytorium zgodnie z instrukcjami Render.

## Krok 4: Weryfikacja

Po zakończeniu wdrożenia:
1. Render automatycznie zbuduje i uruchomi aplikację
2. Otrzymasz URL typu: `https://twoja-aplikacja.onrender.com`
3. Otwórz URL w przeglądarce - aplikacja powinna działać!

## Testowanie lokalne

Przed wdrożeniem możesz przetestować aplikację lokalnie:

```bash
# Zainstaluj zależności
npm install

# Uruchom serwer
npm start

# Otwórz przeglądarkę na http://localhost:3000
```

## Struktura projektu

```
mapatrasy/
├── server.js                    # Serwer Express.js
├── package.json                 # Konfiguracja Node.js
├── render.yaml                  # Konfiguracja Render (opcjonalnie)
├── public/                      # Pliki statyczne
│   ├── index.html              # Główny plik HTML
│   ├── voronoi_regions.geojson # Regiony Trans.eu
│   ├── voronoi_regions_timo.geojson # Regiony Timocom
│   ├── postal_code_to_region_*.json # Mapowanie kodów pocztowych
│   └── prices_*.json           # Dane cenowe dla różnych źródeł
└── prepare_deploy.py           # Skrypt pomocniczy (nie jest wdrażany)
```

## Problemy i rozwiązania

### Problem: Aplikacja nie uruchamia się
- Sprawdź logi w panelu Render
- Upewnij się, że wszystkie pliki są w repozytorium Git
- Zweryfikuj, że katalog `public/` zawiera wszystkie pliki

### Problem: Brak danych na mapie
- Sprawdź, czy pliki `.geojson` i `prices_*.json` są w katalogu `public/`
- Otwórz konsolę przeglądarki (F12) i sprawdź błędy

### Problem: Długi czas ładowania
- Rozważ przejście na płatny plan Render (Free tier zasypia po 15 min nieaktywności)
- Możesz użyć usługi typu "ping" aby utrzymać aplikację aktywną

## Aktualizacje

Aby zaktualizować aplikację po zmianach:

```bash
git add .
git commit -m "Opis zmian"
git push
```

Render automatycznie wdroży nową wersję po wykryciu zmian w repozytorium.

## Wsparcie

- Dokumentacja Render: https://render.com/docs
- Dokumentacja Express.js: https://expressjs.com/

---
✨ Powodzenia z wdrożeniem!
