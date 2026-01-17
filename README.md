# INOVIT e-Segregator HACCP

## Opis

Aplikacja PWA (Progressive Web App) do zarządzania dokumentacją HACCP działająca w pełni offline. E-Segregator HACCP to nowoczesne narzędzie umożliwiające prowadzenie pełnej dokumentacji systemu HACCP w zakładach produkcji żywności.

## Funkcjonalności

### 📱 PWA - Progressive Web App
- Pełna funkcjonalność offline
- Instalacja na urządzeniu (desktop i mobile)
- Automatyczne cache'owanie wszystkich zasobów
- Synchronizacja w tle

### 💾 Lokalne przechowywanie danych
- Automatyczny zapis w localStorage
- Import/eksport danych do JSON
- Brak potrzeby połączenia z internetem
- Dane dostępne zawsze i wszędzie

### 📋 Moduły HACCP

1. **Wprowadzenie do Dokumentacji**
   - Cel dokumentacji
   - Zakres stosowania
   - Polityka jakości
   - Skład zespołu HACCP

2. **Opis Zakładu**
   - Dane firmowe
   - Profil działalności
   - Infrastruktura

3. **Program GHP/GMP**
   - Higiena osobista
   - Procedury czyszczenia
   - Kontrola szkodników
   - Jakość wody

4. **Schemat Technologiczny**
   - Etapy produkcji
   - Parametry procesów

5. **Analiza Zagrożeń HACCP**
   - Identyfikacja zagrożeń (biologicznych, chemicznych, fizycznych)
   - Punkty krytyczne (CCP)
   - Środki kontroli

6. **Rejestry i Zapisy**
   - Dziennik monitoringu CCP
   - Pomiary i kontrole

7. **Działania Korygujące**
   - Rejestr niezgodności
   - Procedury korygujące

8. **Szkolenia Pracowników**
   - Rejestr szkoleń
   - Plan szkoleń

9. **Audyty i Weryfikacja**
   - Rejestr audytów wewnętrznych i zewnętrznych
   - Harmonogram audytów

10. **Plan i Rejestr Badań**
    - Rejestr badań laboratoryjnych
    - Plan badań rocznych

## Instalacja

### Metoda 1: Uruchomienie lokalne (prosty serwer HTTP)

```bash
# Za pomocą Python 3
cd /home/user/Pwav2
python3 -m http.server 8000

# Za pomocą Node.js (jeśli zainstalowany)
npx http-server -p 8000

# Za pomocą PHP (jeśli zainstalowany)
php -S localhost:8000
```

Następnie otwórz przeglądarkę i przejdź do: `http://localhost:8000`

### Metoda 2: Bezpośrednie otwarcie pliku

Możesz otworzyć plik `index.html` bezpośrednio w przeglądarce, ale niektóre funkcje PWA mogą nie działać bez serwera HTTP.

### Instalacja jako aplikacja PWA

1. Otwórz aplikację w przeglądarce Chrome/Edge
2. W menu przeglądarki wybierz "Zainstaluj aplikację" lub kliknij ikonę instalacji w pasku adresu
3. Aplikacja zostanie dodana do systemu jako samodzielna aplikacja

## Użytkowanie

### Nawigacja
- **Strona główna**: Kliknij START aby przejść do centrum
- **Centrum**: Wybierz sekcję którą chcesz edytować
- **Sekcje**: Wypełnij formularze, dane są automatycznie zapisywane

### Praca z danymi

#### Automatyczny zapis
Wszystkie dane są automatycznie zapisywane w localStorage przeglądarki przy każdej zmianie w formularzach.

#### Eksport danych
Na każdej stronie sekcji znajdziesz przycisk "Eksportuj do JSON" - pozwala on zapisać dane do pliku JSON.

#### Import danych
Aby zaimportować dane, użyj funkcji importu w JavaScript Console lub dodaj własny przycisk importu.

#### Drukowanie
Każda sekcja posiada przycisk "Drukuj" umożliwiający wydruk dokumentacji.

### Praca offline
Aplikacja działa w pełni offline po pierwszym załadowaniu. Service Worker automatycznie cache'uje wszystkie zasoby.

