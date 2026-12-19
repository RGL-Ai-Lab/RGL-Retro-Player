![RGL Retro Player](docs/banner.svg)

# RGL Retro Player

[Polski](README.pl.md) · [MIT](LICENSE) · [Validation](docs/VALIDATION.md)

Original offline browser player inspired by the RGL media panel. Local audio files, playlist, play/pause, seek, volume and session preferences. No Winamp skins, logos, third-party player code or bundled music.

![Workflow](docs/flow.svg)

## Quick start

Modern browser; Python 3 for local server; Node.js 18+ for tests.

    git clone https://github.com/RGL-Ai-Lab/RGL-Retro-Player.git
    cd RGL-Retro-Player
    python3 -m http.server 8000 --bind 127.0.0.1

## Scope and limitations

Open http://127.0.0.1:8000/player/ and choose audio files you own. Files remain in the browser; after refresh they must be selected again. Preferences only are retained. No streaming, equalizer, network library or background playback guarantee. Browser playback and accessibility require further device testing; this is not the complete private RGL player.

## Tests

    node --test tests/player.test.mjs

[RGL Open Source](https://github.com/RGL-Ai-Lab) · [YouTube](https://www.youtube.com/channel/UCF1jxJh6JCfRQazdSQlh79g) · [Patronite](https://patronite.pl/retrogaminglab)

## Screenshots

Actual isolated Chromium rendering with fictional demo data.

![Local synthetic audio playback](docs/retro-player.png)
