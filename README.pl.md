![RGL Retro Player](docs/banner.svg)

# RGL Retro Player

[English](README.md) · [MIT](LICENSE) · [Validation](docs/VALIDATION.md)

Oryginalny lokalny odtwarzacz przeglądarkowy inspirowany panelem RGL. Pliki użytkownika, playlista, odtwarzanie, przewijanie, głośność i preferencje sesji. Bez grafik Winampa, jego kodu i utworów.

![Workflow](docs/flow.svg)

## Uruchomienie

Nowoczesna przeglądarka, Python 3 do lokalnego serwera, Node.js 18+ do testów.

    git clone https://github.com/RGL-Ai-Lab/RGL-Retro-Player.git
    cd RGL-Retro-Player
    python3 -m http.server 8000 --bind 127.0.0.1

## Ograniczenia

Otwórz http://127.0.0.1:8000/player/ i wybierz własne pliki audio. Po odświeżeniu trzeba wybrać je ponownie. Zapisywane są tylko preferencje. Brak streamingu, equalizera, sieciowej biblioteki i gwarancji odtwarzania w tle. Dalsze testy na urządzeniach są potrzebne.

## Testy

    node --test tests/player.test.mjs

[RGL Open Source](https://github.com/RGL-Ai-Lab) · [YouTube](https://www.youtube.com/channel/UCF1jxJh6JCfRQazdSQlh79g) · [Patronite](https://patronite.pl/retrogaminglab)

## Zrzuty ekranu

Rzeczywisty rendering demonstracji w Chromium; dane fikcyjne.

![Local synthetic audio playback](docs/retro-player.png)