## Struktura projektu

```
Pwav2/
├── index.html              # Strona powitalna
├── centrum.html            # Centrum nawigacyjne
├── wprowadzenie.html       # Sekcja: Wprowadzenie
├── opis_zakladu.html       # Sekcja: Opis zakładu
├── ghp_gmp.html           # Sekcja: Program GHP/GMP
├── schemat.html           # Sekcja: Schemat technologiczny
├── analiza.html           # Sekcja: Analiza zagrożeń
├── rejestry.html          # Sekcja: Rejestry i zapisy
├── korekty.html           # Sekcja: Działania korygujące
├── szkolenia.html         # Sekcja: Szkolenia
├── audyty.html            # Sekcja: Audyty
├── badania.html           # Sekcja: Badania
├── manifest.json          # Manifest PWA
├── service-worker.js      # Service Worker (offline)
├── css/
│   └── style.css          # Style globalne
├── js/
│   └── app.js             # Aplikacja JavaScript
└── icons/
    ├── icon.svg           # Ikona SVG
    └── README.txt         # Instrukcje generowania ikon
```

## Wymagania techniczne

### Przeglądarki
- Chrome 67+
- Firefox 63+
- Safari 11.1+
- Edge 79+
- Opera 54+

### Funkcje przeglądarki
- Service Workers
- LocalStorage
- ES6 JavaScript

## Bezpieczeństwo danych

- Dane przechowywane lokalnie w przeglądarce (localStorage)
- Brak transmisji danych przez internet
- Backup poprzez eksport do JSON
- Zalecane regularne tworzenie kopii zapasowych (eksport)

## Backup i przywracanie

### Tworzenie backupu
1. Wejdź w każdą sekcję
2. Kliknij "Eksportuj do JSON"
3. Zapisz plik w bezpiecznym miejscu

### Przywracanie z backupu
1. Otwórz Console przeglądarki (F12)
2. Użyj funkcji importu lub wklej dane bezpośrednio do localStorage

## Wsparcie techniczne

W przypadku problemów:
1. Wyczyść cache przeglądarki
2. Sprawdź czy Service Worker jest zarejestrowany (DevTools → Application)
3. Sprawdź localStorage (DevTools → Application → Local Storage)

## Licencja

© 2025 INOVIT - Wszystkie prawa zastrzeżone

## Wersja

**v1.0.0** - Styczeń 2025

## Autorzy

Aplikacja stworzona przez INOVIT - precyzyjna dokumentacja, nowoczesne rozwiązania.

---

## Wskazówki dla użytkowników

### Pierwsze uruchomienie
1. Otwórz aplikację w przeglądarce
2. Poczekaj na załadowanie wszystkich zasobów
3. Zainstaluj jako PWA (opcjonalnie)
4. Rozpocznij wypełnianie sekcji od "Wprowadzenia"

### Regularna praca
1. Otwórz aplikację (nawet offline)
2. Wybierz sekcję do edycji
3. Dane zapisują się automatycznie
4. Regularnie eksportuj dane jako backup

### Najlepsze praktyki
- Twórz backup co tydzień (eksport do JSON)
- Przechowuj kopie zapasowe w chmurze
- Wypełniaj sekcje systematycznie
- Regularnie weryfikuj wprowadzone dane
- Drukuj dokumentację dla audytów

## Często zadawane pytania (FAQ)

**Q: Czy dane są bezpieczne?**
A: Tak, wszystkie dane są przechowywane lokalnie w Twojej przeglądarce i nigdy nie są wysyłane do internetu.

**Q: Co się stanie gdy wyczyszczę dane przeglądarki?**
A: Dane zostaną utracone. Dlatego ważne jest regularne tworzenie backupów (eksport do JSON).

**Q: Czy mogę używać aplikacji na telefonie?**
A: Tak, aplikacja jest w pełni responsywna i działa na wszystkich urządzeniach.

**Q: Czy mogę pracować offline?**
A: Tak, po pierwszym załadowaniu aplikacja działa w pełni offline.

**Q: Jak przenieść dane na inne urządzenie?**
A: Wyeksportuj dane do JSON, przenieś plik na inne urządzenie i zaimportuj.
