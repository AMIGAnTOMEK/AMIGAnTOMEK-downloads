# Android Auto Installer — instrukcja

**Wersja stabilna 2.3 (Build 19)** · Android 11 lub nowszy.

Pobierz [Installer-AA.apk](https://github.com/AMIGAnTOMEK/AMIGAnTOMEK-downloads/releases/download/installer-aa-v2.3-19/Installer-AA.apk) lub odwiedź [Download Center](https://amigantomek.github.io/AMIGAnTOMEK-downloads/).

## Pierwsze parowanie
1. Połącz telefon z Wi-Fi.
2. W ustawieniach telefonu otwórz Informacje o telefonie → Numer kompilacji, dotknij siedem razy i potwierdź blokadę, jeśli jest wymagana.
3. W Installer AA wybierz Parowanie → Pierwsze parowanie. Kreator prowadzi przez osiem kroków i pozwala otworzyć ustawienia systemowe.
4. W opcjach programisty włącz debugowanie bezprzewodowe; użyj podzielonego ekranu z Installer AA.
5. W ustawieniach debugowania wybierz parowanie urządzenia za pomocą kodu. Pozostaw okno otwarte.
6. Wpisz aktualny adres IPv4 własnego telefonu, port parowania i sześciocyfrowy kod; naciśnij Sparuj ADB. Port parowania różni się od portu połączenia.
7. Wykonaj test połączenia ADB w kreatorze. Automatyczny tryb połączenia jest zalecany; w razie problemu skorzystaj z opcji ręcznych.
8. Po udanym teście zakończ kreator. Kolejne użycie zazwyczaj nie wymaga ponownego parowania.

Nazwy i umiejscowienie ustawień zależą od producenta telefonu. Zakładka Parowanie udostępnia także debugowanie bezprzewodowe, test ADB i połączenie ADB oraz tryby ręczne. Sesja ADB zamyka się po każdej operacji.

## Instalowanie
W zakładce Zainstaluj wybierz pojedynczy zaufany APK (do 300 MiB) lub przekaż plik z innej aplikacji, sprawdź nazwę, pakiet, wersję i potwierdź instalację w Androidzie. Przycisk Sprawdź źródło aplikacji pokazuje metadane źródła zainstalowanego pakietu. Pakiety dzielone APKS/XAPK nie są obsługiwane. Widoczność w Android Auto nie jest gwarantowana. Używaj na postoju. Po zakończeniu wyłącz debugowanie bezprzewodowe.

## Aktualizacje
W zakładce Opcje wybierz Sprawdź aktualizacje. Automatyczna kontrola jest domyślnie włączona (najwyżej raz na dobę po udanym odczycie); można ją wyłączyć. Nowsze stabilne wydanie otwiera Download Center, a pobranie i instalację potwierdza użytkownik. Nie odinstalowuj starej wersji przed aktualizacją, aby zachować ustawienia i parowanie.

## Prywatność i diagnostyka
Raport TXT dostępny w Opcjach zapisuje się lokalnie w wybranym miejscu. Nie obejmuje kodów parowania, kluczy, adresów IP ani listy zainstalowanych aplikacji; nie jest automatycznie wysyłany. Informacja o stanie debugowania zależy od systemu, a rzeczywiste połączenie potwierdza test ADB.

Autor: Tomasz „AMIGAnTOMEK” Ciesielski · [BuyCoffee](https://buycoffee.to/amigantomek)
