# Open Stage Warsaw — projekt strony + CMS

To jest starter docelowej strony Next.js z osadzonym panelem Sanity Studio pod adresem `/studio`.

## Co jest przygotowane
- responsywna strona one-page w identyfikacji Open Stage Warsaw (kolory z brand booka: `#F19200`, `#F3F0E9`, `#000000`, `#FFFFFF`)
- fonty Archivo Black, DM Mono i Space Grotesk
- dostarczone logo PNG w `public/images/`
- sekcje: manifest, artyści, nadchodzące wydarzenia, poprzednie edycje, zgłoszenia, aktualności, partnerzy i kontakt
- schematy CMS: Artyści, Wydarzenia, Poprzednie edycje, Aktualności, Partnerzy, Ustawienia strony
- obsługa treści PL/EN w polach CMS

## Uruchomienie lokalne
Wymagany Node.js 20.9 lub nowszy.

1. Zainstaluj zależności:
   ```bash
   npm install
   ```
2. Plik `.env.local` jest już przygotowany dla projektu Sanity `scjzm68x` i datasetu `production`. Nie udostępniaj go publicznie ani nie wrzucaj do repozytorium.
3. Uruchom:
   ```bash
   npm run dev
   ```
4. Strona: http://localhost:3000
5. Panel: http://localhost:3000/studio

## Konfiguracja Sanity
1. Projekt Sanity został utworzony: Project ID `scjzm68x`.
2. W projekcie ustaw dataset `production` (jeśli jeszcze nie istnieje, utwórz go).
3. Dane połączenia są wpisane lokalnie w `.env.local`.
4. W panelu Sanity dodaj dokumenty `Ustawienia strony`, `Artyści`, `Wydarzenia`, `Poprzednie edycje`, `Aktualności` i `Partnerzy`.
5. W ustawieniach CORS Sanity dodaj domenę lokalną `http://localhost:3000`, a po wdrożeniu również domenę produkcyjną.

## Ważne przed publikacją
- Uzupełnij prawdziwe dane wydarzeń, zgłoszeń i kontaktu. Dane demonstracyjne nie są dodawane automatycznie.
- Dodaj własny adres e-mail do zgłoszeń; obecny adres w sekcji CTA jest przykładowy.
- Wgraj zdjęcia artystów jako gotowe polaroidy, zgodnie z ustalonym workflow.
- Ustaw domenę i hosting (np. Vercel) oraz skonfiguruj zmienne środowiskowe.
- Przed publicznym uruchomieniem skonfiguruj uprawnienia i dostęp do panelu Sanity oraz politykę prywatności/cookies, jeśli będą używane odpowiednie narzędzia.

## Uwagi
To jest przygotowany kod projektu, nie wdrożona publicznie strona. Nie utworzono jeszcze konta/projektu Sanity, hostingu ani konfiguracji DNS — wymagają dostępu właściciela.


## Regulacja układu sekcji głównej (Hero)

Po wdrożeniu otwórz panel Sanity pod adresem `/studio` i wybierz dokument **Ustawienia strony**. W grupie **Wygląd – sekcja główna** można regulować położenie nagłówka, jego szerokość oraz szerokość logo osobno dla komputera i telefonu. Po zmianach kliknij **Publish**. Strona odświeża treść z Sanity zgodnie z ustawionym revalidate.

Ustawienia te nie zmieniają kodu ani pozostałych sekcji. Wartości domyślne są zastosowane, jeśli pola nie zostały jeszcze ustawione.

Uwaga: panel oferuje kontrolki liczbowe z zakresem. To nie jest edytor typu przeciągnij-i-upuść ani podgląd na żywo; zmiany są widoczne na stronie po opublikowaniu dokumentu.
